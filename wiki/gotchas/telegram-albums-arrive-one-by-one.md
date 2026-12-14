---
title: "Telegram albums arrive one post at a time"
type: gotcha
status: verified
updated: 2026-12-14
sources:
  - medlib:apps/bot/src/services/materials.ts
  - medlib:apps/bot/src/handlers/admin.ts
  - medlib:apps/bot/src/handlers/channel.ts
  - medlib:apps/bot/src/lib/post.ts
  - medlib:SPEC.md
---

# Telegram albums arrive one post at a time

**Trap:** treating an album as one update.

- Each item is its own update with the same `media_group_id`, possibly handled at once. The
  caption with hashtags is usually on one item only, and it may not be the first one stored.
- Nothing says an album is complete. A "no subject" notice sent for the first item could be out of
  date when the caption arrives with a later one.
- Forwarding an album gives it a new `media_group_id`.
- An untagged item that was never imported and arrives alone from the channel cannot be linked to
  items imported by forwarding: they carry different group ids.
- A forward of a post that the channel itself forwarded from elsewhere points to the first source,
  so the bot cannot import it.
- A GIF arrives with `document` set as well as `animation`, so it looks like a file.

**Do instead:**

- Save each item and copy the metadata across the album in one D1 batch (one transaction).
- Only items without hashtags of their own copy. They take the metadata of the tagged item with
  the lowest `message_id` (`materials.has_hashtags`), so arrival order does not matter.
- Send no "без предмета" (no subject) alert for album posts.
- Keep the stored group id when a post is forwarded again. A channel post or edit carries the real
  id, which replaces a forwarded one.
- Skip GIFs. A forward with nothing to index gets a 🤷 reaction, so the admin knows it was not
  imported.

Related: [[webhook-errors-lose-channel-posts]] · [[telegram-cannot-read-channel-history]] · [[0002-files-stay-in-telegram]]
