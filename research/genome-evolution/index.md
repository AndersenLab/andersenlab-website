---
title: Genomics of natural populations
nav:
  parent: /research/
  order: 2
  title: Genomics of natural populations
---

# Genomics of natural populations

<img class="research-hero-image" src="{{ 'images/research/variant-calling.png' | relative_url }}" alt="Genome evolution and pangenomes">

We build telomere-to-telomere reference genomes and curated gene models for the selfing species, and deep-sequence wild strains to catalog insertions, deletions, transposons, rearrangements, and copy-number variants. Our *C. elegans* pangenome of 140 de novo assemblies reveals the gene content of hyper-divergent regions.

<p class="placeholder-note">A longer write-up of this project goes here: the questions we ask, what we have found so far, and where it is going.</p>

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "genome-evolution" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
