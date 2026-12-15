---
title: Product status
type: product
status: verified
updated: 2026-12-13
sources:
  - medlib:README.md
  - medlib:apps/bot/src
  - raw/sources/2026-12-12-mcp-server-brief.md
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
---

# Product status

What exists on 2026-12-12. Update this page when something ships.

## Bot (`apps/bot`)

| Phase (SPEC §12) | Scope                                          | State                      |
| ---------------- | ---------------------------------------------- | -------------------------- |
| 1                | skeleton, `/health`, `/webhook`, `/start`      | ✅ built                   |
| 2                | indexing channel posts, hashtags, import       | ⏳ not started             |
| 3                | membership check and delivery                  | ⏳ not started             |
| 4                | catalog by course                              | ✅ built, not merged yet   |
| 5                | FTS5 search                                    | ⏳ not started             |
| 6                | admin commands                                 | ⏳ not started             |
| 7                | Mini App                                       | ✅ built as `apps/miniapp` |

`/start` already says what is in the study app and shows a **🧪 Тести** button that opens it.
The catalog (Курс → Предмет → Тип → materials, 8 per page, newest post first) remembers each user's last course in the
bot's own D1 (`user_course`), until the content API can share it with the study app.

## Study app (`apps/miniapp`)

Built: all five tabs, lessons before tests, 3D atlas (bones, joints, muscles), ECG simulator,
calculators, reading from the content API when built with `VITE_CONTENT_API`, and progress sync for
Telegram users ([[progress-sync]]).

Subjects in the catalog: anatomy, chemistry, biology, English, histology, Latin, physics. STEP 2 has
no subjects yet, so it shows as "coming soon". There are no official KROK booklets in the bank.

Not built: sign-in on the website (Telegram / Google) and sync for website users.

## Content API and admin (`apps/api`, `apps/admin`)

Built: content routes, admin with roles, lessons with pictures (R2), logs, Telegram progress.

## MCP server (`apps/mcp`)

PR medlib#29, **not merged**: the local stdio server, and the same tools hosted in the API Worker at
`/mcp`. Tested locally and in workerd; not yet on a deployed API, with Managed OAuth, from a
claude.ai connector, with a real service token, or from Claude Desktop. See [[mcp-server]].

## Deploys

Done by a person only. CI deploys the study app and the bot from `main` only when the repository
variables `DEPLOY_MINIAPP` / `DEPLOY_BOT` are on.

## Related

- [[product-overview]] · [[open-questions]]
