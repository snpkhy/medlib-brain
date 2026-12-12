---
title: "Generated data is never edited by hand"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:AGENTS.md
  - medlib:README.md
---

# Generated data is never edited by hand

**Trap:** fixing a question or a model name directly in `apps/miniapp/public/data` or
`public/models`.

**Do instead:** change the script in `apps/miniapp/scripts` (or `catalog.mjs` for subjects and exams)
and run it again. For live content, edit in the admin or through the [[mcp-server]]; the files are
only the seed and the fallback.

Related: [[content-model]]
