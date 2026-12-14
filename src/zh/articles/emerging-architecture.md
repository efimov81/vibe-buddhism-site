---
layout: layouts/article.njk
kind: articles
id: articles-emerging-architecture
slug: "emerging-architecture"
lang: zh-CN
title: "论架构的缘起"
summary: "Vibe Buddhism 的诞生记：从一念清净到 TypeScript 严格模式。"
date: 2026-12-13
image: "/assets/zen.png"
tags: ["AI", "Vibe Coding", "Architecture", "Software Engineering"]
seoTitle: "从氛围编程到严格模式：Vibe Buddhism 的架构演变"
seoDescription: "一个在 ChatGPT Sites 上诞生的玩笑如何变成托管在 GitHub Pages 上的多语言 Eleventy 网站？没有智能体时，维护者还得会些什么？"
draft: false
---

Vibe Buddhism 的诞生记：从一念清净到 TypeScript 严格模式。

> 莫执着于架构。下一位智能体终究会改掉它。

## 起初，只有一念

据作者回忆，Vibe Buddhism 始于 ChatGPT Sites。他想做个讽刺网页，写一位开发者如何以觉者的平静接受生成的代码。为了让实验严谨些，作者本人也得接受一回生成的代码。事先并没有画架构图。

### 初悟

页面好看，也能用。人几乎没写代码。讲笑话尤其需要这种速度。等大家把颂钵的接口商量好，恐怕早忘了笑点在哪儿。

原型有个无价之处。敲一下钵，就能听出这里该不该有声音。在需求文档里，只要写明要有声音，声音就永远合适。

## 觉察执着

只给人看一次，有链接就够了。想把作品留下来，问题就来了。明天若只剩手头这个目录，我还能改一句话，换个地址发布吗？平台即使运转得很好，人也能由此看出自己的依赖。

从这里起，Git 有据可查。首次提交 `058abc4` 里恰好有五个文件。至于它们如何诞生，Git 谨慎地保持了沉默。

```
analytics.js
index.html
main.js
style.css
zen.png
```

这一版很容易带走。难的是，日后有了三份 `index.html`，该在哪一份里修钵？答曰“三份都修”，可见对人性信心之足。

## 架构缘起

历史里有几个路标。多语言基础见 `ac94a5b`，“大师之路”见 `df3652d`，T004 重构见 `2ffd0bc`。想看懂今天的网站，不妨想想哪些修改你只愿做一遍。

| 要改什么   | 改在哪里                   |
| ---------- | -------------------------- |
| 修改页眉   | `src/_includes/header.njk` |
| 修改格言   | `src/_data/vibe.json`      |
| 润色这句话 | 本文的中文 Markdown 文件   |

Eleventy 用这些源文件生成页面。`base.njk` 管公共框架，`vibe.njk` 管交互首页。文章目录由 `portfolio.njk` 按栏目和语言从 `collections.all` 中筛选。大师每添一篇论说，便免去一次手编目录之苦。两份译文的苦还在。

GitHub Actions 为 GitHub Pages 构建网站。分工也有代价。想彻底改掉一个错字，得知道 HTML 从何而来。在 `_site` 里改，寿命只到下次构建。另见[样式无常论](/zh/articles/impermanence-of-styles/)。

## 工程回来了

根目录的 `tsconfig.json` 设有 `"strict": true`，客户端继承这项设置。写作时，`client/dom.ts` 的全文如下。

```typescript
export function element<T extends HTMLElement = HTMLElement>(selector: string) {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error("Missing element " + selector);
  return node;
}
```

调用方要么得到元素，要么看到带选择器的明确报错。可要是按钮的选择器找到了一个 `div` 呢？类型参数 `T` 并不会去翻 HTML。人完全可以严格地误解世界。

所以，改模板时我会分三次问。

1. 类型是否一致，内容校验能否通过（`npm run check`）？
2. `npm run build` 产出的静态 HTML 里有什么，`npm run verify` 查出了什么？
3. 在浏览器里点一下会怎样？这时轮到 `npm test` 里的 Playwright 出场。

## 自然智能回来了

智能体的上下文和工作时间都有限。假设刚给按钮改了名，还没改选择器，额度就用完了。此时，能独立做三件事的人格外可贵。

- 读懂 `git diff`，找出约定的双方。
- 在本地构建中复现错误。
- 完成修改，或者恢复可用版本。

### 大师悟到了什么

还在问“这样好笑吗”的时候，放手生成，花很小的代价就能看到答案。等到第二页也得像第一页那样工作，就该想清楚它们共享什么，把决定写进模板或测试里。[项目往事](/zh/projects/vibe-buddhism/)可以重读，[源码](https://github.com/efimov81/vibe-buddhism-site)可以带走。读懂源码的本事，恕不随附。

_本文由 AI 从俄语翻译，尚未经中文母语者审校。_
