---
layout: layouts/project.njk
kind: projects
id: "devboard"
slug: "devboard"
lang: en
title: "DevBoard"
summary: "Controlled software development with AI agents"
date: 2026-12-23
image: "/assets/devboard-cover.webp"
status: "Working local engineering tool"
technologies: ["Angular", "NestJS", "PostgreSQL", "Git"]
repository: ""
demo: ""
seoTitle: "DevBoard — Controlled software development with AI agents"
seoDescription: "DevBoard — AI development workflow management, Git review and merge requests. A local issue tracker with an agent API and human-controlled acceptance."
galleryTitle: "Interface screenshots"
gallery:
  - image: "/assets/project-galleries/devboard-1.png"
    width: 1130
    height: 908
    caption: "DevBoard projects"
    alt: "A list of engineering projects in DevBoard"
  - image: "/assets/project-galleries/devboard-2.png"
    width: 1269
    height: 905
    caption: "DevBoard issue board"
    alt: "The DevBoard project board with issues grouped by status"
  - image: "/assets/project-galleries/devboard-3.png"
    width: 1274
    height: 907
    caption: "Issue details with Markdown and history"
    alt: "A DevBoard issue page with Markdown details, a Git commit and audit history"
  - image: "/assets/project-galleries/devboard-4.png"
    width: 1268
    height: 905
    caption: "Issue comments and worklog"
    alt: "A DevBoard issue discussion and verification results in its worklog"
  - image: "/assets/project-galleries/devboard-5.png"
    width: 1393
    height: 656
    caption: "AI agent creates an issue via MCP"
    alt: "ChatGPT creates a task in DevBoard through the MCP integration"
draft: false
---

DevBoard is a local engineering workflow platform that brings established software development practices to AI-assisted coding. Agents perform implementation work while humans retain control over requirements, quality and integration.

## Problem and solution

Generating code quickly does not guarantee a manageable development process. Teams need persistent task context, reviewable changes, recorded test results and separation between unfinished work and stable code. DevBoard brings these activities into one workflow.

## Capabilities

- Project boards, issues, acceptance criteria, comments, attachments and history.
- REST API for external agents to retrieve tasks and publish results.
- Local Git integration with commit registration, change statistics and diff viewing.
- Merge requests with cumulative branch diffs, version history and approval tied to a specific code revision.
- CLI for publishing and safely integrating approved changes, including SHA and working-tree checks.
- Worklogs for elapsed time, verification results and reported token usage; automatic token measurement is not claimed.
- Signed webhooks when an issue enters REVIEW.

<!-- project-gallery -->

## Engineering approach

An agent retrieves requirements, works on a feature branch, runs checks and publishes commits, a merge request and a report. A human reviews and approves the changes and initiates the merge. Local Git operations belong to the CLI rather than the backend.

DevBoard is used to develop itself. Its merge request functionality was published and reviewed through DevBoard, and real acceptance testing exposed a branch-dependent CLI installation issue that was resolved through standalone CLI distribution.

## Technology stack

Angular, TypeScript, NestJS, PostgreSQL, TypeORM, REST/OpenAPI, Node.js CLI, Git, diff2html, Docker Compose and Playwright. Database migrations, unit, integration and browser tests.

**Status:** working local engineering tool, not a commercial SaaS platform.
