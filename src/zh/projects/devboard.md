---
layout: layouts/project.njk
kind: projects
id: "devboard"
slug: "devboard"
lang: zh-CN
title: "DevBoard"
summary: "面向 AI 智能体的可控软件开发流程"
date: 2026-12-23
image: "/assets/devboard-cover.webp"
status: "可运行的本地工程工具"
technologies: ["Angular", "NestJS", "PostgreSQL", "Git"]
repository: ""
demo: ""
seoTitle: "DevBoard — 面向 AI 智能体的可控软件开发流程"
seoDescription: "DevBoard — AI 开发流程管理、Git 代码审查与合并请求，提供智能体 API 和人工验收机制。"
galleryTitle: "界面截图"
gallery:
  - image: "/assets/project-galleries/devboard-1.png"
    width: 1130
    height: 908
    caption: "DevBoard 项目列表"
    alt: "DevBoard 中的工程项目列表"
  - image: "/assets/project-galleries/devboard-2.png"
    width: 1269
    height: 905
    caption: "DevBoard 任务看板"
    alt: "按状态分列显示任务的 DevBoard 项目看板"
  - image: "/assets/project-galleries/devboard-3.png"
    width: 1274
    height: 907
    caption: "支持 Markdown 的任务详情与历史"
    alt: "DevBoard 任务页面，显示 Markdown 详情、Git 提交和操作历史"
  - image: "/assets/project-galleries/devboard-4.png"
    width: 1268
    height: 905
    caption: "任务评论与工作日志"
    alt: "DevBoard 任务讨论及工作日志中的验证结果"
  - image: "/assets/project-galleries/devboard-5.png"
    width: 1393
    height: 656
    caption: "AI 智能体通过 MCP 创建问题"
    alt: "ChatGPT 通过 MCP 集成在 DevBoard 中创建任务"
draft: false
---

DevBoard 是一个本地工程协作平台，将成熟的软件开发实践应用于 AI 辅助编程。智能体承担实现工作，人类负责需求、质量和代码集成的最终控制。

## 问题与解决方案

快速生成代码并不意味着开发过程可控。任务上下文、代码审查、测试记录以及未完成工作与稳定版本的隔离同样重要。DevBoard 将这些环节整合为统一流程。

## 主要功能

- 项目看板、任务、验收标准、评论、附件和历史记录。
- 面向外部智能体的 REST API，用于获取任务和提交工作成果。
- 本地 Git 集成，支持提交登记、变更统计和差异查看。
- 合并请求支持分支累计差异、版本历史及针对具体代码版本的审批。
- CLI 支持发布和安全合并已批准的变更，并检查 SHA 和工作区状态。
- 工作日志记录耗时、验证结果及智能体报告的 token 用量；不宣称具备自动 token 计量能力。
- 任务进入 REVIEW 状态时发送带签名的 Webhook。

<!-- project-gallery -->

## 工程实践

智能体获取需求，在功能分支中实现并测试，随后提交代码、合并请求和报告。人类负责审查、批准并启动合并。本地 Git 操作由 CLI 执行，而非后端服务。

DevBoard 也用于自身开发。合并请求功能通过 DevBoard 自身发布和审查；实际验收发现 CLI 安装依赖当前 Git 分支的问题，并通过独立 CLI 分发解决。

## 技术栈

Angular、TypeScript、NestJS、PostgreSQL、TypeORM、REST/OpenAPI、Node.js CLI、Git、diff2html、Docker Compose、Playwright。采用数据库迁移、单元测试、集成测试和浏览器测试。

**状态：** 可运行的本地工程工具，非商业 SaaS 平台。
