Visit **[andersenlab.org](https://andersenlab.org)** 🚀

# Andersen Lab website

This repository is the source for the Andersen Lab website at Johns Hopkins
University. It is built with the
[Greene Lab website template](https://github.com/greenelab/lab-website-template)
(Jekyll), with Andersen Lab changes on top. GitHub builds and publishes the
site by itself: commit a change to `main`, and the live site updates a few
minutes later. Nobody needs to install anything to make an everyday change.

- To point andersenlab.org back at the old site, see **[SWITCH-BACK.md](SWITCH-BACK.md)**.
- The old site's source is kept in
  [AndersenLab/andersenlab.github.io](https://github.com/AndersenLab/andersenlab.github.io).

## How the site is published

1. You commit a change to `main` (on github.com or from your own computer).
2. The **on-push** workflow (`.github/workflows/on-push.yaml`) runs:
   - **update-citations** turns the paper list (`_data/orcid.yaml` and
     `_data/sources.yaml`) into full citations in `_data/citations.yaml` and
     commits them;
   - **build-site** builds the site with Jekyll and pushes the result to the
     `gh-pages` branch.
3. GitHub Pages publishes `gh-pages` at the site's address. The `CNAME` file
   tells GitHub which domain that is.
4. Every Monday the **on-schedule** workflow refreshes the papers from ORCID,
   so new papers appear without anyone editing anything.

Watch progress, or see why a build failed, under the repository's
**Actions** tab. A failed build leaves the last good version of the site live.

Do not edit the `gh-pages` branch or `_data/citations.yaml` by hand. Both are
written by the workflows and are overwritten on the next build.

## Where things are

| Folder or file | What it holds |
|---|---|
| `_config.yaml` | Site title, description, links, and Jekyll settings |
| `index.md` | Home page |
| `research/` | Research overview (`research/index.md`), the four theme pages, and protocols |
| `people/` | People page (`people/index.md`) and alumni page (`people/alumni/`) |
| `_members/` | One file per current lab member; each becomes a page at `/people/<name>/` |
| `publications/` | All publications, key publications, key reviews |
| `resources/`, `funding/`, `join/`, `contact/` | Those pages |
| `blog/` | News page, photo albums page, and talks and media page |
| `_posts/` | One file per news post |
| `_albums/` | One file per photo album |
| `NILs/`, `fosmid/` | NIL and fosmid browsers, moved from the old site at the same addresses |
| `_data/` | Lists that pages read: papers, alumni, software, media, protocols, and more (each file explains itself at the top) |
| `images/` | Pictures: `team/` (portraits), `papers/` (paper thumbnails), `albums/`, `campus/`, `research/`, `funding/`, `flags/` |
| `files/cv/` | Lab members' CVs (no home addresses, phone numbers, or personal email) |
| `files/papers/` | PDF copies of the lab's papers (see "Add a paper's PDF or free copy") |
| `Protocols/` | Protocol PDFs, kept at the same addresses as on the old site |
| `data/nils/`, `files/fosmids.tsv` | Data for the NIL and fosmid browsers |
| `assets/legacy/` | Scripts the NIL and fosmid browsers need (jQuery 1, d3 v3, Scribl) |
| `_layouts/` | Page templates: `default`, `member`, `post`, `album` |
| `_includes/` | Reusable pieces of pages (cards, citations, portraits, header, footer) |
| `_styles/` | Styles; the Andersen Lab look is in `_styles/andersen.scss` |
| `_scripts/` | Small scripts for search, the topic filter, dark mode, and tooltips |
| `_plugins/` | Andersen Lab build-time additions (see below) |
| `_cite/` | The citation tool used by the workflows |
| `.github/workflows/` | The automatic build steps described above |
| `CNAME` | The domain the site is published at |
| `SWITCH-BACK.md` | How to put the old site back at andersenlab.org |

## Everyday tasks

### Add a paper

Most papers appear by themselves. Every Monday, and on every commit, the site
reads Erik's ORCID record (`_data/orcid.yaml`) and lists every work on it.

To add a picture beside a paper, or to add a paper that is not on ORCID, add
an entry near the top of `_data/sources.yaml`:

```yaml
- id: doi:10.1371/journal.pcbi.1014998
  image: images/papers/thumb_2026LiPLoSCompBio.png
```

Put the picture in `images/papers/`. Use the DOI exactly as it appears on the
paper. Other optional fields are explained at the top of `_data/sources.yaml`.

- **Key publications:** edit the list of DOIs in `publications/key/index.md`.
- **Key reviews:** edit the list in `publications/reviews/index.md`.
- **A preprint that was published under a new title:** add a line to
  `_data/preprints-published.yaml` so only the published version shows.
- **Bold and underlined lab names** on papers come from the lab member files,
  the alumni list, and `_data/lab_names.yaml`.

### Add a paper's PDF or free copy

Every paper from the old lab site has a **PDF** button that opens a copy kept
in `files/papers/` (copied from the old site's `publications/` folder in
December 2026; the old repo was left unchanged). Erik chose to keep posting
those, as the old site did.

**New papers** get a link to their free PubMed Central (PMC) copy instead of a
hosted publisher PDF, because most journals' agreements don't allow posting
the publisher's PDF publicly. The biweekly publications check flags new
papers; when one comes out:

1. **Find its PMC ID.** Search the title at PubMed; the record shows a PMCID
   (for example PMC13838195) once a free copy is in PubMed Central. NIH-funded
   papers usually appear there within a year of publication, often sooner.
2. **Add it** to the paper's entry in `_data/sources.yaml`, or add an entry if
   it has none:

   ```yaml
   - id: doi:10.1371/journal.pcbi.1014998
     pmc: PMC13838195
     image: images/papers/thumb_2026LiPLoSCompBio.png
   ```

3. Commit. A **Free copy (PMC)** button appears on the Publications pages and
   the home page after the next build (a few minutes).

If a new paper has no PMC copy yet, leave it without a button and check again
later. An openly licensed paper (the PDF says *Creative Commons*, as PLOS,
eLife, G3, microPublication Biology, and bioRxiv papers usually do) can also
get a hosted PDF: put the file in `files/papers/`, named like the others
(year, first author, journal, under 100 MB), and add
`pdf: files/papers/<name>.pdf` to its entry.

**New bioRxiv preprints** have no PMC copy, so point `pdf:` at bioRxiv's own
PDF (the preprint page's address with `.full.pdf` added), for example
`pdf: https://www.biorxiv.org/content/10.64898/2026.12.15.774300v1.full.pdf`.

To take a button down, delete the `pmc:` or `pdf:` line (and the file, for a
PDF).

The PDFs take about 380 MB of the site's 1 GB GitHub Pages limit, so avoid
adding large files.

### Add a lab member

Copy an existing file in `_members/` (for example `_members/jackie-hellinga.md`),
name it `firstname-lastname.md`, and change the fields:

```yaml
---
name: Jackie Hellinga                  # shown on the page
sort_name: hellinga jackie             # sorts the People page A to Z
image: images/team/JackieHellinga.jpg  # square photo, about 600 x 600 pixels
role: staff                            # principal-investigator, postdoc, phd, or staff
description: Research Technologist     # the title shown under the name
years: 2027 – now                      # en dash, then "now"
links:
  orcid: 0009-0004-7703-5516           # also: linkedin, github, website
flags: [ca]                            # optional country codes, see _data/countries.yaml
cv: files/cv/Hellinga_CV_2026-12.pdf   # optional
training:
- PhD, Biochemistry, Queen's University, 2020
---

A short bio goes here, below the second line of dashes.
```

Put the photo in `images/team/` and the CV in `files/cv/`. Check that a CV has
no home address, phone number, or personal email before adding it.

### Move a member to the alumni list

Delete their file in `_members/` and add them to `_data/alumni.yaml`, in the
right `group`, with their years and where they are now. The alumni map reads
place names from `_data/alumni_places.yaml`.

### Post news

Add a file to `_posts/` named `YYYY-MM-DD-short-title.md`. The date in the file
name is the post date shown on the site.

```markdown
---
title: "Welcome to Marc!"
author: erik-andersen
tags:
  - news
---

Marc starts in the lab as a new postdoc.
```

Lab members with access to this repository can post directly. Anyone else can
open a pull request, which builds a preview before it goes live.

**When a paper is accepted,** post a News item that congratulates the lab
authors by first name (current members and alumni, not Erik) and links to the
paper (the preprint until the journal version is out). When Erik is not the
last author, call it their *collaborative* paper ("Name and Name's
collaborative paper on ..."). Date the post (the file name) to the day the
paper was accepted, not the day it is posted. Erik approves the text before it
is posted.
For example:

```markdown
---
title: "Congratulations to Name and Name!"
author: erik-andersen
tags:
  - news
---

Name and Name's paper on <topic> was accepted at *Journal*.
[Read the preprint](https://doi.org/<the paper's DOI>).
```

### Add a photo album

Put resized photos (about 1400 pixels on the long side) in
`images/albums/<folder>/` and small square copies in
`images/albums/<folder>/thumbs/`, then add `_albums/<folder>.md` with a
`title`, `date`, `folder`, `cover`, and the list of `photos` (copy an existing
album file).

### Other lists

- **Software** on the Resources page: `_data/software.yaml`
- **Talks and media**: `_data/media.yaml`
- **Protocol PDFs**: `_data/protocols.yaml` (files in `Protocols/`); protocols
  on protocols.io appear by themselves from ORCID
- **Research themes** and which papers sort into them: `_data/projects.yaml`
- **Funding**: `funding/index.md`

## Andersen Lab additions to the template

| File | What it does |
|---|---|
| `_plugins/andersen.rb` | Bold (postdocs) and underlined (graduate students) lab names on papers; "Last updated" dates in the footer from git history |
| `_plugins/italicize_species.rb` | Puts genus and species names, and Latin phrases such as *in vitro*, in italics on every page |
| `_plugins/member_papers.rb` | The "See <name>'s papers" link on each member page |
| `_cite/cite.py`, `_cite/util.py` | Drop duplicate papers and preprints whose published version is listed; retry slow lookups |
| `_includes/alumni-map.html` | Map of where alumni are now (Leaflet, in `assets/leaflet/`) |
| `_includes/flags.html` | Small flags on member pages |
| `_includes/resource-row.html` | One resource per row on the Resources page |
| `_includes/art/` | Line-art icons for the four research areas |
| `NILs/`, `fosmid/` | The NIL and fosmid browsers from the old site |
| `404.md` | Sends old-site file addresses (old paper PDFs, for example) to the saved old site |

House style: use the Oxford comma in all site text.

## Working on your own computer (optional)

Install Ruby 3.4 and Bundler, then run `bundle install` and
`bundle exec jekyll serve`, and open http://localhost:4000. Changes appear as
you save. This is only needed for large changes; small edits can be made
directly on github.com.
