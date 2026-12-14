---
title: "A failed webhook update is not sent again"
type: gotcha
status: verified
updated: 2026-12-14
sources:
  - medlib:apps/bot/src/index.ts
  - medlib:apps/bot/src/handlers/channel.ts
---

# A failed webhook update is not sent again

**Trap:** expecting a retry, or `bot.catch`, to handle an error in webhook mode.

- The bot Worker answers 200 even when a handler throws, so Telegram does not resend the update.
- grammY calls `bot.catch` only under long polling. With `webhookCallback` the error goes to the
  Worker's own `try`/`catch`.
- The bot cannot read channel history, so a channel post that was not stored stays missing.

**Do instead:** catch errors in the handler that must not lose data, and tell the admins what to
redo. Indexing sends them the `message_id` to forward.

Related: [[telegram-cannot-read-channel-history]] · [[telegram-albums-arrive-one-by-one]]
