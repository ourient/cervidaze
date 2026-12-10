---
title: archive
layout: layouts/blog.njk
permalink: blog/archive.html
---
<main class="border">
	<h2>archive v2</h2>
	<ul class="no-bullets">
		{% for post in collections.posts %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
		{% endfor %}
	</ul>
</main>