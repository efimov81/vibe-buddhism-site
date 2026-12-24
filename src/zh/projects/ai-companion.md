---
layout: layouts/project.njk
kind: projects
id: "ai-companion"
slug: "ai-companion"
lang: zh-CN
title: "AI Companion — NPC"
summary: "具有记忆与主动行为的 AI 角色"
date: 2026-12-23
image: "/assets/ai-companion-npc-cover.webp"
status: "可运行的实验原型"
technologies: ["Angular", "NestJS", "PostgreSQL", "Web Speech API"]
repository: ""
demo: ""
seoTitle: "AI Companion — NPC — 具有记忆与主动行为的 AI 角色"
seoDescription: "AI Companion — 具有记忆、日程、语音和主动消息能力的 AI 角色，探索可控的大语言模型应用行为。"
galleryTitle: "界面截图"
gallery:
  - image: "/assets/project-galleries/ai-companion-1.png"
    width: 1732
    height: 790
    caption: "对话与角色状态"
    alt: "AI Companion 对话界面与角色状态面板"
  - image: "/assets/project-galleries/ai-companion-2.png"
    width: 1530
    height: 896
    caption: "对话记忆与上下文"
    alt: "AI Companion 对话及选中的记忆和生成上下文"
  - image: "/assets/project-galleries/ai-companion-3.png"
    width: 1084
    height: 877
    caption: "角色与关系"
    alt: "AI Companion 角色资料，展示习惯、朋友和对话"
  - image: "/assets/project-galleries/ai-companion-4.png"
    width: 1804
    height: 893
    caption: "角色日程"
    alt: "角色每周日程与可用时段设置"
draft: false
---

AI Companion 是一个实验性应用，探索超越被动问答的 AI 角色交互方式。角色行为受到对话上下文、日程、可用状态及内部状态的影响。

## 问题与解决方案

传统聊天机器人通常响应用户请求。本项目探索另一种交互模式：角色保留上下文，考虑交流环境，主动发起对话，并通过多种渠道反馈。

## 主要功能

- 基于大语言模型的对话，保留历史和上下文。
- 可配置的角色状态，包括精力、疲劳、情绪和主动性。
- 影响消息处理的日程和可用状态。
- 主动消息调度，支持频率限制和发送条件。
- 使用浏览器 Web Speech API 在当前对话中播放语音回复。
- 根据界面状态和静音模式控制提示音及系统通知。
- 调度决策和通知发送诊断。

<!-- project-gallery -->

## 工程实践

大语言模型负责文本生成，确定性的应用逻辑负责可用状态、频率限制、界面状态及通知触发。这样可以独立于模型措辞验证系统行为。重点关注标签页切换、后台运行和重复消息发送等场景。

## 技术栈

Angular、TypeScript、Node.js、NestJS、PostgreSQL、REST API、大语言模型集成、浏览器 Web Speech API 和 Notifications API、调度器及程序化行为规则。

**状态：** 可运行的实验原型，非通用自主智能体或心理服务。
