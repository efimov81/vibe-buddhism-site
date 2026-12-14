---
layout: layouts/article.njk
kind: articles
id: articles-impermanence-of-styles
slug: "impermanence-of-styles"
lang: en
title: "On the Impermanence of Styles"
summary: "On the cascade, inheritance and the futility of resisting specificity."
date: 2026-12-13
image: "/assets/articles/impermanence-of-styles.png"
tags: ["CSS", "Markdown", "SCSS"]
seoTitle: "CSS in Vibe Buddhism — from a motto to Markdown"
seoDescription: "How emphasis becomes a block, a list turns into a grid and a maintainer decides whether to delete a rule or split a stylesheet."
draft: false
---

On the cascade, inheritance and the futility of resisting specificity.

> Consider no rule final. There may already be another one further down the file.

## A word leaves the line

The master asked the apprentice to emphasise _one_ word in a sentence. The apprentice supplied two asterisks, one on either side. How many lines will the sentence occupy?

That depends on whether the apprentice finished reading [the stylesheet](https://github.com/efimov81/vibe-buddhism-site/blob/0d61354/src/assets/style.css). Early on we find this rule.

```css
em {
  display: block;
  font-size: 2.39vw;
  margin-top: 1vw;
}
```

In `vibe.njk`, the motto is an `em`. It deserves a line of its own. Markdown turns the asterisks into the very same element. Leave just this rule for emphasis and a miniature motto appears mid-sentence. At a viewport width of 375 pixels its font size would be about 9 pixels. That figure comes from the arithmetic of `2.39vw`, not a measurement of the published article.

### What actually happened to the word

Further down the same file comes the answer.

```css
.prose em {
  display: inline;
  font:
    italic 1em Georgia,
    serif;
  color: inherit;
}
```

Inside the article, `.prose em` wins. The class adds specificity. The colour comes from the parent via `inherit`, and the font size of `1em` is relative to the parent’s font size. Where did `margin-top` go? Nowhere. It still applies to the element. A vertical margin on ordinary inline text simply does not push lines apart.

This distinction saves time in the inspector. You can spend all day changing the parent’s typeface and waiting for the child to inherit the family values. The child already has a `font` declaration of its own.

## How the list acquired three columns

In [the architecture story](/en/articles/emerging-architecture/) the site takes on new duties. You can see the growth in Git just by counting lines in `src/assets/style.css`.

| Commit    | Lines |
| --------- | ----: |
| `ac94a5b` |   505 |
| `2ffd0bc` |   683 |
| `0d61354` |   846 |

Formatting consumes lines too. A more interesting count is how many different things go by the name `li`. On the home page an item contains a title and an explanation in a `span`. The number comes from `li:before`. Hence the three columns.

```css
li {
  display: grid;
  grid-template-columns: 10% 42% auto;
  line-height: 1.2;
}
```

An item saying “Read the file” might have no explanation. If the global grid reaches it, the text after the number gets column two. Column three practises emptiness. Two rules currently protect the article.

```css
.prose li {
  display: list-item;
  padding: 0.25rem;
  font: inherit;
  border: none;
}

.prose li:before {
  content: none;
}
```

The first restores a normal list item. The second removes the generated number. Omit the second and a single precept can acquire two numbers without doubling its spiritual weight.

### Who had the last word on spacing?

Follow the bottom margin of an `h2` in this article. All three declarations are normal declarations in the same unlayered author stylesheet.

1. The global `h2` gets `4vw` at the bottom via the `margin` shorthand.
2. At 750 pixels and below, a later `h2` sets `35px`. With specificity tied, source order decides.
3. Inside the article, `.prose h2` sets a bottom margin of `0.6em`. Move the mobile `h2` to the end and the class still wins. A media query grants eligibility, no extra votes.

## The cost of a small correction

Suppose we fix the article by setting `display: list-item !important` on the global `li`. The home page grid stops working. At 750 pixels and below it will still say `grid-template-columns: 14% auto`. The declaration will outlive the grid.

The file already uses `!important` to disable animation under `prefers-reduced-motion: reduce`. That priority serves a clear purpose. In the list example we still haven’t told the browser which list we meant.

### When to refactor

- If switching off one declaration in the inspector fixes things, check both pages on either side of 750 pixels. If the declaration has no remaining job, delete it.
- If every new section undoes the grid, counter and borders, give the home page list its own class and move the whole set there, including mobile rules. Keep article typography in `.prose`.
- If those parts change independently, separate files become useful. SCSS can assemble them. A global `li` compiled from its own file will still find every list item.

The apprentice closed the editor and opened the home page. The motto stood on a line of its own. For the first time that day, this was good news.

_AI translation from Russian. No independent editorial review yet._
