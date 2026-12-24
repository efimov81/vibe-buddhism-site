---
layout: layouts/project.njk
kind: projects
id: "ai-companion"
slug: "ai-companion"
lang: en
title: "AI Companion — NPC"
summary: "An AI character with memory and proactive behavior"
date: 2026-12-23
image: "/assets/ai-companion-npc-cover.webp"
status: "Working experimental prototype"
technologies: ["Angular", "NestJS", "PostgreSQL", "Web Speech API"]
repository: ""
demo: ""
seoTitle: "AI Companion — NPC — An AI character with memory and proactive behavior"
seoDescription: "AI Companion — an AI character with memory, scheduling, voice and proactive messaging. An experiment in controlled LLM application behavior."
galleryTitle: "Interface screenshots"
gallery:
  - image: "/assets/project-galleries/ai-companion-1.png"
    width: 1732
    height: 790
    caption: "Conversation and character state"
    alt: "AI Companion showing a conversation and the character state panel"
  - image: "/assets/project-galleries/ai-companion-2.png"
    width: 1530
    height: 896
    caption: "Conversation memory and context"
    alt: "An AI Companion conversation with selected memory and generation context"
  - image: "/assets/project-galleries/ai-companion-3.png"
    width: 1084
    height: 877
    caption: "Character and relationships"
    alt: "An AI Companion character profile with habits, friends and conversation"
  - image: "/assets/project-galleries/ai-companion-4.png"
    width: 1804
    height: 893
    caption: "Character schedule"
    alt: "The character weekly schedule and availability periods"
draft: false
---

AI Companion is an experimental application exploring interaction with an AI character that goes beyond answering messages. Its behavior depends on conversation context, scheduling, availability and internal state.

## Problem and solution

A conventional chatbot reacts to user requests. This project explores a different interaction model: a character retains context, considers the circumstances of a conversation, initiates conversations and uses multiple feedback channels.

## Capabilities

- LLM-powered conversations with retained history and context.
- Configurable character state, including energy, fatigue, mood and initiative.
- Scheduling and availability modes that influence message handling.
- Proactive message scheduler with frequency limits and eligibility conditions.
- Voice playback of replies in the active conversation using the browser Web Speech API.
- Audio cues and system notifications respecting interface state and silent mode.
- Diagnostics for scheduler decisions and notification delivery.

<!-- project-gallery -->

## Engineering approach

The LLM generates text, while deterministic application logic controls availability, frequency limits, interface state and notification triggers. This makes behavior testable independently of the model's wording. Particular attention is paid to tab switching, background behavior and duplicate message delivery.

## Technology stack

Angular, TypeScript, Node.js, NestJS, PostgreSQL, REST API, LLM integration, browser Web Speech and Notifications APIs, scheduling and programmatic behavior rules.

**Status:** working experimental prototype, not a general-purpose autonomous agent or a psychological service.
