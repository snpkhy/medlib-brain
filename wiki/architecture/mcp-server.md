---
title: MCP server
type: architecture
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
  - medlib:README.md
  - medlib:apps/mcp/src
  - medlib#29
---

# MCP server (`apps/mcp`)

A local **stdio** MCP server (Node, TypeScript, run with `tsx`) that lets Claude read and edit study
content. It never touches the database: every call goes through the content API, so edits are
validated, role-checked and logged like edits in the admin
([[0008-mcp-thin-layer-over-admin-api]]).

## Tools

| Kind | Tools | Calls |
| ---- | ----- | ----- |
| read | `whoami`, `list_catalog`, `get_topic` | public `/v1/catalog`, `/v1/topics/<s>/<t>`, `/v1/admin/me` |
| write | `save_subject`, `save_topic`, `save_question`, `save_exam` | `PUT /v1/admin/...` |
| delete | `delete_question` | `DELETE /v1/admin/...` |

Left out on purpose: lessons, users, deleting subjects, topics or exams. Those stay in the admin.

## Behaviour

- Input is checked with the shared validators (`@medlib/shared`) before any request.
- A save refuses to overwrite an existing item unless the call says `replace: true`; it reads the
  catalog or topic first to know ([[catalog-cache-is-60-seconds]]).
- The server instructions tell Claude to enter only content the user gives it, never to invent
  questions, answers or explanations, and to add English only when the source has it.
- Content goes live as soon as it is saved. There is no draft or review state; a person checking
  in the admin is the safeguard.

## Code

`src/tools.ts` tools and instructions · `src/client.ts` HTTP client · `src/config.ts` environment ·
`src/server.ts` `createServer` · `src/index.ts` stdio entry. `.mcp.json` at the repo root registers
it for Claude Code: `pnpm --silent --dir apps/mcp start`.

## Settings

| Variable | Meaning |
| -------- | ------- |
| `MEDLIB_API_URL` | API origin; default `http://localhost:8788` |
| `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET` | Access service token, only for a deployed API; only in `apps/mcp/.env` (ignored by git) |

- Local: run `pnpm dev:api` with `apps/api/.dev.vars`; the API acts as `DEV_EDITOR_EMAIL`.
- Deployed: see [[runbook-connect-mcp-to-deployed-api]]. The token is sent only to an `https://`
  URL, and requests use `redirect: "manual"`: a 3xx means an Access login page, and following it
  would leak the token.

## Gotchas

- [[mcp-stdout-is-the-protocol]]
- [[windows-crlf-breaks-biome]]

## Related

- [[admin-access-and-roles]] · [[0009-service-tokens-act-as-an-email]] · [[product-status]]
