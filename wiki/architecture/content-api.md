---
title: Content API
type: architecture
status: verified
updated: 2026-12-13
sources:
  - medlib:README.md
  - medlib:apps/api/src
  - medlib:apps/api/migrations
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
---

# Content API (`apps/api`)

A Worker with its own D1 for study content. It replaced static files as the source of questions in
three steps: API → admin → the app reads from the API when built with `VITE_CONTENT_API`. Without
that variable the app still reads `apps/miniapp/public/data`.

## Route groups

| Group | Who | Notes |
| ----- | --- | ----- |
| `GET /v1/catalog`, `/v1/topics/<s>/<t>`, `/v1/media/<key>` | everyone | cached (catalog and topics a minute, media a year, immutable) |
| `/v1/admin/*` | Access + role | content, users, media upload, logs; see [[admin-access-and-roles]] |
| `/v1/me/progress` | Telegram users | `GET`/`PUT`/`DELETE`; see [[progress-sync]] |
| `/mcp` | Access + role | MCP tools over Streamable HTTP; see [[mcp-server]] (medlib#29, not merged) |

The full route table is in medlib's README ("Content API"). Do not copy it here.

## Things worth knowing

- **Logs** (`logs` table, 30 days): every admin change with changed fields, every refused change
  with the reason, unknown signed-in accounts, and every 500 with its stack. Reads are not logged.
  Every answer has `x-request-id`; editors quote it when something fails.
- **Lesson pictures** go to R2, named by SHA-256, PNG/JPEG/WebP/GIF up to 2 MB checked by first
  bytes; SVG refused.
- **Courses** of a subject: `PUT /v1/admin/subjects/<id>/courses` replaces the whole list
  (`{courses: [1, 2]}`, `[]` for none); logged as a change of the subject with the old and new
  list. See [[content-model]].
- Admin request bodies are capped at 64 KB; progress `PUT` at 1 MB.
- Without Access settings the admin routes answer 503; without `BOT_TOKEN` the progress routes
  answer 503.

## Related

- [[system-overview]] · [[content-model]] · [[mcp-server]] · [[catalog-cache-is-60-seconds]]
