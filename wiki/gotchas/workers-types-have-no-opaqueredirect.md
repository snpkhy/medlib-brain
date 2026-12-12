---
title: "Workers types have no \"opaqueredirect\" response type"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
---

# Workers types have no "opaqueredirect" response type

**Trap:** code that also builds for Workers checks `response.type === "opaqueredirect"` after a
`fetch` with `redirect: "manual"`. The Workers types have no such value, so it does not compile.

**Do instead:** detect a redirect by status: 3xx, or 0. The MCP stdio client does this.

Related: [[mcp-server]]
