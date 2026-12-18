---
title: blog
layout: /layouts/blog.njk
permalink: /blog/index.html
---

<div class="flex">
<main class="border fit-content">
<h1>blog</h1>
<p>here you will find my various thoughts, updates, and retrospectives. if you go a bit further, you'll
	see
	archived posts from my previous blog, <b>our stillness</b>.</p>
<p>if you want updates on when i make a new post, i have an <a title="RSS feed"
		href="https://cervidaze.me/rss.xml" target="_blank">RSS feed</a>. alternatively, i have a <a
		href="https://tally.so/r/mZZgqA" target="_blank">newsletter form</a>, where you can both
	subscribe
	and unsubscribe to emails from me.</p>
<hr>
<h2>recent posts</h2>
<ol id="latest-posts" class="post-list">
		{% for post in collections.posts | getLatestFive %}
                <li>
                    {{ post.date | topDate }}: <a href="{{ post.url }}">{{ post.data.title }}</a>
                </li>
        {% endfor %}
</ol>
</main>
<aside class="border right-side narrow fit-content card-background">
<h2>currently</h2>
<details>
	<summary>listening to</summary>
	<p>"if and when i die" by <b>the world is a beautiful place & i am no longer afraid to die</b>. one of my favorite lyrics from it goes as such:</p>
	<p><em>so when my body chooses to become something more, burn it<br>let the liquid in me dry
	up<br>let it crack like the leaves coming through the driveway of the house i grew up
	in<br>divide me among the people i've loved and ask them this:</em></p>
	<p><em>on the day they find a place where the stars are safe from everything but the brightness of the moon, scatter my ashes there<br>so that from which i came<br>can witness that which i've
	become</em></p>
</details>
<details>
	<summary>working on</summary>
	<p>finding a new job. something that doesn't make me feel like i'm furthering the collapse of
		society</p>
</details>
<h2>hopefully</h2>
<details>
<summary>setting up</summary>

site descriptions for neighbors\
buttons for neighbors without one\
<del>a /media page<del>\
<del>iframe for atabook</del>
</details>
<details>
	<summary>working on</summary>

incorporating more single purpose devices\
migrating from windows to linux\
<del>migrating from notion to obsidian<del>
</details>
</aside>
</div>