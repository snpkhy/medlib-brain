---
title: "Public catalog reads are cached for a minute"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - raw/sources/2026-12-12-mcp-server-brief.md
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
---

# Public catalog reads are cached for a minute

**Trap:** reading `/v1/catalog` right after a change and trusting it. Public reads carry a one-minute
cache. The MCP server's "already exists" check reads the catalog; no stale answer was seen with Node
`fetch`, but a cache in between could make the check stale.

This affects only the local stdio server. The hosted `/mcp` route checks D1 directly
([[0011-host-mcp-in-the-api-worker]]).

**Do instead:** do not rely on the public catalog for read-after-write checks through a CDN or proxy.

Related: [[mcp-server]] · [[open-questions]]
