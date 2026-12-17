---
title: Resources
nav:
  order: 4
  tooltip: Strains, protocols, software, and data
redirect_from:
  - /Research/Reagents/
  - /Tools/Software/
  - /Research/Data/
  - /Outreach/
---

{% include section.html full=true background="images/research/HawaiiSampling.jpg" dark=true %}

# {% include icon.html icon="fa-solid fa-toolbox" %}Resources

Strains, protocols, software, and data from the lab, free for the community to use.

{% include section.html %}

<div class="pub-links">
  <a href="#strains">Strains and reagents</a>
  <a href="#protocols">Protocols</a>
  <a href="#software">Software</a>
  <a href="#data">Data</a>
  <a href="#collect">Collect nematodes</a>
</div>

## Strains and reagents {#strains}

{% include resource-row.html size="large" image="images/resources/caendr.png" link="https://caendr.org/" title="CaeNDR" description="The *Caenorhabditis* Natural Diversity Resource: wild strains, whole-genome data, and genetic mapping tools for *C. elegans*, *C. briggsae*, and *C. tropicalis*." %}
{% include resource-row.html image="images/resources/riails-n2-cb4856.png" link="https://doi.org/10.1371/journal.pgen.1000419" title="N2 x CB4856 RIAILs (QX1 to QX239)" description="From Rockman et al. Contact Erik with a short description of your assay. We usually send 20 RIAILs, the N2 and CB4856 parents, and *npr-1* near-isogenic lines." %}
{% include resource-row.html image="images/resources/riails-qx1430-cb4856.jpg" link="https://doi.org/10.1534/g3.115.017178" title="QX1430 x CB4856 RIAILs (QX240 to QX598)" description="From Andersen et al. 2015. Contact Erik with a short description of your assay. We usually send 20 RIAILs and the QX1430 and CB4856 parents." %}
{% include resource-row.html image="images/resources/nils.png" link="https://andersenlab.org/NILs/" title="Near-isogenic lines" description="Search our NILs by genomic interval. Available on request." %}
{% include resource-row.html image="images/resources/fosmids.png" link="https://andersenlab.org/fosmid/" title="Fosmids" description="Search N2 and CB4856 fosmids by genomic interval. Available on request." %}

{% include button.html link="contact/" text="Request strains" icon="fa-solid fa-envelope" %}

{% include section.html %}

## Protocols {#protocols}

Protocols.io published protocols are below. Other lab protocols are on the [Protocols page]({{ 'research/protocols/' | relative_url }}).

{% include list.html data="citations" component="citation" style="rich" filter="id.to_s.include?('protocols.io')" %}

{% include button.html link="research/protocols/" text="All protocols" icon="fa-solid fa-arrow-right" flip=true style="bare" %}

{% include section.html %}

## Software {#software}

Code for the lab is on [GitHub](https://github.com/AndersenLab). Our computational methods are written up in the [Dry Guide](https://andersenlab.org/dry-guide/).

<ul class="software-list">
{% for tool in site.data.software %}
  <li><a href="{{ tool.link }}"><strong>{{ tool.name }}</strong></a>: {{ tool.blurb }}</li>
{% endfor %}
</ul>

For field sampling we use two Fulcrum apps: [Nematode Field Sampling](http://www.fulcrumapp.com/apps/nematode-field-sampling) and [Nematode Isolation](http://www.fulcrumapp.com/apps/nematode-isolation/).

{% include section.html %}

## Data {#data}

Genome sequences and variant calls for wild strains are released through [CaeNDR](https://caendr.org/). Data for each paper are with the paper on its journal site, or in the lab's [GitHub](https://github.com/AndersenLab).

Data files from a few older papers:

- [Andersen et al. 2012, Nature Genetics](https://doi.org/10.1038/ng.1050): [RAD-seq SNP calls](https://github.com/AndersenLab/Rad-Seq/raw/master/data/41188.SNP.WS210.txt), [supplementary methods](https://github.com/AndersenLab/Rad-Seq/raw/master/supporting%20materials/FullMethods.pdf)
- [Andersen et al. 2015, G3](https://doi.org/10.1534/g3.115.017178): RIAIL genotypes and phenotypes in the journal supplement
- [Cook et al. 2016, Genetics](https://doi.org/10.1534/genetics.116.191148): [imputed variants](https://storage.googleapis.com/andersenlab.org/publications/2016Cooketal/WI.20160408.impute.vcf.gz), [annotated variants](https://storage.googleapis.com/andersenlab.org/publications/20160408/WI.20160408.snpeff.vcf.gz)
- [Evans et al. 2016, G3](https://doi.org/10.1534/g3.116.035162): [supplementary figures](https://storage.googleapis.com/andersenlab.org/publications/2016EvansG3/Supp_Figures.zip)
- [Laricchia et al. 2017, Molecular Biology and Evolution](https://doi.org/10.1093/molbev/msx155): supplement on the journal site

{% include section.html %}

## Collect nematodes as a citizen scientist {#collect}

{% include figure.html image="images/resources/lab-collecting.jpg" caption="Lab members collecting nematodes." width="400px" %}

We are always looking for new wild *Caenorhabditis* strains from around the world. If you'd like to help, [contact us]({{ 'contact/' | relative_url }}) and we will send you everything you need. Mail the plates back, and we'll tell you what species you found.

1. Collect rotting fruits, flowers, seeds, nuts, bark, or other plant material.
2. Put the samples on the agar plates we send.
3. Wait a couple of days.
4. Seal the plates with the parafilm provided.
5. Mail them back to us at our expense.

Step-by-step instructions are in our [protocol for collecting nematodes from the wild]({{ '/Protocols/20151206_WormCollectingProtocol.pdf' | relative_url }}).

<p class="placeholder-note">Shipping permits: the current site links two older APHIS permits. Send the current ones if you want them posted here.</p>
