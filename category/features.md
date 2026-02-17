---
layout: base
title: Features
description: Updates about new and improved Instapaper features.
permalink: /category/features
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}
{% assign posts = site.posts | where:"category","features" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>