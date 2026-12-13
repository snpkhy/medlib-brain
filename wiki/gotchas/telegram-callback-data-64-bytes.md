---
title: "Telegram callback data is at most 64 bytes"
type: gotcha
status: verified
updated: 2026-12-13
sources:
  - medlib:SPEC.md
  - medlib:apps/bot/src/lib/callback.ts
---

# Telegram callback data is at most 64 bytes

**Trap:** putting a search query or long ids in inline-button callback data.

**Do instead:** use the compact codec in `apps/bot/src/lib/callback.ts` (SPEC §8): `b` (courses),
`b:c2`, `b:c2:s5`, `b:c2:s5:tlecture:p1` (pages count from 0), `d:123`, later `q:p2`. `c0` means
no course and `t-` no type. Encoding refuses data over 64 bytes, and decoding accepts only what
the encoder writes, so a stale or forged button does nothing. Keep the search query in the message text or a short-lived D1
row, never in the callback.

Related: [[glossary]], [[sqlite-null-needs-is]]
