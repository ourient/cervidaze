---
title: tags
layout: layouts/blog.njk
permalink: blog/tags_v2.html
---
<main class="border">

## tags

### updates
<ul class="no-bullets">
	{% for post in collections.update | reverse %}
		<li><a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>

### references
<ul class="no-bullets">
	{% for post in collections.reference | reverse %}
		<li><a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>

</main>