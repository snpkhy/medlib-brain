---
title: "0001: Cloudflare Workers and D1 on the free plan"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
---

# 0001: Cloudflare Workers and D1 on the free plan

**Status:** Accepted · 2026-11-27

## Context

The bot and later the content API need hosting and a database for a student project with little
money.

## Decision

Run every server part as a Cloudflare Worker with D1 (SQLite, FTS5 for search), static apps on
Cloudflare Pages, files in R2. Stay on the free plan.

## Alternatives rejected

Not recorded in the spec. See [[open-questions]].

## Consequences

- Free-plan limits shape the code: 10 ms CPU per request, 100k requests a day, 50 subrequests per
  request. No heavy processing in a Worker ([[workers-free-plan-limits]]).
- Tests run inside the Workers runtime (`@cloudflare/vitest-plugin`) and offline.

## Related

- [[system-overview]]
