---
title: archive
layout: layouts/blog.njk
permalink: blog/archive_v2.html
---
<main class="border">
	<h2>archive</h2>
	<ul class="no-bullets">
		{% for post in collections.posts | reverse %}
		<li>{{ post.date }} - <a href="{{ post.url }}">{{ post.data.title }}</a></li>
		{% endfor %}
	</ol>
</main>