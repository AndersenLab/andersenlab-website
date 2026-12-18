---
title: Key reviews
nav:
  title: Key reviews
  parent: /publications/
  order: 2
---

# {% include icon.html icon="fa-solid fa-book-open" %}Key reviews

These reviews are a good place to learn more about our recent research directions.

{% comment %}
Erik's picks (Dec 18, 2026), shown in his order. To change them, edit the DOI
list below: lowercased and starting with "doi:".
{% endcomment %}

{% assign key_reviews = "doi:10.1016/j.tig.2021.06.005,doi:10.1093/genetics/iyab156,doi:10.1016/j.tig.2024.11.005,doi:10.1016/j.pt.2020.11.008,doi:10.1016/j.ijpddr.2020.09.005,doi:10.1016/j.tig.2015.02.009" | split: "," %}

{% include lab-key.html %}

{% for id in key_reviews %}
{% include citation.html lookup=id style="rich" %}
{% endfor %}

{% include button.html link="publications" text="All publications" icon="fa-solid fa-arrow-left" style="bare" %}
