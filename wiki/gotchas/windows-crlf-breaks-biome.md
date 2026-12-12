---
title: "On Windows, CRLF checkouts make Biome fail"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
---

# On Windows, CRLF checkouts make Biome fail

**Trap:** `core.autocrlf=true` in a Windows clone gives CRLF files; Biome wants LF, so `pnpm lint`
fails locally on files nobody touched (CI on Linux passes). `pnpm format` then rewrites about 160
unrelated files.

**Do instead:** format only the files you changed. For a list of changed files use
`git ls-files -m`; in that clone `git diff --name-only` printed status prefixes (`M\tpath`).

Related: [[mcp-server]]
