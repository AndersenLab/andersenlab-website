---
title: Quantitative genetics of nematodes
nav:
  parent: /research/
  order: 1
  title: Quantitative genetics of nematodes
---

# Quantitative genetics of nematodes

<img class="research-hero-image" src="{{ 'images/research/worm_variation1.png' | relative_url }}" alt="Natural variation and gene-by-environment interactions">

We measure how wild strains of *C. elegans*, *C. briggsae*, and *C. tropicalis* respond to chemicals and environments, scoring fecundity, growth, behavior, and feeding in high-throughput assays. We map the differences with genome-wide association (NemaScan) and linkage mapping, then validate causal genes. Measuring mRNAs, small RNAs, proteins, and metabolites across hundreds of wild strains helps us connect variants to organismal traits.

<p class="placeholder-note">A longer write-up of this project goes here: the questions we ask, what we have found so far, and where it is going.</p>

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "natural-variation" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
