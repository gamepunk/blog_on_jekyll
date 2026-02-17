---
layout: base
title: Pricing
description: Information about Instapaper pricing and Premium features.
permalink: /category/pricing
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}
{% assign posts = site.posts | where:"category","pricing" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>