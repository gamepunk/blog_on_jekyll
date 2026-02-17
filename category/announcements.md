---
layout: base
title: Announcements
description: Important news and announcements from the Instapaper team.
permalink: /category/announcements
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}

{% assign posts = site.posts | where:"category","announcements" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>