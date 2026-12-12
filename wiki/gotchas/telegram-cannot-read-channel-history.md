---
title: "The Bot API cannot read channel history"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
---

# The Bot API cannot read channel history

**Trap:** expecting the bot to see old posts or deletions.

The bot only receives posts made after it became a channel admin, and it never hears about
deletions.

**Do instead:**
- Old posts: an admin forwards them to the bot, which indexes them by `forward_origin.message_id`.
- Deletions: when `copyMessage` fails with "message not found", mark the material `is_deleted = 1`;
  admins also have `/delete <message_id>`.

Related: [[0002-files-stay-in-telegram]]
