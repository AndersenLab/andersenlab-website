---
redirect_from:
  - /Contact/
title: Contact
nav:
  order: 9
  tooltip: Address and location
---

{% include section.html full=true background="images/campus/baltimore-harbor.jpg" dark=true %}

# {% include icon.html icon="fa-regular fa-envelope" %}Contact

{% include section.html %}

{% capture col1 %}

### Administrative and shipping address

Johns Hopkins University  
Department of Biology  
Andersen Lab  
Bascom UTL 383  
3400 N. Charles St.  
Baltimore, MD 21218

{%
  include button.html
  type="address"
  text="Map"
  tooltip="Bascom UTL on Google Maps"
  link="https://www.google.com/maps/search/?api=1&query=Undergraduate+Teaching+Laboratories+Johns+Hopkins+University+Baltimore"
%}

### Parking

Visitor parking is in the San Martin Garage.

### Joining the lab

If you are interested in joining us, see [Join the lab]({{ 'join' | relative_url }}).

{% endcapture %}

{% capture col2 %}

{%
  include figure.html
  image="images/campus/bascom-walk.jpg"
  caption="Bascom Hall on the Homewood campus"
%}

{% endcapture %}

{% include cols.html col1=col1 col2=col2 %}

{% include section.html %}

## Finding Bascom UTL

<div class="map-embed">
  <iframe
    title="Map of Bascom UTL at Johns Hopkins"
    src="https://maps.google.com/maps?q=Undergraduate+Teaching+Laboratories,+Johns+Hopkins+University,+Baltimore,+MD&z=17&output=embed"
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade"
    allowfullscreen
  ></iframe>
</div>

<p class="placeholder-note">An email address and phone number for the lab go here once Erik picks which ones to list.</p>
