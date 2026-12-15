---
redirect_from:
  - /Publications/
title: Publications
nav:
  order: 3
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

<div class="topic-filter">
  <label for="topic-select">Research topic</label>
  <select id="topic-select">
    <option value="">All topics</option>
    {% for project in site.data.projects %}<option value="{{ project.slug }}">{{ project.title }}</option>
    {% endfor %}
  </select>
</div>

<script>
{% capture topic_json %}{ {% for project in site.data.projects %}{% assign matches = site.data.citations | data_filter: project.filter %}"{{ project.slug }}": [{% for c in matches %}{{ c.id | jsonify }}{% unless forloop.last %},{% endunless %}{% endfor %}]{% unless forloop.last %},{% endunless %}{% endfor %} }{% endcapture %}
(() => {
  const topics = {{ topic_json | strip_newlines }};
  const select = document.getElementById("topic-select");
  const apply = () => {
    const ids = select.value ? new Set(topics[select.value] || []) : null;
    document.querySelectorAll(".citation-container").forEach((el) => {
      const id = (el.querySelector(".citation-id")?.innerText || "").trim();
      el.style.display = !ids || ids.has(id) ? "" : "none";
    });
    document.querySelectorAll("main h3").forEach((h) => {
      let el = h.nextElementSibling, any = false;
      while (el && el.tagName !== "H3") {
        if (el.classList.contains("citation-container") && el.style.display !== "none") any = true;
        el = el.nextElementSibling;
      }
      h.style.display = any ? "" : "none";
    });
    const url = new URL(window.location);
    if (select.value) url.searchParams.set("topic", select.value);
    else url.searchParams.delete("topic");
    window.history.replaceState(null, "", url);
  };
  const start = new URLSearchParams(window.location.search).get("topic");
  if (start && topics[start]) select.value = start;
  select.addEventListener("change", apply);
  window.addEventListener("load", apply);
  apply();
})();
</script>

{% include search-info.html %}

{% include list.html data="citations" component="citation" style="rich" filter="!id.to_s.include?('protocols.io')" %}
