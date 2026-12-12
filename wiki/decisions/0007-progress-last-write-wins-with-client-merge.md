---
title: "0007: Progress is last-write-wins on the server, merged in the client"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - medlib:apps/miniapp/src/lib/merge.ts
---

# 0007: Progress is last-write-wins on the server, merged in the client

**Status:** Accepted · 2026-12-10

## Context

A Telegram user can study on several devices, sometimes offline.

## Decision

`PUT /v1/me/progress` replaces the whole state with no version check. The app always reads the saved
state, merges it with the local one, and writes the result. Resets carry the time they were made
(`resetAt`).

## Alternatives rejected

Not recorded (e.g. server-side merge or version checks). See [[open-questions]].

## Consequences

- The server stays simple; all merge rules live in `lib/merge.ts` with tests.
- Two devices writing at the same moment can still lose the slower one's newest answers until its
  next sync.

## Related

- [[progress-sync]]
