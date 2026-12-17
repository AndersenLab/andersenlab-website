---
title: Parasitology and drug resistance
nav:
  parent: /research/
  order: 3
  title: Parasitology and drug resistance
---

# Parasitology and drug resistance

<img class="research-hero-image" src="{{ 'images/research/anthelmintics.jpg' | relative_url }}" alt="Anthelmintic resistance">

We test how three *Caenorhabditis* species respond to anti-nematode drugs to find resistance mechanisms shared with parasitic roundworms. Our work focuses on macrocyclic lactone and benzimidazole resistance, where we have found several loci beyond *glc-1*, and now extends to parasites such as the turkey ascarid *Ascaridia dissimilis*.

<p class="placeholder-note">A longer write-up of this project goes here: the questions we ask, what we have found so far, and where it is going.</p>

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "anthelmintic-resistance" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
