---
---

{% include section.html size="full" %}

<div class="home-hero">
  <div class="home-hero-inner">
    <img class="home-hero-logo" src="{{ 'images/logo.png' | relative_url }}" alt="Andersen Lab">
    <p class="home-hero-tagline">Discovering the molecular mechanisms of evolutionary change</p>
  </div>
</div>

{% include section.html %}

<div class="home-research">
<div class="home-research-text" markdown="1">

## Our research

We use nematode natural variation to find the genes and molecular mechanisms that underlie individual differences, including how parasites resist the drugs used to treat them.

<div class="home-buttons">
  <a class="home-button primary" href="{{ 'research/' | relative_url }}">Learn more</a>
  <a class="home-button" href="{{ 'people/' | relative_url }}">Meet the lab</a>
  <a class="home-button" href="{{ 'join/' | relative_url }}">Join the lab</a>
</div>

</div>
<img class="home-research-image" src="{{ 'images/team/lab-photo.jpg' | relative_url }}" alt="The Andersen Lab" loading="lazy">
</div>

<div class="area-grid">
  <a class="area" href="{{ 'research/natural-variation/' | relative_url }}">
    <span class="area-icon">{% include art/area-qtl.svg %}</span>
    <span class="area-title">Quantitative genetics<br>of nematodes</span>
  </a>
  <a class="area" href="{{ 'research/genome-evolution/' | relative_url }}">
    <span class="area-icon">{% include art/area-genome.svg %}</span>
    <span class="area-title">Genomics<br>of natural populations</span>
  </a>
  <a class="area" href="{{ 'research/anthelmintic-resistance/' | relative_url }}">
    <span class="area-icon">{% include art/area-drug.svg %}</span>
    <span class="area-title">Parasitology and drug resistance</span>
  </a>
  <a class="area" href="{{ 'research/wild-sampling/' | relative_url }}">
    <span class="area-icon">{% include art/area-ecology.svg %}</span>
    <span class="area-title">Ecology<br>of nematodes</span>
  </a>
</div>

{% include section.html %}

## News

{% assign news = site.posts | slice: 0, 2 %}
{% for d in news %}
  {% include post-excerpt.html lookup=d.slug %}
{% endfor %}

<div class="home-buttons">
  <a class="home-button" href="{{ 'blog/' | relative_url }}">Lab news</a>
</div>

{% include section.html %}

## Recent publications

{% assign recent = site.data.citations | data_filter: "!id.to_s.include?('protocols.io')" | sort: "date" | reverse %}
{% for d in recent limit: 5 %}
  {% include citation.html id=d.id title=d.title authors=d.authors publisher=d.publisher date=d.date link=d.link pdf=d.pdf pmc=d.pmc image=d.image buttons=d.buttons tags=d.tags description=d.description kind=d.kind style="rich" %}
{% endfor %}

<div class="home-buttons">
  <a class="home-button primary" href="{{ 'publications/' | relative_url }}">All publications</a>
  <a class="home-button" href="{{ 'research/' | relative_url }}">About our research</a>
</div>
