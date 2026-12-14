---
title: Publications by project
nav:
  parent: /publications/
  order: 2
  title: By project
---

# {% include icon.html icon="fa-solid fa-layer-group" %}Publications by project

Our papers sorted by research project. A paper can appear under more than one project.

{% include section.html %}

{% include search-box.html %}

{% include search-info.html %}

{% for project in site.data.projects %}
{% include section.html %}

## {{ project.title }} {#{{ project.slug }}}

{% assign project_link = project.slug | prepend: "research/" | append: "/" %}
{% include button.html link=project_link text="About this project" icon="fa-solid fa-arrow-right" flip=true style="bare" %}

{% include list.html data="citations" component="citation" style="rich" filter=project.filter %}
{% endfor %}
