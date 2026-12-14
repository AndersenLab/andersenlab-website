---
redirect_from:
  - /Publications/
title: Publications
nav:
  order: 2
  tooltip: Published works
---

# {% include icon.html icon="fa-solid fa-book" %}Publications

{% include section.html %}

{% include search-box.html %}

<div class="pub-links">
  <a href="{{ 'publications/key/' | relative_url }}">10 key publications</a>
  <a href="{{ 'publications/projects/' | relative_url }}">By project</a>
  <a href="{{ 'publications/collaborations/' | relative_url }}">Collaborations</a>
</div>

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io')" %}
