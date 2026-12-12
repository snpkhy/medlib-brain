---
title: "0012: Cloudflare Access Managed OAuth signs MCP clients in"
type: decision
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
  - medlib#29
---

# 0012: Cloudflare Access Managed OAuth signs MCP clients in

**Status:** Accepted · 2026-12-12 · Not yet tried on a deployed environment

## Context

MCP clients such as claude.ai connectors sign in with OAuth. The admin already uses Cloudflare
Access ([[0005-access-for-identity-users-table-for-roles]]).

## Decision

Turn on Access **Managed OAuth** on the admin's Access application, with `<host>/mcp` added to it.
Access acts as the OAuth server: a client without a token gets 401 with `WWW-Authenticate` pointing
to `/.well-known/oauth-authorization-server`, and after sign-in Access forwards
`Cf-Access-Jwt-Assertion` to the Worker as for the admin. Source: Cloudflare's Managed OAuth docs
page dated 2026-11-03.

## Alternatives rejected

- `workers-oauth-provider` with Access for SaaS — needs its own KV, 6 secrets and sign-in code.

## Consequences

- No new variables, secrets or sign-in code in the Worker.
- `/mcp` must be in the **same** Access application: the Worker checks one `ACCESS_AUD`, so a
  separate application would be rejected.
- Open: whether Managed OAuth is on the Zero Trust free plan, and whether the admin's browser flow
  still works once it is on ([[open-questions]]).

## Related

- [[mcp-server]] · [[admin-access-and-roles]] · [[runbook-connect-claude-to-hosted-mcp]]
