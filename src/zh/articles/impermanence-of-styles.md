---
layout: layouts/article.njk
kind: articles
id: articles-impermanence-of-styles
slug: "impermanence-of-styles"
lang: zh-CN
title: "论样式无常"
summary: "谈层叠、继承，以及对抗选择器优先级的徒劳。"
date: 2026-12-13
image: "/assets/articles/impermanence-of-styles.png"
tags: ["CSS", "Markdown", "SCSS"]
seoTitle: "Vibe Buddhism 的 CSS 层叠：从格言到 Markdown"
seoDescription: "为什么强调文字会独占一行，列表会变成网格？从真实的选择器看何时该删规则，何时该拆分样式表。"
draft: false
---

谈层叠、继承，以及对抗选择器优先级的徒劳。

> 莫把一条规则当作定论。文件下方或许早已有了另一条。

## 一个词离开了它的行

大师让弟子在一句话里强调*一个*词。弟子用了两颗星号，左右各一颗。这句话会占几行？

这得看弟子有没有读完[样式表](https://github.com/efimov81/vibe-buddhism-site/blob/0d61354/src/assets/style.css)。文件前面有这么一条规则。

```css
em {
  display: block;
  font-size: 2.39vw;
  margin-top: 1vw;
}
```

在 `vibe.njk` 里，格言用 `em` 标记，理应独占一行。Markdown 也把星号变成 `em`。如果强调文字只用这条规则，句子中间就会冒出一则微型格言。视口宽 375 像素时，字号约为 9 像素。这个数是按 `2.39vw` 算的，并非对本文的实测。

### 这个词后来怎样了

答案就在同一个文件的后面。

```css
.prose em {
  display: inline;
  font:
    italic 1em Georgia,
    serif;
  color: inherit;
}
```

在文章里，`.prose em` 胜出。类选择器提高了优先级。`inherit` 让颜色取自父元素，字号的 `1em` 也以父元素的字号为准。那 `margin-top` 去了哪里？哪儿也没去。它仍然设在元素本身，只是普通行内文字的垂直外边距撑不开行距。

调试时记住这点很省事。你大可以花一天给父元素换字体，等子元素继承家风。可它早已有了自己的 `font` 声明。

## 列表如何有了三列

在[架构缘起一文](/zh/articles/emerging-architecture/)中，网站肩上的担子渐重。只数一数 Git 里 `src/assets/style.css` 的行数，也能看出它在长大。

| 提交      | 行数 |
| --------- | ---: |
| `ac94a5b` |  505 |
| `2ffd0bc` |  683 |
| `0d61354` |  846 |

排版也占行。更值得数的是，有几种东西都叫 `li`。首页每一项有标题，还有放在 `span` 里的说明。编号由 `li:before` 提供。三列就这么来了。

```css
li {
  display: grid;
  grid-template-columns: 10% 42% auto;
  line-height: 1.2;
}
```

“读文件”这一项未必需要说明。若全局网格用到这里，编号后的文字会落在第二列，第三列便可专心修空。现在文章有两条规则护身。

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

第一条恢复普通列表项，第二条去掉生成的编号。漏掉第二条，一条戒律就可能有两个编号，功德却不会翻倍。

### 谁对间距有最后发言权

看看本文 `h2` 的下外边距。三条声明都是同一张作者样式表里的普通声明，没有分层。

1. 全局 `h2` 通过简写属性 `margin` 得到 `4vw` 的下外边距。
2. 视口宽度不超过 750 像素时，后面的 `h2` 指定 `35px`。优先级相同，顺序决定胜负。
3. 文章里的 `.prose h2` 把下外边距设为 `0.6em`。即使把移动端的 `h2` 挪到最后，带类的选择器仍会赢。媒体查询只给参选资格，不多给一票。

## 改一处的代价

假设为了修文章，给全局 `li` 写上 `display: list-item !important`。首页网格就失效了。宽度不超过 750 像素时，那里还写着 `grid-template-columns: 14% auto`。声明比网格活得久。

文件里已有一处用途很明确的 `!important`，在 `prefers-reduced-motion: reduce` 时禁用动画。至于列表，我们依旧没告诉浏览器究竟指哪个列表。

### 何时值得重构

- 若在开发者工具里关掉一条声明就好了，先在 750 像素两侧都看看这两个页面。确认它已无用，就删掉。
- 若每个新栏目都得撤销网格、计数器和边框，就值得给首页列表单设一个类，连移动端规则一起迁过去。文章排版留给 `.prose`。
- 若各部分独立变化，分文件便于维护。SCSS 能把文件合起来。单独放一个文件的全局 `li` 编译后依旧能找到每个列表项。

弟子关掉编辑器，打开首页。格言独占一行。今天头一回，这是个好消息。

_本文由 AI 从俄语翻译，尚未经中文母语者审校。_
