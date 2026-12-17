---
title: Ecology and evolution of nematodes
nav:
  parent: /research/
  order: 4
  title: Ecology and evolution of nematodes
---

# Ecology and evolution of nematodes

<img class="research-hero-image" src="{{ 'images/research/HawaiiSampling.jpg' | relative_url }}" alt="Wild sampling, ecology, and life history">

We sample wild nematodes around the world, with a focus on the Hawaiian Islands, where we find the most genetically diverse strains. We also study how natural populations differ in entering the dauer stage and in producing the pheromone cue that triggers it, in collaboration with the Schroeder lab.

<p class="placeholder-note">A longer write-up of this project goes here: the questions we ask, what we have found so far, and where it is going.</p>

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "wild-sampling" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
