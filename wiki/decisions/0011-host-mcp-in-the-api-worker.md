---
title: "0011: Host the MCP tools in the API Worker at /mcp"
type: decision
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
  - medlib:apps/api/src/handler.ts
  - medlib:apps/mcp/src/server.ts
  - medlib#29
---

# 0011: Host the MCP tools in the API Worker at /mcp

**Status:** Accepted · 2026-12-12 · Supersedes the "local stdio only" part of
[[0008-mcp-thin-layer-over-admin-api]]

## Context

[[0008-mcp-thin-layer-over-admin-api]] kept the MCP server local because a remote one would need
OAuth for claude.ai connectors. [[0012-access-managed-oauth-for-mcp]] gives that OAuth without new
code, so the tools can be reached from claude.ai and by every editor.

## Decision

The API Worker serves the same tools over Streamable HTTP at `/mcp`: stateless, JSON answers, a new
`McpServer` per request, no sessions. Tools run in-process: reads use `content.getCatalog` /
`getTopic`, writes call `handleAdmin` with a synthetic request. `/mcp` signs in exactly like
`/v1/admin` (shared `signIn()`), so each editor acts as themselves. The local stdio server stays.

## Alternatives rejected

- Only the local stdio server — every editor would need the repo, Node and a service token.

## Consequences

- Validation, roles and logs are the same as admin edits; the client sees only a request id on a
  failure.
- The read-after-write check reads D1, so the public catalog cache does not affect it
  ([[catalog-cache-is-60-seconds]]).
- Bigger Worker bundle (~257 KiB gzip), still well under the free limit.
- The service-token path ([[0009-service-tokens-act-as-an-email]]) is now needed only for the stdio
  server against a deployed API.

## Related

- [[mcp-server]] · [[runbook-connect-claude-to-hosted-mcp]]
