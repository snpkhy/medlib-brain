---
title: "Runbook: connect the local stdio MCP server to a deployed API"
type: runbook
status: draft
updated: 2026-12-12
sources:
  - medlib:README.md
  - raw/sources/2026-12-12-mcp-server-brief.md
---

# Runbook: connect the local stdio MCP server to a deployed API

Only for the stdio server. To use Claude from claude.ai or with your own sign-in, use the hosted
`/mcp` instead: [[runbook-connect-claude-to-hosted-mcp]].

**Done by a person.** Agents must not create tokens, change Access policies or deploy. None of these
steps has been done yet, and the flow has not been tested end to end (status `draft`).

1. Use the **dev** environment first, never production.
2. Zero Trust → Access → Service credentials: create a service token. Its secret goes only into
   `apps/mcp/.env` (ignored by git).
3. In the admin's Access application, add a policy with the **Service Auth** action that includes
   that token.
4. Set `ACCESS_SERVICE_TOKENS=<client id>=<email>` in `apps/api/.env.dev` and deploy the API.
5. In the admin under "Користувачі", give that email the **editor** role (not admin).
6. In `apps/mcp/.env` set `MEDLIB_API_URL` (https origin), `CF_ACCESS_CLIENT_ID`,
   `CF_ACCESS_CLIENT_SECRET`.
7. Check with the `whoami` tool: it should answer the mapped email and `editor`.

If it fails with a redirect error, Access did not accept the token (step 3).

Related: [[mcp-server]] · [[0009-service-tokens-act-as-an-email]]
