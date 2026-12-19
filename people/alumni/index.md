---
redirect_from:
  - /team/alumni/
nav:
  parent: /people/
  order: 2
title: Alumni
---

# {% include icon.html icon="fa-solid fa-user-graduate" %}Lab alumni

Where the people who trained in the Andersen Lab are now.

{% include section.html %}

## Where our alumni are now

{% include alumni-map.html %}

{% assign order = "Postdoctoral researchers,Graduate students,Masters and visiting students,Research staff,Visiting scientists,Undergraduates" | split: "," %}
{% for g in order %}
{% assign people = site.data.alumni | where: "group", g %}
{% if people.size > 0 %}
{% include section.html %}

## {{ g }}

<table class="alumni-table">
  <thead><tr><th>Name</th><th>Years</th><th>Role in the lab</th><th>Now</th><th></th></tr></thead>
  <tbody>
  {% for a in people %}
    <tr>
      <td>{{ a.name }}</td>
      <td>{{ a.years }}</td>
      <td>{{ a.role }}</td>
      <td>{{ a.now }}</td>
      <td>{% if a.linkedin and a.linkedin != "" %}<a href="{{ a.linkedin }}" aria-label="{{ a.name }} on LinkedIn">{% include icon.html icon="fa-brands fa-linkedin" %}</a>{% endif %}</td>
    </tr>
  {% endfor %}
  </tbody>
</table>
{% endif %}
{% endfor %}

{% include section.html %}

{% include button.html link="people/" text="Back to current members" icon="fa-solid fa-arrow-left" %}
