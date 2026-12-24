---
layout: layouts/project.njk
kind: projects
id: "video-quality-analyzer"
slug: "video-quality-analyzer"
lang: en
title: "Video Quality Analyzer"
summary: "Objective technical video quality analysis"
date: 2026-12-23
image: "/assets/video-quality-analyzer-cover.webp"
status: "Working local MVP intended for validation and adaptation to specific requirements"
technologies: ["NestJS", "Angular", "BullMQ", "FFmpeg"]
repository: ""
demo: ""
seoTitle: "Video Quality Analyzer — Objective technical video quality analysis"
seoDescription: "Video Quality Analyzer — automated technical video and audio inspection, defect detection, timestamps and reproducible reports."
galleryTitle: "Interface screenshots"
gallery:
  - image: "/assets/project-galleries/video-quality-analyzer-1.png"
    width: 941
    height: 788
    caption: "Video analysis queue"
    alt: "Video Quality Analyzer video intake page and job queue"
  - image: "/assets/project-galleries/video-quality-analyzer-2.png"
    width: 1005
    height: 781
    caption: "Adding a video to the queue"
    alt: "Adding a video link and selecting automatic analysis"
  - image: "/assets/project-galleries/video-quality-analyzer-3.png"
    width: 833
    height: 810
    caption: "Technical analysis report"
    alt: "A Video Quality Analyzer report with measured and expected video properties"
  - image: "/assets/project-galleries/video-quality-analyzer-4.png"
    width: 775
    height: 927
    caption: "Analysis result in Telegram"
    alt: "A Telegram message with video analysis results and detected timestamps"
draft: false
---

Video Quality Analyzer is an API-first tool for automated video inspection against formalized technical criteria. It turns labor-intensive manual checks into a reproducible process with measurable indicators, timestamps and structured reports.

## Problem and solution

Manual video inspection requires tracking numerous requirements simultaneously. Some defects can be measured programmatically without relying on subjective judgment or language model responses. The analyzer implements these checks in a reusable analysis core and returns results for human evaluation.

## Capabilities

- Extraction of technical video and audio characteristics.
- Detection of missing audio tracks and digital silence.
- Detection of black frames, frozen images, overexposure and audio clipping.
- Identification of scene transitions and their timestamps.
- Configurable inspection profiles and threshold version history.
- Persistent analysis results with the applied profile version.
- Structured API reports containing measurements and timestamps.
- Angular web interface and an OpenAPI-based API contract.

<!-- project-gallery -->

## Verification and engineering approach

The analysis core uses FFmpeg, FFprobe and programmatic algorithms. An LLM does not decide whether a defect exists; AI tools were used for research, design and software development.

Verification used synthetic clips with known characteristics and real video. One verified run persisted 13 individual analysis results, including audio and visual metrics and scene timestamps. This is an example of technical verification, not a claimed accuracy rate across arbitrary videos.

The API-first architecture separates analysis from the user interface and integrations. The tool does not claim to replace expert judgment about artistic quality or subjective requirements.

## Technology stack

- Backend: Node.js, TypeScript, NestJS 11, REST API, Swagger/OpenAPI.
- Frontend: Angular 21, TypeScript, RxJS, Tailwind CSS 4, Transloco; API client generation with ng-openapi-gen.
- Data and background jobs: PostgreSQL, Drizzle ORM and Drizzle Kit, Redis and BullMQ.
- Media processing: FFmpeg, FFprobe, yt-dlp.
- Infrastructure and verification: Docker, pnpm, automated tests using synthetic and real videos.

**Status:** working local MVP intended for validation and adaptation to specific requirements; no commercial deployment is claimed.
