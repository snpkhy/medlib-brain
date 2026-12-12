---
title: "Runbook: smoke-test the API without touching your local data"
type: runbook
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
---

# Runbook: smoke-test the API without touching your local data

When an agent needs a running API (for example to try the [[mcp-server]]), it should not use the
developer's own local D1 or `.dev.vars`.

1. Start the API with `wrangler dev --persist-to <scratch dir>` and pass settings with `--var ...`
   instead of editing `.dev.vars`.
2. Apply migrations to that scratch state.
3. Create the test subject and topic yourself. In one run the seed step left the catalog empty (not
   investigated, see [[open-questions]]).
4. Delete the scratch dir when done.

Related: [[content-api]] · [[api-tests-share-d1-rows]]
