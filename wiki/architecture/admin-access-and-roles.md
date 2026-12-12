---
title: Admin access and roles
type: architecture
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - medlib:apps/api/src/access.ts
  - medlib:apps/api/migrations/0002_users.sql
  - raw/sources/2026-12-12-mcp-server-brief.md
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
---

# Admin access and roles

Two layers ([[0005-access-for-identity-users-table-for-roles]]):

1. **Who you are** — Cloudflare Access with Google as the only login method. `/v1/admin` and `/mcp`
   share one check, `signIn()` in `apps/api/src/handler.ts`. The Worker checks
   `Cf-Access-Jwt-Assertion` against the team's keys and the application's AUD tag. One Access
   application covers `<host>/admin`, `<host>/v1/admin` and `<host>/mcp` (the Worker checks one
   `ACCESS_AUD`). For `/mcp`, Managed OAuth lets MCP clients sign in
   ([[0012-access-managed-oauth-for-mcp]]).
2. **What you may do** — the `users` table (`admin`, `editor`, `viewer`) plus the owner from
   `OWNER_EMAIL`. A signed-in email not in the table gets 403 with that email in the answer, so they
   can ask for exactly it to be added.

- Nobody can change their own role or the owner's, so the admin cannot lock everyone out.
- **Programs** (the local stdio MCP server against a deployed API) use an Access **service token**. Its JWT has no email: the Client
  ID is in `common_name`. The API admits it only if `ACCESS_SERVICE_TOKENS` lists that Client ID,
  and then acts as the mapped email, which still needs a role (editor, not admin).
  [[0009-service-tokens-act-as-an-email]]
- **Locally**, `DEV_EDITOR_EMAIL` in `apps/api/.dev.vars` stands in for Access, only on localhost
  and only while `ACCESS_*` are empty. Deploys never include it.

## Related

- [[content-api]] · [[mcp-server]]
