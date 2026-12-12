---
title: "API tests in one file share D1 rows"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
---

# API tests in one file share D1 rows

**Trap:** two tests in the same file create the same email or id and fail depending on order.

**Do instead:** use unique emails and ids in every test.

Related: [[content-api]]
