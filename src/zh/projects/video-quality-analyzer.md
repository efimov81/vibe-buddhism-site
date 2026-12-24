---
layout: layouts/project.njk
kind: projects
id: "video-quality-analyzer"
slug: "video-quality-analyzer"
lang: zh-CN
title: "Video Quality Analyzer"
summary: "客观的视频技术质量分析"
date: 2026-12-23
image: "/assets/video-quality-analyzer-cover.webp"
status: "可运行的本地 MVP"
technologies: ["NestJS", "Angular", "BullMQ", "FFmpeg"]
repository: ""
demo: ""
seoTitle: "Video Quality Analyzer — 客观的视频技术质量分析"
seoDescription: "Video Quality Analyzer — 自动化音视频技术检测、缺陷识别、时间戳及可重复的分析报告。"
galleryTitle: "界面截图"
gallery:
  - image: "/assets/project-galleries/video-quality-analyzer-1.png"
    width: 941
    height: 788
    caption: "待分析视频队列"
    alt: "Video Quality Analyzer 视频提交页面与任务队列"
  - image: "/assets/project-galleries/video-quality-analyzer-2.png"
    width: 1005
    height: 781
    caption: "将视频加入队列"
    alt: "添加视频链接并选择自动分析"
  - image: "/assets/project-galleries/video-quality-analyzer-3.png"
    width: 833
    height: 810
    caption: "技术分析报告"
    alt: "Video Quality Analyzer 报告，展示视频实测值与预期参数"
  - image: "/assets/project-galleries/video-quality-analyzer-4.png"
    width: 775
    height: 927
    caption: "Telegram 中的分析结果"
    alt: "Telegram 消息中的视频分析结果与检测到的时间戳"
draft: false
---

Video Quality Analyzer 是一个 API 优先的视频自动检测工具，依据形式化的技术标准进行检查。它将耗时的人工检测转化为可重复的流程，提供可测量指标、时间戳和结构化报告。

## 问题与解决方案

人工视频检测需要同时关注多项要求。部分缺陷可以通过程序测量，无需依赖主观判断或大语言模型的回答。分析器将这些检查封装在可复用的分析核心中，并提供结果供人工评估。

## 主要功能

- 提取视频与音频技术参数。
- 检测音轨缺失及数字静音。
- 检测黑帧、画面冻结、过曝及音频削波。
- 识别场景切换及相应时间戳。
- 可配置的检测配置及阈值版本历史。
- 保存分析结果和所使用的配置版本。
- 通过 API 提供包含测量值和时间戳的结构化报告。
- Angular Web 界面及基于 OpenAPI 的接口契约。

<!-- project-gallery -->

## 可验证性与工程实践

分析核心采用 FFmpeg、FFprobe 和程序化算法。大语言模型不负责判断缺陷是否存在；AI 工具用于研究、设计和软件开发。

验证使用具有已知特征的合成视频及真实视频。一次经过验证的运行保存了 13 项独立分析结果，包括音视频指标和场景时间戳。这是技术验证实例，并非对任意视频准确率的承诺。

API 优先架构将分析逻辑与用户界面及集成分离。工具不宣称能够替代专家对艺术质量或主观要求的判断。

## 技术栈

- 后端：Node.js、TypeScript、NestJS 11、REST API、Swagger/OpenAPI。
- 前端：Angular 21、TypeScript、RxJS、Tailwind CSS 4、Transloco；通过 ng-openapi-gen 生成 API 客户端。
- 数据与后台任务：PostgreSQL、Drizzle ORM、Drizzle Kit、Redis、BullMQ。
- 媒体处理：FFmpeg、FFprobe、yt-dlp。
- 基础设施与验证：Docker、pnpm，使用合成视频和真实视频进行自动化测试。

**状态：** 可运行的本地 MVP，用于验证和适配具体需求，不宣称已完成商业部署。
