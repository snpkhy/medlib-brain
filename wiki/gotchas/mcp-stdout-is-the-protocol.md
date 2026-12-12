---
title: "An MCP stdio server must not print to stdout"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
---

# An MCP stdio server must not print to stdout

**Trap:** a `console.log` or pnpm's own banner in the MCP server's stdout corrupts the protocol and
the client drops the connection.

**Do instead:** log only to stderr, and start it with `pnpm --silent`.

Related: [[mcp-server]]
