---
title: Bot access and delivery
type: architecture
status: verified
updated: 2026-12-16
sources:
  - medlib:SPEC.md
  - medlib:apps/bot/src/handlers/access.ts
  - medlib:apps/bot/src/services/membership.ts
  - medlib:apps/bot/src/env.ts
  - medlib:apps/bot/src/handlers/delivery.ts
  - medlib:apps/bot/src/services/delivery.ts
  - medlib:apps/bot/src/lib/telegram-errors.ts
  - medlib#35
---

# Bot access and delivery

Bot phase 3 (SPEC §7.4, §7.5, §7.7, §9): only channel members use the bot, and a material reaches
the user as a copy of its channel post. Files stay in Telegram ([[0002-files-stay-in-telegram]]).

## Who counts as a member

The check runs for every private update except those from `ADMIN_IDS`. It calls
`getChatMember(CHANNEL_ID, user_id)`. A user is a member when the status is `creator`,
`administrator` or `member`, or `restricted` with `is_member = true`. `left`, `kicked` and a
restricted user who is not in the channel are not members. The bot has to be an administrator of
the channel for this call to work.

Telegram answers `400 user not found` for someone it has never seen in the channel. The bot treats
that as "not a member" and shows the join instructions. Any other error goes to the error boundary.

## The join button

A non-member gets a refusal message. When `CHANNEL_INVITE_URL` is set (an `https://t.me/` link),
the refusal carries a button to join the channel. When it is empty, there is no button and the text
tells the user to ask a channel admin for a link. A person fills the real link in: anyone who has it
can join the channel, so it is not committed.

A link in any other form is logged and hides the button. It does not throw: the config is read on
every update, so one typo in an optional variable would stop the whole bot.

## The cache

The answer is stored in `membership_cache`. Only a **member** row is reused, for
`MEMBERSHIP_TTL_SECONDS` (3600 in `wrangler.toml`). A non-member row is written but ignored on the
next update, so someone who has just joined is let in at once and does not wait an hour. The price
is one `getChatMember` call per update from a non-member. Someone who leaves the channel keeps
access until their cached row is older than the TTL.

## Delivery

A material button carries `d:<id>`. The bot loads the post, or the whole album when the material
has a `media_group_id`, and sends it with `copyMessage` / `copyMessages` from the channel.
`PROTECT_CONTENT` sets `protect_content` on the copy (`true` only in production). Hidden and
deleted materials are not delivered.

## When a material is marked deleted

The bot never hears about deleted channel posts ([[telegram-cannot-read-channel-history]]). A
material gets `is_deleted = 1` only when Telegram refuses the copy with `message to copy not found`
or a similar 400 error (see `lib/telegram-errors.ts`). For an album, every post of the album is
marked. The user then sees "this material is no longer available" and the material leaves the
catalog. Any other copy error is not a deletion: it goes to the error boundary and nothing is
marked, so a network or rate-limit error does not hide a good material.

**Known limit:** `copyMessages` skips posts it cannot find and returns only the new message ids, so
the bot cannot tell which source post was skipped. If part of an album is gone, the user gets an
incomplete album and nothing is marked. Only an album where no post can be copied is marked. An
admin removes the dead post with `/delete <message_id>`.

## Errors

Handlers run inside an error boundary ([[grammy-catch-never-runs-on-webhook]]). A failure on a
button tap also answers the callback query, so the button stops spinning.

## Related

- [[system-overview]] · [[product-status]] · [[0003-bot-is-webhook-only]]
