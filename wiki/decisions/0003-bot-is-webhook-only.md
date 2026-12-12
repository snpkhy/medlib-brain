---
title: "0003: The bot stays webhook-only; app endpoints live in the content API"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
  - medlib:README.md
---

# 0003: The bot stays webhook-only; app endpoints live in the content API

**Status:** Accepted · 2026-12-05

## Context

The spec first planned `/api/*` routes for the Mini App inside the bot Worker.

## Decision

The study app's server needs (content, progress) are served by `apps/api`, a separate Worker with
its own database. The bot Worker only answers Telegram's webhook and `/health`.

## Alternatives rejected

- `/api/*` in the bot Worker — the original plan in SPEC §8; replaced by the content API.

## Consequences

- The progress API needs the bot's token as its own secret to check Mini App `initData`.
- Two databases that do not share tables ([[system-overview]]).

## Related

- [[content-api]] · [[progress-sync]]
