---
---


{% include section.html full=true background="images/campus/bascom-sunset.jpg" dark=true %}

# Discovering the molecular mechanisms of evolutionary change

We use natural variation in *Caenorhabditis* nematodes to find the genes and molecular mechanisms that make individuals differ, including how parasitic worms resist the drugs used to treat them.

{% include button.html link="research" text="Our research" %}
{% include button.html link="team" text="Meet the team" %}
{% include button.html link="join" text="Join the lab" %}

{% include section.html %}

## Research

{% include card.html image="images/research/worm_variation1.png" link="research/natural-variation/" title="Natural variation and gene-by-environment interactions" subtitle="QTL and genome-wide mapping across wild strains" %}
{% include card.html image="images/research/anthelmintics.jpg" link="research/anthelmintic-resistance/" title="Anthelmintic resistance" subtitle="From C. elegans to parasitic nematodes" %}
{% include card.html image="images/research/variant-calling.png" link="research/genome-evolution/" title="Genome evolution and pangenomes" subtitle="Telomere-to-telomere genomes for selfing species" %}
{% include card.html image="images/research/HawaiiSampling.jpg" link="research/wild-sampling/" title="Wild sampling and ecology" subtitle="Collecting nematodes around the world" %}

{% include section.html %}

## The lab

<img class="lab-photo" src="{{ 'images/team/lab-photo.jpg' | relative_url }}" alt="The Andersen Lab">

{% include button.html link="team" text="Meet the team" icon="fa-solid fa-arrow-right" flip=true style="bare" %}

{% include section.html %}

## Recent papers

{% assign recent = site.data.citations | data_filter: "!id.to_s.include?('protocols.io')" | sort: "date" | reverse %}
{% for d in recent limit: 4 %}
  {% include citation.html id=d.id title=d.title authors=d.authors publisher=d.publisher date=d.date link=d.link image=d.image buttons=d.buttons tags=d.tags description=d.description style="rich" %}
{% endfor %}

{% include button.html link="publications" text="All publications" %}

{% include section.html %}

## News

{% assign news = site.posts | slice: 0, 3 %}
{% for d in news %}
  {% include post-excerpt.html lookup=d.slug %}
{% endfor %}

{% include button.html link="blog" text="All news" %}

{% include section.html %}

## Resources

[CaeNDR](https://caendr.org/), the Dry Guide, protocols, reagents, data and software are on the Resources page.
