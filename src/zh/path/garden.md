---
layout: "layouts/journey-chapter.njk"
kind: "path"
id: "path-garden"
lang: "zh-CN"
slug: "garden"
title: "枯山水"
summary: "在 Fortan 从以服务端为主的开发转向用 Angular 构建用户界面。"
company: "Fortan"
role: ""
technologies: ["Angular"]
focus: ["前端开发", "组件架构"]
experience: "学会依据界面行为划分组件边界。"
image: "/assets/journey/garden.png"
alt: "山径穿过薄雾，通往峰顶"
epigraph: "两块石头之间的留白，也是庭园的一部分。"
relatedProjects: []
relatedArticles: []
seoTitle: "枯山水 — 修行之路"
seoDescription: "在 Fortan 从以服务端为主的开发转向用 Angular 构建用户界面。"
draft: false
---

做服务端开发时，我习惯思考程序会收到什么响应。到了界面上，又多了一个问题。等待响应时，人会看到什么？

## 组件的边界

想象一张没有任何行的列表。数据还在加载，搜索没有结果，还是请求失败了？三种情形都可以留白，却帮不了用户多少。

使用 Angular 时，我学着判断哪个组件应当区分这些状态，哪个只需显示数据行。一条看似关乎布局的边界，就这样成了工程决策。
