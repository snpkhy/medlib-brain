---
title: Progress sync
type: architecture
status: verified
updated: 2026-12-13
sources:
  - medlib:README.md
  - medlib:apps/miniapp/src/lib/sync.ts
  - medlib:apps/miniapp/src/lib/merge.ts
  - medlib:apps/miniapp/src/lib/progress.ts
  - medlib:apps/api/src/progress.ts
  - medlib:apps/api/src/telegram.ts
---

# Progress sync

Progress (`State` in `apps/miniapp/src/lib/progress.ts`: answers, days, mock exams, read lessons,
the unfinished test, theme, language, course) is always kept in `localStorage`. **Inside Telegram**, and only
in a build with `VITE_CONTENT_API`, it is also saved in the content API, one row per Telegram user.
Website users have no sync yet.

## Flow

1. The app sends `Authorization: tma <initData>`. The API checks the HMAC-SHA256 signature with the
   bot token (key = HMAC-SHA256("WebAppData", `BOT_TOKEN`), constant-time compare) and refuses data
   older than 24 hours.
2. On start, and two seconds after a change: `GET` the saved state → merge with the local one →
   `PUT` the result. Offline or on error, keep going with `localStorage` and retry later.
3. **Merge** (`lib/merge.ts`): the later answer to each question wins; days, mock exams and read
   lessons are united; theme and language come from the device that chose them last; the course
   too, but with its own date (`courseAt`), so a later theme change on a device holding an old
   course does not bring it back. Skipping the course question is not dated. An unfinished test
   stays on its device.
4. **Reset**: `DELETE` clears the state and stores `resetAt`. A reset made offline is sent before
   the next read, with the time it was made. A device that sees a newer `resetAt` drops what it
   recorded before that time (keeps theme and language), and the same filter runs on the fetched
   state, so a stale device cannot bring old progress back.

The server does **last write wins** with no version check; correctness comes from read-merge-write
in the client. [[0007-progress-last-write-wins-with-client-merge]]

## When changing `State`

Old saved data must still load (`parseState`), both from `localStorage` and from the API. The API
checks only the outline (`v`, `q`, `days`, `session`, `theme`, `lang`, `exams`, `read`) and keeps
other top-level fields.

## Related

- [[content-api]] · [[glossary]]
