---
layout: post
title: "Added Showcase"
date: 2022-05-21
category: jekyll
img: /assets/img/2022.svg
---
I added a showcase CSS item.
<div class="showcase">
<div class="showcase-image"><img src="{{ '/assets/img/bg.svg' | relative_url }}" style="width:15rem" alt="{{post.title}}_IMG"></div>
<div class="card clickable">This is an Example</div>
</div>

<pre>
<code>
 &lt;div class="showcase" &gt;
 &lt;div class="showcase-image" &gt; &lt;img src="/assets/img/bg.svg" style="width:15rem" alt="{{post.title}}_IMG" &gt; &lt;/div &gt;
 &lt;div class="card clickable" &gt;This is an Example &lt;/div &gt;
 &lt;/div &gt;
</code>
</pre>
