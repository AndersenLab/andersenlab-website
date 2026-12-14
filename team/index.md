---
title: Team
nav:
  order: 3
  tooltip: About our team
---

{% include section.html full=true background="images/campus/hopkins-entrance.jpg" dark=true %}

# {% include icon.html icon="fa-solid fa-users" %}Team

{% include section.html %}

{% include list.html data="members" component="portrait" filter="role == 'principal-investigator'" %}
{% include list.html data="members" component="portrait" filter="role == 'postdoc'" %}
{% include list.html data="members" component="portrait" filter="role == 'phd'" %}
{% include list.html data="members" component="portrait" filter="role == 'staff'" %}

{% include section.html %}

## Alumni

| Name | Role | Years | Now |
|------|------|-------|-----|
{% for a in site.data.alumni %}| {{ a.name }} | {{ a.role }} | {{ a.years }} | {{ a.now }} |
{% endfor %}
