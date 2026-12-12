---
title: "0006: Lessons are a small Markdown subset rendered as React, never HTML"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - medlib:packages/shared/src/lesson.ts
---

# 0006: Lessons are a small Markdown subset rendered as React, never HTML

**Status:** Accepted · 2026-12-05

## Context

Editors write lesson text with headings, lists, notes, links and pictures.

## Decision

A small Markdown subset (`#`/`##`, `-` and `1.` lists, `>` notes, `**bold**`, `*italic*`,
`https://` links, `![caption](media/<key>)`) parsed by `packages/shared/src/lesson.ts`. Both the
admin and the app turn it into React elements, never into HTML.

## Alternatives rejected

Not recorded. A likely reason (inferred, not confirmed): rendering stored HTML would let lesson text
inject markup or scripts into the app. See [[open-questions]].

## Consequences

- Safe by construction; new formatting needs a change in the shared parser and both renderers.

## Related

- [[content-model]]
