---
layout: base
title:  Reviews
description: Reviews and coverage of Instapaper in the press.
permalink: /category/reviews
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}
{% assign posts = site.posts | where:"category","reviews" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>