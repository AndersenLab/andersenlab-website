---
title: Collaborations
nav:
  parent: /publications/
  order: 3
---

# {% include icon.html icon="fa-solid fa-people-arrows" %}Collaborations

Papers we contributed to with colleagues in other labs, where another group led the work.

{% include section.html %}

{% include search-box.html %}

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io') && authors.is_a?(Array) && !authors.last.to_s.include?('Andersen')" %}
