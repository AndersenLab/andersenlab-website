---
nav:
  parent: /research/
  order: 9
title: Protocols
redirect_from:
  - /Research/Protocols/
---

# {% include icon.html icon="fa-solid fa-flask" %}Protocols

Methods we use in the lab, shared for anyone to use. New protocols we post on protocols.io appear here automatically from Erik Andersen's ORCID record.

{% include section.html %}

## On protocols.io

{% include list.html data="citations" component="citation" style="rich" filter="id.to_s.include?('protocols.io')" %}

{% include section.html %}

## Lab protocol PDFs

{% assign protocol_groups = site.data.protocols | group_by: "group" | sort: "name" %}
{% for group in protocol_groups %}
### {{ group.name }}

<ul>
{% assign items = group.items | sort: "name" %}
{% for protocol in items %}
  <li><a href="{{ '/Protocols/' | append: protocol.file | uri_escape | relative_url }}">{{ protocol.name }}</a></li>
{% endfor %}
</ul>
{% endfor %}
