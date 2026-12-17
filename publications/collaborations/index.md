---
title: Collaborations
nav:
  parent: /publications/
  order: 3
---

# {% include icon.html icon="fa-solid fa-people-arrows" %}Collaborations

{% include section.html %}

{% include search-box.html %}

{% include lab-key.html %}

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io') && authors.is_a?(Array) && !authors.last.to_s.include?('Andersen')" %}
