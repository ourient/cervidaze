---
title: blog
layout: /layouts/blog.njk
permalink: /blog/index.html
---

<div class="flex">
<main class="border tall">
<h1>blog</h1>
<p>here you will find my various thoughts, updates, and retrospectives. if you go a bit further, you'll
	see
	archived posts from my previous blog, <b>our stillness</b>.</p>
<p>if you want updates on when i make a new post, i have an <a title="RSS feed"
		href="https://cervidaze.me/rss.xml" target="_blank">RSS feed</a>. alternatively, i have a <a
		href="https://tally.so/r/mZZgqA" target="_blank">newsletter form</a>, where you can both
	subscribe
	and unsubscribe to emails from me.</p>
<h2>recent posts</h2>
<ol class="post-list">
		{% for post in collections.posts | getLatestFive %}
                <li>
                    {{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a>
                </li>
        {% endfor %}
</ol>
</main>
<aside class="border right-side tall short-mobile card-background scrollbar order-last">
	{% include "partials/minifeed.njk" %}
</aside>
</div>