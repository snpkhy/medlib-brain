---
title: "The bot catalog must list an album once"
type: gotcha
status: verified
updated: 2026-12-13
sources:
  - medlib:apps/bot/src/services/catalog.ts
  - medlib:apps/bot/src/services/delivery.ts
  - medlib:apps/bot/test/catalog.test.ts
---

# The bot catalog must list an album once

**Trap:** every post of a Telegram album is its own row in `materials`, with the same
`media_group_id` and the same metadata. Listing rows lists each photo or file of the album as a
separate button, and page counts are wrong.

**Do instead:** group by `COALESCE(m.media_group_id, 'id:' || m.id)`, so a single post is its own
group. The `'id:'` prefix keeps the key text for both kinds, so an id can never equal an album id.
Count pages with `COUNT(DISTINCT …)` over the same key. Take the button's id and title from the
first post: SQLite fills bare columns from the row that `MIN(m.message_id)` picked, which is a
SQLite feature, not standard SQL. Tapping that button sends the whole album, because delivery
copies every post with the same `media_group_id`.

## Related

- [[sqlite-null-needs-is]]
- [[telegram-cannot-read-channel-history]]
