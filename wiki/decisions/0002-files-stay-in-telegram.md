---
title: "0002: Files stay in Telegram; the bot stores metadata only"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
---

# 0002: Files stay in Telegram; the bot stores metadata only

**Status:** Accepted · 2026-11-27

## Context

Study materials are already posted in a private Telegram channel.

## Decision

The bot database stores only `message_id`, `file_id` and metadata. Delivery is `copyMessage` from
the channel to the user's chat, with `protect_content` per config.

## Alternatives rejected

- Storing files outside Telegram — a non-goal in the spec.
- Searching inside files (OCR, PDF text) — a non-goal for now.

## Consequences

- No storage cost, but deleted posts are only noticed when a copy fails
  ([[telegram-cannot-read-channel-history]]).

## Related

- [[product-overview]]
