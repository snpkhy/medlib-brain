---
title: "0004: One build is both the Telegram Mini App and the website"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - medlib:SPEC.md
---

# 0004: One build is both the Telegram Mini App and the website

**Status:** Accepted · 2026-11-28

## Context

Students should be able to study inside Telegram and in a normal browser.

## Decision

`apps/miniapp` is one static React + Vite build. A thin wrapper over `telegram-web-app.js`
(`src/lib/tg.ts`) adds Telegram features when it runs inside Telegram.

## Alternatives rejected

Not recorded. See [[open-questions]].

## Consequences

- Every feature must work without Telegram. Telegram-only parts (progress sync, back button, links
  opening in the phone's browser) are switched on only inside Telegram.
- Website users have no sign-in or sync yet.

## Related

- [[progress-sync]] · [[product-overview]]
