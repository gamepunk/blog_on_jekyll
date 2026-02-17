---
layout: base
title: API
description: Developer resources and API documentation for Instapaper.
permalink: /category/api
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}

{% assign posts = site.posts | where:"category","api" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>