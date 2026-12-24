"""
cite process to convert sources and metasources into full citations
"""

import traceback
from importlib import import_module
from pathlib import Path
from dotenv import load_dotenv
from util import *


# load environment variables
load_dotenv()


# save errors/warnings for reporting at end
errors = []
warnings = []

# output citations file
output_file = "_data/citations.yaml"


log()

log("Compiling sources")

# compiled list of sources
sources = []

# in-order list of plugins to run
plugins = ["google-scholar", "pubmed", "orcid", "sources"]

# loop through plugins
for plugin in plugins:
    # convert into path object
    plugin = Path(f"plugins/{plugin}.py")

    log(f"Running {plugin.stem} plugin")

    # get all data files to process with current plugin
    files = Path.cwd().glob(f"_data/{plugin.stem}*.*")
    files = list(filter(lambda p: p.suffix in [".yaml", ".yml", ".json"], files))

    log(f"Found {len(files)} {plugin.stem}* data file(s)", indent=1)

    # loop through data files
    for file in files:
        log(f"Processing data file {file.name}", indent=1)

        # load data from file
        try:
            data = load_data(file)
            # check if file in correct format
            if not list_of_dicts(data):
                raise Exception(f"{file.name} data file not a list of dicts")
        except Exception as e:
            log(e, indent=2, level="ERROR")
            errors.append(e)
            continue

        # loop through data entries
        for index, entry in enumerate(data):
            log(f"Processing entry {index + 1} of {len(data)}, {label(entry)}", level=2)

            # run plugin on data entry to expand into multiple sources
            try:
                expanded = import_module(f"plugins.{plugin.stem}").main(entry)
                # check that plugin returned correct format
                if not list_of_dicts(expanded):
                    raise Exception(f"{plugin.stem} plugin didn't return list of dicts")
            # catch any plugin error
            except Exception as e:
                # log detailed pre-formatted/colored trace
                print(traceback.format_exc())
                # log high-level error
                log(e, indent=3, level="ERROR")
                errors.append(e)
                continue

            # loop through sources
            for source in expanded:
                if plugin.stem != "sources":
                    log(label(source), level=3)

                # include meta info about source
                source["plugin"] = plugin.name
                source["file"] = file.name

                # add source to compiled list
                sources.append(source)

            if plugin.stem != "sources":
                log(f"{len(expanded)} source(s)", indent=3)


log("Merging sources by id")

# merge sources with matching (non-blank) ids
for a in range(0, len(sources)):
    a_id = get_safe(sources, f"{a}.id", "")
    if not a_id:
        continue
    for b in range(a + 1, len(sources)):
        b_id = get_safe(sources, f"{b}.id", "")
        if b_id == a_id:
            log(f"Found duplicate {b_id}", indent=2)
            sources[a].update(sources[b])
            sources[b] = {}
sources = [entry for entry in sources if entry]



log(f"{len(sources)} total source(s) to cite")


log()

log("Generating citations")

# list of new citations
citations = []


# loop through compiled sources
for index, source in enumerate(sources):
    log(f"Processing source {index + 1} of {len(sources)}, {label(source)}")

    # if explicitly flagged, remove/ignore entry
    if get_safe(source, "remove", False) == True:
        continue

    # new citation data for source
    citation = {}

    # source id
    _id = get_safe(source, "id", "").strip()

    # manubot doesn't work without an id; manual: true (in _data/sources.yaml)
    # skips it, for a new paper whose DOI isn't registered yet, and uses the
    # title, authors, publisher, date, and link written in the entry instead
    if _id and not get_safe(source, "manual", False):
        log("Using Manubot to generate citation", indent=1)

        try:
            # run manubot and set citation
            citation = cite_with_manubot(_id)

        # if manubot cannot cite source
        except Exception as e:
            plugin = get_safe(source, "plugin", "")
            file = get_safe(source, "file", "")
            # if regular source (id entered by user), throw error
            if plugin == "sources.py":
                log(e, indent=3, level="ERROR")
                errors.append(f"Manubot could not generate citation for source {_id}")
            # otherwise, if from metasource (id retrieved from some third-party api), just warn
            else:
                log(e, indent=3, level="WARNING")
                warnings.append(
                    f"Manubot could not generate citation for source {_id} (from {file} with {plugin})"
                )
                # discard source from citations
                continue

    # preserve fields from input source, overriding existing fields
    citation.update(source)

    # ensure date in proper format for correct date sorting
    if get_safe(citation, "date", ""):
        citation["date"] = format_date(get_safe(citation, "date", ""))

    # add new citation to list
    citations.append(citation)


# drop citations with no id (e.g. ORCID works that only have a Scopus link)
# whose title matches a citation that does have an id, so a paper listed in
# sources.yaml by its doi replaces the bare ORCID record instead of showing twice
def _title_key(entry):
    title = str(get_safe(entry, "title", "") or "").lower()
    return "".join(ch for ch in title if ch.isalnum())

_id_titles = {_title_key(c) for c in citations if get_safe(c, "id", "")}
citations = [
    c for c in citations if get_safe(c, "id", "") or _title_key(c) not in _id_titles
]

# DOIs are not case-sensitive, so ORCID's doi:10.7554/eLife.40260 and
# sources.yaml's doi:10.7554/elife.40260 are the same paper; keep one,
# preferring the sources.yaml entry (it carries the image)
_by_id = {}
for c in citations:
    key = str(get_safe(c, "id", "") or "").lower()
    if not key:
        continue
    kept = _by_id.get(key)
    if kept is None or (
        get_safe(c, "plugin", "") == "sources.py"
        and get_safe(kept, "plugin", "") != "sources.py"
    ):
        _by_id[key] = c
citations = [
    c
    for c in citations
    if not get_safe(c, "id", "")
    or _by_id[str(get_safe(c, "id", "")).lower()] is c
]


# drop preprints that were later published, so only the journal version shows.
# _data/preprints-published.yaml maps a preprint doi to its published doi (for
# papers whose title changed); otherwise a preprint is dropped when a later
# non-preprint citation has nearly the same title, or the same authors and a
# similar title. doi:10.1101/gr.* (Genome Research) is a journal, not a preprint.
import re
from difflib import SequenceMatcher

_PREPRINT = re.compile(r"^doi:10\.(1101/\d{4}\.\d{2}\.\d{2}\.|64898/)", re.I)


def _is_preprint(entry):
    return bool(_PREPRINT.match(str(get_safe(entry, "id", "") or "")))


def _norm_title(entry):
    title = str(get_safe(entry, "title", "") or "").lower()
    return " ".join("".join(ch if ch.isalnum() else " " for ch in title).split())


def _surnames(entry):
    names = get_safe(entry, "authors", []) or []
    out = set()
    for name in names:
        parts = str(name).replace(",", " ").split()
        if parts:
            out.add(parts[-1].lower())
    return out


try:
    _pub_map = {
        str(get_safe(row, "preprint", "")).lower(): str(get_safe(row, "published", "")).lower()
        for row in load_data("_data/preprints-published.yaml")
    }
except Exception:
    _pub_map = {}

_present = {str(get_safe(c, "id", "") or "").lower() for c in citations}
_journal = [c for c in citations if get_safe(c, "id", "") and not _is_preprint(c)]


def _published_as(pre):
    mapped = _pub_map.get(str(get_safe(pre, "id", "")).lower())
    if mapped:
        return mapped if mapped in _present else None
    title = _norm_title(pre)
    authors = _surnames(pre)
    date = str(get_safe(pre, "date", "") or "")
    for c in _journal:
        if str(get_safe(c, "date", "") or "") < date:
            continue
        ratio = SequenceMatcher(None, title, _norm_title(c)).ratio()
        if ratio >= 0.9:
            return get_safe(c, "id", "")
        other = _surnames(c)
        if authors and other and ratio >= 0.5:
            overlap = len(authors & other) / len(authors | other)
            if overlap >= 0.8:
                return get_safe(c, "id", "")
    return None


_kept = []
for c in citations:
    if _is_preprint(c):
        published = _published_as(c)
        if published:
            log(f"Dropping preprint {get_safe(c, 'id', '')}, published as {published}", indent=1)
            continue
    _kept.append(c)
citations = _kept


log()

log("Saving updated citations")


# save new citations
try:
    save_data(output_file, citations)
except Exception as e:
    log(e, level="ERROR")
    errors.append(e)


log()


# exit at end, so user can see all errors/warnings in one run
if len(warnings):
    log(f"{len(warnings)} warning(s) occurred above", level="WARNING")
    for warning in warnings:
        log(warning, indent=1, level="WARNING")

if len(errors):
    log(f"{len(errors)} error(s) occurred above", level="ERROR")
    for error in errors:
        log(error, indent=1, level="ERROR")
    log()
    exit(1)

else:
    log("All done!", level="SUCCESS")

log()
