---
redirect_from:
  - /People/
title: Team
nav:
  order: 3
  tooltip: About our team
---

{% include section.html full=true background="images/campus/hopkins-entrance.jpg" dark=true %}

# {% include icon.html icon="fa-solid fa-users" %}Team

{% include section.html %}

<img class="lab-photo" src="{{ 'images/team/lab-photo.jpg' | relative_url }}" alt="The Andersen Lab on the steps at Johns Hopkins" loading="lazy">

{% include section.html %}

## Principal investigator

<div class="pi-block">
{% include portrait.html lookup="erik-andersen" %}
<div class="pi-text" markdown="1">
Erik Andersen leads the lab's work on natural genetic variation in *Caenorhabditis* nematodes, from quantitative genetics and genome evolution to anthelmintic resistance.

{% include button.html link="team/erik-andersen/" text="Full bio" icon="fa-solid fa-arrow-right" flip=true %}
{% include button.html link="https://github.com/AndersenLab/cv/blob/master/Andersen_CV.pdf?raw=true" text="CV" icon="fa-solid fa-file-lines" %}
</div>
</div>

{% include section.html %}

## Current members

### Postdoctoral researchers

{% include list.html data="members" component="portrait" filter="role == 'postdoc'" %}

### Research staff

{% include list.html data="members" component="portrait" filter="role == 'staff'" %}

### Graduate students

{% include list.html data="members" component="portrait" filter="role == 'phd'" %}

{% include section.html %}

## Alumni

More than 45 people have trained in the lab and gone on to faculty positions, industry, medicine and more.

{% include button.html link="team/alumni/" text="Meet our alumni" icon="fa-solid fa-arrow-right" flip=true %}
