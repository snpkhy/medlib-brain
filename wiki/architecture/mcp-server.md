---
title: MCP server
type: architecture
status: verified
updated: 2026-12-17
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
  - raw/sources/2026-12-12-mcp-review-fixes-brief.md
  - medlib:README.md
  - medlib:apps/mcp/src
  - medlib:apps/api/src/handler.ts
  - medlib#29
---

# MCP server

The same 10 tools let Claude read and edit study content, in two ways. Both go through the content
API's rules, so edits are validated, role-checked and logged like edits in the admin
([[0008-mcp-thin-layer-over-admin-api]]).

| | **Hosted** at `<api host>/mcp` | **Local** stdio (`apps/mcp`) |
| --- | --- | --- |
| Runs in | the API Worker ([[0011-host-mcp-in-the-api-worker]]) | the developer's machine, Node + `tsx` |
| Transport | Streamable HTTP, stateless, JSON answers | stdio |
| Sign-in | Access, like `/v1/admin`; Managed OAuth for clients ([[0012-access-managed-oauth-for-mcp]]) | local: none (`DEV_EDITOR_EMAIL`); deployed API: a service token ([[0009-service-tokens-act-as-an-email]]) |
| Acts as | each editor, as themselves | `DEV_EDITOR_EMAIL` or the token's mapped email |
| Reads | `content.getCatalog` / `getTopic` on D1, in-process | public `/v1/catalog`, `/v1/topics/<s>/<t>` over HTTP |
| Writes | `handleAdmin` with a synthetic request, in-process | `PUT`/`DELETE /v1/admin/...` over HTTP |
| Connect | `claude mcp add --transport http medlib https://<host>/mcp` or a claude.ai custom connector | `.mcp.json` in the repo; Claude Desktop: `pnpm --silent --dir <repo>/apps/mcp start` |

## Tools

| Kind | Tools |
| ---- | ----- |
| read | `whoami`, `list_catalog`, `get_topic` (paged: 20 questions by default, `from`, `limit` ≤ 50; answers `total` and `next`; the lesson only on the first page) |
| write | `save_subject`, `save_topic`, `save_question`, `save_exam`, `set_subject_courses`, `set_course_subjects` |
| delete | `delete_question` |

Left out on purpose: lessons, users, deleting subjects, topics or exams. Those stay in the admin.

Course edits have their own tools, so changing which years a subject is on does not need
`save_subject` with its name and `replace: true`. `set_subject_courses` sets all the courses of one
subject (`[]` takes it off every course). `set_course_subjects` adds subjects to one course or
removes them from it, keeping their other courses, like the admin's "Courses" screen. Both write only
subjects that change, and an unknown id stops the call before any write. `set_course_subjects` sends
one request per subject, so an API failure part way leaves the earlier ones saved; running the call
again finishes it.

## Behaviour

- Input is checked with the shared validators (`@medlib/shared`) before anything is written.
- Tool arguments are strict (`z.strictObject`): an unknown argument is an error, not dropped.
- A save refuses to overwrite an existing item unless the call says `replace: true`. The hosted route
  checks D1 directly; the stdio server reads the public catalog ([[catalog-cache-is-60-seconds]]).
  The check and the write are two steps, so two saves of the same new item at the same moment can
  both pass ([[open-questions]]).
- `replace: true` **merges**: an English text (question `en`, `title.en`, `name.en`), a topic `num`
  or a `position` the call leaves out keeps its stored value; `null` removes it. If a kept `en` has a
  different number of options than the new question, the save is refused and asks for `en` or
  `en: null`.
- The server instructions tell Claude to enter only content the user gives it, never to invent
  questions, answers or explanations, and to add English only when the source has it.
- Content goes live as soon as it is saved. There is no draft or review state; a person checking
  in the admin is the safeguard.
- Hosted: a new `McpServer` per request, no sessions, nothing kept between requests. Only `POST` is
  served; `GET` and `DELETE` get 405 with `Allow: POST` ([[stateless-mcp-must-refuse-get]]). If
  `handleAdmin` throws, the details go to the log and the client gets only a request id.
- Hosted answers: 401 without a valid Access token, 403 without a role, 503 when Access is not
  configured (except localhost with `DEV_EDITOR_EMAIL`).

## Code

- `apps/mcp/src`: `tools.ts` tools and instructions · `client.ts` HTTP client (stdio) · `config.ts`
  environment · `server.ts` `createServer` and `handleMcpRequest` · `index.ts` stdio entry.
- `apps/api` depends on the workspace package `@medlib/mcp`; the `/mcp` route and the shared
  `signIn()` are in `apps/api/src/handler.ts`.
- The SDK adds about 257 KiB gzip (1494 KiB raw) to the Worker bundle, well under the 3 MiB free
  limit ([[workers-free-plan-limits]]).

## Settings (stdio only)

| Variable | Meaning |
| -------- | ------- |
| `MEDLIB_API_URL` | API origin; default `http://localhost:8788` |
| `CF_ACCESS_CLIENT_ID`, `CF_ACCESS_CLIENT_SECRET` | service token, only for a deployed API; only in `apps/mcp/.env` (ignored by git) |

The token is sent only to an `https://` URL, and requests use `redirect: "manual"`: a 3xx means an
Access login page, and following it would leak the token. If the API is down, the stdio
server says `could not reach the API at <url> (<error code>)`. The hosted route needs no new
variables or secrets.

## Setup

- Hosted: [[runbook-connect-claude-to-hosted-mcp]].
- Stdio against a deployed API: [[runbook-connect-mcp-to-deployed-api]].

## Gotchas

- [[mcp-stdout-is-the-protocol]] · [[windows-crlf-breaks-biome]] · [[workers-types-have-no-opaqueredirect]]
- [[stateless-mcp-must-refuse-get]]
- Vitest prints harmless "sourcemap points to missing source files" warnings for the SDK.

## Related

- [[admin-access-and-roles]] · [[content-api]] · [[product-status]]
