---
redirect_from:
  - /Publications/
title: Publications
nav:
  order: 3
  overview: All publications
  tooltip: Published works
---

# {% include icon.html icon="fa-solid fa-book" %}Publications

{% include section.html %}

{% include search-box.html %}

<div class="pub-links">
  <a href="{{ 'publications/key/' | relative_url }}">10 key publications</a>
  <a href="{{ 'publications/reviews/' | relative_url }}">Key reviews</a>
  <a href="{{ 'publications/collaborations/' | relative_url }}">Collaborations</a>
</div>

{% capture topic_json %}{ {% for project in site.data.projects %}{% assign matches = site.data.citations | data_filter: project.filter %}"{{ project.slug }}": [{% for c in matches %}{{ c.id | jsonify }}{% unless forloop.last %},{% endunless %}{% endfor %}]{% unless forloop.last %},{% endunless %}{% endfor %} }{% endcapture %}
<div class="topic-filter" data-topics="{{ topic_json | strip_newlines | xml_escape }}">
  <label for="topic-select">Research topic</label>
  <select id="topic-select">
    <option value="">All topics</option>{% for project in site.data.projects %}
    <option value="{{ project.slug }}">{{ project.title }}</option>{% endfor %}
  </select>
</div>

{% include lab-key.html %}

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io')" %}
