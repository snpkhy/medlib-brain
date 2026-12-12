---
title: "Telegram callback data is at most 64 bytes"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
---

# Telegram callback data is at most 64 bytes

**Trap:** putting a search query or long ids in inline-button callback data.

**Do instead:** use a compact codec, planned in SPEC §8 as `apps/bot/src/lib/callback.ts` (not built
yet), (`b:c2:s5:tlecture:p1`,
`d:123`, `q:p2`) and test the length. Keep the search query in the message text or a short-lived D1
row, never in the callback.

Related: [[glossary]]
