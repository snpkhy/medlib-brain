---
title: "0008: The MCP server is a local, thin layer over the admin API"
type: decision
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
  - medlib#29
---

# 0008: The MCP server is a local, thin layer over the admin API

**Status:** Accepted · 2026-12-12 · The "local stdio only" part is superseded by
[[0011-host-mcp-in-the-api-worker]]

## Context

Claude should be able to add and fix study content without a person clicking through the admin.

## Decision

A local stdio MCP server whose tools call the existing `/v1/admin` routes. Input is checked with the
shared validators first; saves never overwrite without `replace: true`; the instructions forbid
inventing medical content.

## Alternatives rejected

- Writing to D1 directly — would skip validation, roles and logs.
- A remote MCP server on a Worker — would need OAuth for claude.ai connectors. Rejected for now.

## Consequences

- Every change is logged under the account the server acts as.
- Lessons, users and deleting subjects, topics or exams are not exposed.
- No draft state: saved content is live at once.

## Related

- [[mcp-server]] · [[0009-service-tokens-act-as-an-email]]
