---
layout: layouts/project.njk
id: vibe-buddhism
slug: vibe-buddhism
kind: projects
lang: zh-CN
title: Vibe Buddhism
summary: 一个关于生成代码的讽刺作品如何成为多语言静态网站，以及它的架构与浏览器测试。
date: 2026-12-13
status: 已发布
technologies: [Eleventy, Nunjucks, TypeScript, CSS, Web Audio API, Playwright]
image: /assets/zen.png
seoTitle: Vibe Buddhism 的诞生 — ROGA & KOPYTA AI
seoDescription: 一个关于生成代码的讽刺作品如何成为多语言静态网站，以及它的架构与浏览器测试。
draft: false
---

## 从一页到三种语言

Vibe Buddhism 始于一个玩笑：接受生成的代码实在太容易了。最初，几份文件里放着一幅画、一位神谕者和一只颂钵。准备翻译时，一个实际问题浮现出来。每次调整神谕的逻辑，要改几份代码？

## 一套模板，三种声音

Eleventy 为每种语言生成独立的 HTML 页面。Nunjucks 模板从语言数据中读取语录和神谕。八正道的文字直接写入 HTML，即使关闭 JavaScript 也能阅读。

浏览器中的轮播与对话框由 TypeScript 控制。Web Audio 将四个音调叠加，其中两个相近的频率带来缓慢的脉动。只有访客按下按钮，颂钵才会响起。

## 走完一圈

随机排列的语录即使少了一句，肉眼也很难察觉。Playwright 会走完一圈，将读到的语录与原始集合核对，再跨过首尾的边界退回一步。发布到 GitHub Pages 之前，三种语言都会经过这项测试。
