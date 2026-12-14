---
layout: layouts/project.njk
id: vibe-buddhism
slug: vibe-buddhism
kind: projects
lang: en
title: Vibe Buddhism
summary: How a satirical page about AI-generated code became a multilingual static site with browser tests.
date: 2026-12-13
status: Published
technologies: [Eleventy, Nunjucks, TypeScript, CSS, Web Audio API, Playwright]
image: /assets/zen.png
seoTitle: Building Vibe Buddhism — ROGA & KOPYTA AI
seoDescription: How a satirical page about AI-generated code became a multilingual static site with browser tests.
draft: false
---

## From a single page to three languages

Vibe Buddhism began as a joke about accepting generated code. The original page combined an illustration, an oracle and a singing bowl in a handful of files. Translating that page raised a practical question. If the oracle changes, how many copies of its code should we have to edit?

## One template, three voices

Eleventy builds a separate HTML page for each language. The Nunjucks template reads localized sayings and answers. It writes the eight steps directly into the page, so the teaching remains readable without JavaScript.

The browser adds the interaction. TypeScript controls the carousel and dialogs. Web Audio combines four tones to produce the slow pulse of the bowl. Sound starts only when the visitor turns it on.

## Testing a circle

A random sequence can look convincing even if a saying has gone missing. Playwright follows the carousel for a full turn, compares the results with the source collection and checks the step back across the boundary. The same test runs in all three languages before publication on GitHub Pages.
