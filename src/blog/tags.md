---
title: tags
layout: layouts/blog.njk
permalink: blog/tags.html
---
<main class="border">

## tags

### updates
<ul id="tag-update" class="no-bullets">
	{% for post in collections.update | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>

### references
<ul id="tag-reference" class="no-bullets">
	{% for post in collections.reference | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>

### our stillness
<ul id="tag-our-stillness" class="no-bullets">
	{% for post in collections['our stillness'] | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>

</main>