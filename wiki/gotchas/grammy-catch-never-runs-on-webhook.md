---
title: "bot.catch never runs under webhookCallback"
type: gotcha
status: verified
updated: 2026-12-15
sources:
  - medlib:apps/bot/src/bot.ts
  - medlib:SPEC.md
  - medlib#35
---

# `bot.catch` never runs under `webhookCallback`

**Trap:** registering the error handler with `bot.catch(...)` and expecting it to run for a failing
handler in the Worker. grammY calls the handler set by `bot.catch` only from `handleUpdates`, the
loop used in long polling. `webhookCallback` calls `handleUpdate` directly, so the error goes to the
webhook adapter instead and the user gets no answer.

**Do instead:** wrap the handlers with `bot.errorBoundary(handler)` and register every handler on
the returned composer (`createBot` in `apps/bot/src/bot.ts`). The boundary logs the error with
`console.error` and, in a private chat, sends the neutral text `genericError`. The webhook still
returns `200`, so Telegram does not retry the update.

Related: [[0003-bot-is-webhook-only]] · [[bot-access-and-delivery]]
