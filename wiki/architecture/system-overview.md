---
title: System overview
type: architecture
status: verified
updated: 2026-12-12
sources:
  - medlib:AGENTS.md
  - medlib:README.md
  - medlib:SPEC.md
---

# System overview

A pnpm monorepo of TypeScript apps on Cloudflare ([[0001-cloudflare-workers-and-d1]]).

```
 Telegram ──webhook──▶ apps/bot (Worker, D1 medlib-{dev,prod})
    │                     └─ /start shows a button that opens ▼
    │
    └─ Mini App ─────────▶ apps/miniapp (static, Cloudflare Pages) ◀── browsers (website)
                               │  reads catalog/topics, syncs progress (Telegram only)
                               ▼
 editors ─Access/Google─▶ apps/api (Worker, D1 medlib-content-*, R2 medlib-media-*)
                           ├─ serves apps/admin at /admin/
                           ├─ /mcp ◀── Claude (claude.ai connector, Claude Code)
                           └─ /v1/admin/* ◀── apps/mcp (local, stdio) ◀── Claude
```

| App | Runs on | Data | Page |
| --- | ------- | ---- | ---- |
| `apps/bot` | Worker, webhook only | D1 with materials, subjects, membership cache | [[0003-bot-is-webhook-only]] |
| `apps/miniapp` | Cloudflare Pages | static JSON or the content API; `localStorage` | [[progress-sync]] |
| `apps/api` | Worker | content D1, R2 for lesson pictures, logs | [[content-api]] |
| `apps/admin` | served by the API at `/admin/` | through the API | [[admin-access-and-roles]] |
| `apps/mcp` | inside the API Worker at `/mcp`, or on the developer's machine | through the API's rules | [[mcp-server]] |
| `packages/shared` | — | types and validators used by all | [[content-model]] |

- Two separate databases: the bot's (materials) and the content one (study app). They do not
  share tables.
- Each deployable has `dev` and `production` environments. The production bot and database are
  never used for development.
- Database IDs and Access settings are not in git; `apps/api/scripts/wrangler-config.mjs` writes
  `wrangler.<env>.json` from environment variables.

## Related

- [[product-overview]] · [[content-api]]
