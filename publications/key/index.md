---
title: Key publications
nav:
  title: 10 key publications
  parent: /publications/
  order: 1
---

# {% include icon.html icon="fa-solid fa-star" %}Key publications

{% comment %}
Erik's picks (Dec 18, 2026), shown in his order. To change them, edit the DOI
lists below: lowercased and starting with "doi:".
{% endcomment %}

{% assign key_papers = "doi:10.1093/molbev/msag202,doi:10.1371/journal.ppat.1014306,doi:10.1371/journal.ppat.1012602,doi:10.1126/sciadv.ado9461,doi:10.1093/nar/gkad887,doi:10.1038/s41467-022-31208-4,doi:10.1093/g3journal/jkac114,doi:10.1093/gbe/evac042,doi:10.1111/mec.16400,doi:10.1016/j.ijpddr.2021.09.006" | split: "," %}
{% assign key_reviews = "doi:10.1016/j.tig.2021.06.005,doi:10.1093/genetics/iyab156,doi:10.1016/j.tig.2024.11.005,doi:10.1016/j.pt.2020.11.008,doi:10.1016/j.ijpddr.2020.09.005,doi:10.1016/j.tig.2015.02.009" | split: "," %}

{% include lab-key.html %}

{% for id in key_papers %}
{% include citation.html lookup=id style="rich" %}
{% endfor %}

## Key reviews

{% for id in key_reviews %}
{% include citation.html lookup=id style="rich" %}
{% endfor %}

{% include button.html link="publications" text="All publications" icon="fa-solid fa-arrow-left" style="bare" %}
