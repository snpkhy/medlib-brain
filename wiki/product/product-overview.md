---
title: Product overview
type: product
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
  - medlib:README.md
  - medlib:AGENTS.md
---

# Product overview

medlib helps **Ukrainian medical students** study. It has two parts that share one Telegram bot as
the entry point.

## 1. Materials bot

A private Telegram channel holds study materials: lectures, study guides (методички), tests,
presentations, textbooks. The bot indexes every new channel post (metadata only, files stay in
Telegram), and lets **channel members only** find materials by course → subject → type, or by
full-text search, and get a copy in their chat. See [[0002-files-stay-in-telegram]].

## 2. Study app

A web app that opens as a **Telegram Mini App** from the bot and also works as a normal website
([[0004-one-build-mini-app-and-website]]). Ukrainian and English, light and dark theme.

| Tab            | What it does                                                                     |
| -------------- | -------------------------------------------------------------------------------- |
| Головна / Home | continue a session, today's stats, spaced repetition, work on mistakes           |
| Предмети       | subjects → topics → a lesson, then a test with explanations after each answer    |
| КРОК / STEP    | timed mock exams STEP 1 and STEP 2 (1 min per question), results only at the end |
| Лабораторія    | ECG simulator, 3D atlas, medical calculators ("for study only")                  |
| Профіль        | statistics, language, theme, reset                                               |

## 3. Tools for the team

- **Admin** — editors write subjects, topics, questions, lessons and mock exams
  ([[admin-access-and-roles]]).
- **MCP server** — Claude edits the same content under the admin's rules, from claude.ai or Claude
  Code ([[mcp-server]]).

## Principles

- Medical content is never invented: questions, answers and explanations come from a source or an
  editor ([[0008-mcp-thin-layer-over-admin-api]] keeps this for agents).
- Free Cloudflare plan as long as possible ([[0001-cloudflare-workers-and-d1]]).

## Related

- [[product-status]] · [[system-overview]] · [[glossary]]
