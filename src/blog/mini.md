---
title: minifeed
layout: /layouts/blog.njk
permalink: /blog/minifeed.html
---

<main class="border tall scrollbar">

## minifeed

{% for item in collections.mini | reverse %}
<div class="media-body card-background rounded">
<h3 class="no-margin">{{ item.date | timestamp }}</h3>
<br>
{{ post.templateContent | safe }}
</div>
{% endfor %}
</main>