---
title: Genomics of natural populations
nav:
  parent: /research/
  order: 2
  title: Genomics of natural populations
---

# Genomics of natural populations

<div class="research-hero-art"><span class="area-icon">{% include art/area-genome.svg %}</span></div>

Through CaeNDR, the *Caenorhabditis* Natural Diversity Resource, we share wild strains, whole-genome sequence data, annotated variants, and genome-wide association mapping tools for *C. elegans*, *C. briggsae*, and *C. tropicalis*. Our population genomic studies of more than 1,900 wild *C. briggsae* strains and 785 wild *C. tropicalis* strains revealed population structure and new genetically distinct groups. In *C. tropicalis*, relatedness tracks geography, and the most diverse populations, in the Hawaiian Islands and Taiwan, suggest a Pacific origin for the species.

In all three selfing species, genetic variation is concentrated in punctuated hyper-divergent regions. In *C. elegans*, these regions cover 20% of the reference genome, are enriched for genes that mediate sensory perception, pathogen responses, and xenobiotic stress responses, and appear to be maintained by long-term balancing selection. We found similar regions in *C. briggsae* and *C. tropicalis*, a shared feature that may help explain how selfing species with low genetic diversity live around the world and adapt to diverse environments.

To study these regions, we build high-quality genomes and gene models. We generated chromosome-level reference genomes for two *C. briggsae* strains, community-curated *C. briggsae* gene models, and a gap-free, telomere-to-telomere assembly for the *C. briggsae* reference strain AF16. Our *C. elegans* pangenome of 140 de novo assembled and annotated genomes defines the gene content of hyper-divergent regions, reveals extensive gene copy-number variation, and uncovered large deletions correlated with abamectin resistance. We also connect genomic variation to traits through gene expression: transcriptomes of 207 wild *C. elegans* strains revealed hotspots of expression quantitative trait loci, and mediation analysis links expression differences to organismal traits, including drug and toxicant responses.

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "genome-evolution" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
