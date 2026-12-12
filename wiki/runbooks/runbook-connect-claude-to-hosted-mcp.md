---
title: "Runbook: connect Claude to the hosted /mcp"
type: runbook
status: draft
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
  - medlib#29
---

# Runbook: connect Claude to the hosted /mcp

**Done by a person**, after medlib#29 is merged. Agents must not change Access or deploy. Not yet
tried on any environment (status `draft`). Start with **dev**.

1. In the admin's **existing** Access application, add the path `<host>/mcp`. Do not make a new
   application: the Worker checks one `ACCESS_AUD` and would reject it.
2. Turn on **Managed OAuth** in that application. If dynamic client registration is restricted,
   add the client's redirect URI (the exact claude.ai one is not known yet, see [[open-questions]]).
3. Deploy the API.
4. Add the connector:
   - Claude Code: `claude mcp add --transport http medlib https://<host>/mcp`
   - claude.ai: a custom connector with `https://<host>/mcp`.
5. Sign in with the Google account that has a role in the admin. Check with the `whoami` tool.
6. Open the admin in a browser and make sure its sign-in still works.

Expected errors: 401 = not signed in, 403 = the email has no role (add it under "Користувачі"),
503 = Access is not configured on that environment.

Related: [[mcp-server]] · [[0012-access-managed-oauth-for-mcp]]
