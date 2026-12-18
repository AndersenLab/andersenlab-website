---
title: Photo albums
nav:
  parent: /blog/
  order: 1
---

# {% include icon.html icon="fa-solid fa-images" %}Photo albums

Lab retreats, Worm Olympics, celebrations, and other times together, from 2013 to now.

{% assign albums = site.albums | sort: "date" | reverse %}

{% include year-links.html data=albums %}

{% assign years = albums | group_by_exp: "d", "d.date | date: '%Y'" %}
{% for year in years %}
<h3 id="{{ year.name }}">{{ year.name }}</h3>
<div class="album-list">
  {% for album in year.items %}
    <a class="album-card" href="{{ album.url | relative_url }}">
      <img
        src="{{ 'images/albums/' | append: album.folder | append: '/thumbs/' | append: album.cover | relative_url }}"
        alt="{{ album.title | xml_escape }}"
        loading="lazy"
        width="360"
        height="360"
      >
      <span class="album-card-title">{{ album.title }}</span>
      <span class="album-card-info">{{ album.date | date: "%b %Y" }} · {{ album.photos.size }} photo{% if album.photos.size != 1 %}s{% endif %}</span>
    </a>
  {% endfor %}
</div>
{% endfor %}
