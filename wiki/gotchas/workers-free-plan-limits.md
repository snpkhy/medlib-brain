---
title: "Workers free-plan limits"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
---

# Workers free-plan limits

**Trap:** heavy work in a Worker request.

Free plan: 10 ms CPU per request (waiting on network or DB does not count), 100k requests a day, 50
subrequests per request. Parse, batch and precompute elsewhere (scripts, build time).

Related: [[0001-cloudflare-workers-and-d1]]
