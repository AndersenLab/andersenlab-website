---
redirect_from:
  - /Publications/
title: Publications
nav:
  order: 2
  tooltip: Published works
---

# {% include icon.html icon="fa-solid fa-book" %}Publications

Papers are pulled from Erik Andersen's ORCID record each week. For a short list, see our [key publications]({{ 'publications/key/' | relative_url }}).

{% include section.html %}

{% include search-box.html %}

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io')" %}
