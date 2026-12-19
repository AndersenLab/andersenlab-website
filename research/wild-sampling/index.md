---
title: Ecology of nematodes
nav:
  parent: /research/
  order: 4
  title: Ecology of nematodes
---

# Ecology of nematodes

<div class="research-hero-art"><span class="area-icon">{% include art/area-ecology.svg %}</span></div>

We sample wild *Caenorhabditis* nematodes to learn where they live and what shapes their genetic diversity. Deep sampling across the Hawaiian Islands identified hundreds of new strains, a new species, *Caenorhabditis oiwi*, and evidence of shared ancestry between Hawaiian and non-Hawaiian *C. elegans*. Repeated sampling over three years showed that the typical Hawaiian *C. elegans* niche is moderately moist native forest at high elevations with cool temperatures, revealed seven genetically distinct groups across the islands, and found signatures of local adaptation in hyper-divergent regions. To support this work, we developed a highly scalable approach for ecological surveys of selfing *Caenorhabditis* nematodes and the easyFulcrum R package to process and analyze field sampling data.

We will continue long-term sampling in Hawaii. We also do field work locally in Baltimore, where we can readily find *C. briggsae*, and at sites across the Pacific, where the origins of *Caenorhabditis* are being investigated. Our goal is to identify aspects of the natural niche, including pathogens, temperature, and bacterial food.

{% include section.html %}

## Related papers

Papers from our publication list whose titles match this theme. The list updates on its own as new papers appear.

{% assign project = site.data.projects | where: "slug", "wild-sampling" | first %}
{% include lab-key.html %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}

{% include button.html link="research" text="Back to research" icon="fa-solid fa-arrow-left" style="bare" %}
