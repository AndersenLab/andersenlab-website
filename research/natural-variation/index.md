---
title: Quantitative genetics of nematodes
nav:
  parent: /research/
  order: 1
  title: Quantitative genetics of nematodes
---

# Quantitative genetics of nematodes

<div class="research-hero-art"><span class="area-icon">{% include art/area-qtl.svg %}</span></div>

We measure how wild strains of *C. elegans*, *C. briggsae*, and *C. tropicalis* respond to diverse environments (toxicants, drugs, bacterial foods, pathogens), scoring fecundity, growth, behaviors, and feeding in high-throughput assays. We map the differences using genome-wide association studies (NemaScan) and linkage mapping, then validate causal genes using genome editing.

Beyond organismal traits like toxicant responses, anthelmintic resistance, behaviors, and development, we measure the abundances of mRNAs, small RNAs, proteins, and metabolites across hundreds of wild *C. elegans*, *C. briggsae*, and *C. tropicalis* isolates. These molecular traits help us refine how organismal traits vary across populations and look for evolutionary trends, and we have shown that they act as statistical mediators that help us find the causal loci behind quantitative trait differences more rapidly.

We also study how nematodes adjust their development to changing environments. When conditions are poor, *Caenorhabditis* nematodes enter an alternative developmental stage. Using new high-throughput assays, we found that natural populations differ in how readily they enter this stage, and, with the Schroeder lab at Cornell University, that nematodes produce varying amounts of the chemical cues that induce it.

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "natural-variation" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
