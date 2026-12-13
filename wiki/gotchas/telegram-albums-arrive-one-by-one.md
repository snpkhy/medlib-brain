---
title: "Telegram albums arrive one post at a time"
type: gotcha
status: verified
updated: 2026-12-13
sources:
  - medlib:apps/bot/src/services/materials.ts
  - medlib:apps/bot/src/handlers/admin.ts
  - medlib:SPEC.md
---

# Telegram albums arrive one post at a time

**Trap:** treating an album as one update.

- Each item is its own update with the same `media_group_id`, possibly handled at once. The
  caption with hashtags is usually on one item only, and it may not be the first one stored.
- Nothing says an album is complete. A "no subject" notice sent for the first item can be out of
  date when the caption arrives with a later one.
- Forwarding an album gives it a new `media_group_id`.
- A forward of a post that the channel itself forwarded from elsewhere points to the first source,
  so the bot cannot import it.

**Do instead:** save each item and copy the metadata across the album in one D1 batch (one
transaction), and keep the stored group id when a post is forwarded again. `materials.has_hashtags`
marks the item the others copy.

Related: [[telegram-cannot-read-channel-history]] · [[0002-files-stay-in-telegram]]
