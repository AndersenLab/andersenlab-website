---
title: Key publications
nav:
  title: 10 key publications
  parent: /publications/
  order: 1
---

# {% include icon.html icon="fa-solid fa-star" %}Key publications

<p class="placeholder-note">Erik's picks of the lab's most important papers go here, each with a sentence on why it matters.</p>

{% comment %}
To fill this page, put the DOIs of the chosen papers in the list below,
lowercased and starting with "doi:", for example
%w[doi:10.1038/s41467-024-12345-6 doi:10.1093/genetics/iyad123]
{% endcomment %}

{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter="%w[].include?(id)" %}

{% include button.html link="publications" text="All publications" icon="fa-solid fa-arrow-left" style="bare" %}
