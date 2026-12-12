---
title: "0009: An Access service token acts as a listed email with a role"
type: decision
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
  - medlib:apps/api/src/access.ts
---

# 0009: An Access service token acts as a listed email with a role

**Status:** Accepted · 2026-12-12 · Since [[0011-host-mcp-in-the-api-worker]], needed only for the
local stdio server against a deployed API

## Context

The MCP server must reach the deployed admin API without a browser. Access service tokens have no
email: the JWT carries the Client ID in `common_name` and an empty `sub`.

## Decision

`ACCESS_SERVICE_TOKENS` lists `<client id>=<email>` pairs. The API admits a service token only if its
`common_name` is listed, then treats it as that email, which needs a row in `users` (editor, not
admin). All other JWT checks still apply. Empty setting = no change. The API refuses to start if the
setting is set without Access, has a malformed pair, or lists a Client ID twice.

## Alternatives rejected

- A new auth path for programs — would duplicate the roles model and hide the actor in the logs.

## Consequences

- Logs show which token-email made each change; access is revoked by removing the user or the pair.

## Related

- [[admin-access-and-roles]] · [[runbook-connect-mcp-to-deployed-api]]
