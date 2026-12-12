# Brief on apps/mcp — from the Claude session that built it

Received 2026-12-12 from the Claude Code session "MCP server for admin panel tests" (PR medlib#29,
branch feat/admin-mcp-server, CI green, not merged). Kept as given; do not edit.

(1) WHAT IT DOES
A local stdio MCP server (Node, TypeScript, run via tsx). Claude uses it to read and edit study content through the content API's admin routes (apps/api). It does not touch the database directly.
Tools:
- read: whoami, list_catalog, get_topic
- write: save_subject, save_topic, save_question, save_exam
- delete: delete_question
Files:
- src/tools.ts: the tools and the server instructions
- src/client.ts: the HTTP client
- src/config.ts: reads the environment
- src/server.ts: createServer
- src/index.ts: stdio entry point
.mcp.json at the repo root registers it for Claude Code (command: pnpm --silent --dir apps/mcp start). Reads go to the public routes /v1/catalog and /v1/topics/<s>/<t>. Writes are PUT/DELETE to /v1/admin/....

(2) AUTH
- Locally: MEDLIB_API_URL defaults to http://localhost:8788 (pnpm dev:api). No token is needed: the API acts as DEV_EDITOR_EMAIL from apps/api/.dev.vars, and only on localhost with Access unset.
- Deployed: the server sends a Cloudflare Access service token as the CF-Access-Client-Id / CF-Access-Client-Secret headers. Its env vars are CF_ACCESS_CLIENT_ID and CF_ACCESS_CLIENT_SECRET, read from the environment or from apps/mcp/.env (gitignored; template in apps/mcp/.env.example).
- The API side has a new var, ACCESS_SERVICE_TOKENS: comma-separated <client id>=<email> pairs, passed through apps/api/scripts/wrangler-config.mjs. Cloudflare documents that a service-token JWT has no email, carries the Client ID in common_name, and has sub "". apps/api/src/access.ts therefore admits a service token only if its common_name is listed, and the token then acts as the mapped email. That email still needs a role in the users table (editor intended). All other JWT checks (sig, kid, aud, iss, exp, nbf) still apply. An empty setting means no behaviour change. The API refuses to start with this setting if Access isn't configured, if a pair is malformed, or if a Client ID is listed twice.
- Person-only setup steps, none done yet: create the service token in Zero Trust; add a Service Auth policy to the admin Access app; set ACCESS_SERVICE_TOKENS and deploy; give the mapped email the editor role.

(3) DECISIONS (why / rejected)
- A thin layer over the existing admin API, not direct D1 access: changes stay validated, role-checked and logged like admin edits.
- Local stdio, not a remote MCP server on a Worker: simplest option. Rejected for now because a remote one would need OAuth for claude.ai connectors.
- Service token mapped to an email + role, not a new auth path: it reuses the users/roles model and the logs show the actor. Editor, not admin.
- Input is checked with the shared validators (@medlib/shared parseQuestion etc.) before any request, so errors come back early and clear.
- Saves refuse to overwrite an existing item unless replace: true is passed. This is checked by reading the catalog or topic first.
- The server instructions tell Claude never to invent questions, answers or explanations (AGENTS.md rule); English only when the source has it.
- Left out on purpose: lessons, users, and deleting subjects, topics or exams.
- The token is sent only to an https:// URL; config refuses it otherwise. Requests use redirect: "manual": a 3xx means an Access login, and following it would leak the token.
- tsx with --env-file-if-exists=.env runs the TS sources plus the shared package without a build step. Node here is 22.14; native type stripping would not resolve the extensionless imports in shared.
- New deps: @modelcontextprotocol/sdk and zod; tsx and vitest (dev).

(4) GOTCHAS
- In the Windows clone, core.autocrlf=true gives a CRLF checkout, and Biome wants LF. pnpm lint fails locally on untouched files (CI on Linux passes). pnpm format rewrites about 160 unrelated files. Format only the changed files.
- This repo's git diff --name-only printed status prefixes ("M\tpath"), which broke a pipe. Loop over git ls-files -m instead.
- API tests share D1 rows across tests in one file, so use unique emails or ids per test.
- stdout carries the MCP protocol: log only to stderr, and use pnpm --silent.
- For smoke tests, use wrangler dev --persist-to <scratch dir> --var ... so the developer's own local D1 and .dev.vars are left alone. In my run the seed step left the catalog empty (not investigated), so the smoke test created its own subject.

(5) OPEN
- Not tested against a real Access service token or a deployed API, and not tested from Claude Desktop.
- The "subject already exists" check reads /v1/catalog, which has cache-control max-age=60. No staleness was seen with Node fetch, but a cache in between could make the check stale.
- No draft/review state yet. Content goes live as soon as it is saved, so a human reviewing it in the admin is the safeguard.
- Lessons and deletes of subjects, topics and exams are not exposed. A possible follow-up.
