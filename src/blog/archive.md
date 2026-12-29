---
title: archive
layout: layouts/blog.njk
permalink: blog/archive.html
---

<div class="flex">
<main class="border tall scrollbar">

# archive
<ul class="no-bullets">
	{% for post in collections.posts %}
	<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>
</main>
<aside class="border right-side tall short-mobile card-background scrollbar order-last">
	{% include "partials/minifeed.njk" %}
</aside>
</div>