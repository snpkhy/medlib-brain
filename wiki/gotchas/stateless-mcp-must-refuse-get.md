---
title: "A stateless MCP endpoint must answer GET with 405"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-review-fixes-brief.md
  - medlib:apps/mcp/src/server.ts
---

# A stateless MCP endpoint must answer GET with 405

**Trap:** with the SDK's stateless Streamable HTTP transport, a `GET` opened an empty event stream
that ended at once, and the SDK client reconnected about once a second: about 86k Worker requests a
day per idle client, a large part of the free plan's 100k ([[workers-free-plan-limits]]).

**Do instead:** answer `GET` and `DELETE` with **405** and `Allow: POST` before the transport sees
them. Clients read 405 as "no stream here" and stop. Against `wrangler dev` the client then made one
`GET` in 6 s and stopped (medlib#29, 60da804).

Related: [[mcp-server]]
