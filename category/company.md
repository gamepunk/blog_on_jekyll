---
layout: base
title: Company
description: News about Instapaper as a company.
permalink: /category/company
---

<!-- Hero Section -->
{% include header.html %}

{% include categories.html %}
{% assign posts = site.posts | where:"category","company" %}

<!-- Article Grid -->
<section class="articles">
  <div class="articles__grid">
    {% for post in posts %}
      {% include article-card.html post=post %}
    {% endfor %}
  </div>
</section>