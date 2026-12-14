---
layout: layouts/article.njk
kind: articles
id: articles-emerging-architecture
slug: "emerging-architecture"
lang: en
title: "On the Nature of Emergent Architecture"
summary: "The making of Vibe Buddhism, from pure intention to TypeScript strict mode."
date: 2026-12-13
image: "/assets/zen.png"
tags: ["AI", "Vibe Coding", "Architecture", "Software Engineering"]
seoTitle: "From vibe coding to strict TypeScript at Vibe Buddhism"
seoDescription: "How a joke in ChatGPT Sites grew into a multilingual Eleventy site on GitHub Pages, and what the maintainer needs to know when the agent goes offline."
draft: false
---

The making of Vibe Buddhism, from pure intention to TypeScript strict mode.

> Do not grow attached to the architecture. The next agent will change it anyway.

## In the beginning there was intent

In the author’s telling, Vibe Buddhism began in ChatGPT Sites. The idea was a page satirising the developer who accepts generated code with the serenity of an enlightened being. For the sake of experimental rigour, the author would have to accept some generated code. There was no architecture plan.

### The first awakening

The page looked good and worked. The human barely had to write any code. For a joke, speed matters. By the time everyone agrees on an interface for a singing bowl, you can forget what was funny.

The prototype had one priceless quality. You could tap the bowl and decide whether the sound belonged there. In a specification, sound is always appropriate if the specification calls for sound.

## Recognising attachment

For a single showing, a link will do. If you want to keep the work, an awkward question arises. If all I have tomorrow is my directory of files, can I edit a line and publish the page somewhere else? That is how you discover a dependency on a platform, even one in excellent health.

Here the Git record begins. The first commit, `058abc4`, contains exactly five files. Git is discreet about the circumstances of their birth.

```
analytics.js
index.html
main.js
style.css
zen.png
```

That version travels well. A harder question is which of three future copies of `index.html` should get the fix for the bowl. “All of them” displays remarkable faith in humanity.

## Architecture arises

The history marks a multilingual foundation in `ac94a5b`, the Master’s Path in `df3652d` and the T004 refactor in `2ffd0bc`. The easiest way to understand today’s site is to consider edits you would like to make exactly once.

| Edit                  | Where it belongs           |
| --------------------- | -------------------------- |
| Change the header     | `src/_includes/header.njk` |
| Revise the motto      | `src/_data/vibe.json`      |
| Clarify this sentence | The English Markdown file  |

Eleventy builds pages from these sources. The shared frame lives in `base.njk`, the interactive home page in `vibe.njk`. For the article index, `portfolio.njk` filters `collections.all` by section and language. The master who adds a treatise is relieved of maintaining the contents page. He is still responsible for two translations.

GitHub Actions builds the site for GitHub Pages. There is a cost. To fix a typo permanently, you need to know where the HTML came from. An edit in `_site` lives until the next build. See also [the treatise on styles](/en/articles/impermanence-of-styles/).

## Engineering returns

The root `tsconfig.json` sets `"strict": true`. The client inherits it. Here is the entire `client/dom.ts` at the time of writing.

```typescript
export function element<T extends HTMLElement = HTMLElement>(selector: string) {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error("Missing element " + selector);
  return node;
}
```

The caller gets an element or a clear error naming the selector. What if the button selector finds a `div`? The type parameter `T` never looks inside the HTML. One can be quite strictly mistaken about the nature of reality.

For a template change I would ask three separate questions.

1. Do the types agree and does the content validate (`npm run check`)?
2. What made it into the static HTML after `npm run build`, and what does `npm run verify` say about it?
3. What happens when someone clicks? This is where the Playwright suite in `npm test` earns its keep.

## Natural intelligence returns

An agent has finite context and runtime. Suppose the allowance runs out between renaming a button and updating its selector. At this point it helps to have a human who can do three things unaided.

- Read `git diff` and find both sides of the contract.
- Reproduce the failure in a local build.
- Finish the edit or restore a working version.

### What the master learnt

While the question is “Will it be funny?”, free-form generation is a cheap way to see the answer. When a second page must behave like the first, decide what they share and record that decision in a template or a test. You can revisit [the project history](/en/projects/vibe-buddhism/) and take [the source](https://github.com/efimov81/vibe-buddhism-site) home. The ability to read it is sold separately.

_AI translation from Russian. No independent editorial review yet._
