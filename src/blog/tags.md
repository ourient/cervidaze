---
title: tags
layout: layouts/blog.njk
permalink: blog/tags.html
---
<div class="flex">
<main class="border tall scrollbar">

# tags

<details>
<summary>updates</summary>
<ul id="update" class="no-bullets">
	{% for post in collections.update | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>
</details>
<br>
<details>
<summary>references</summary>
<ul id="reference" class="no-bullets">
	{% for post in collections.reference | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>
</details>
<br>
<details>
<summary>our stillness</summary>
<ul id="our-stillness" class="no-bullets">
	{% for post in collections['our stillness'] | reverse %}
		<li>{{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a></li>
	{% endfor %}
</ul>
</details>
</main>
<aside class="border right-side tall short-mobile card-background scrollbar order-last">
	{% include "partials/minifeed.njk" %}
</aside>
</div>