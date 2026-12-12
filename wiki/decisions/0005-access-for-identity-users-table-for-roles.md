---
title: "0005: Cloudflare Access proves identity; our users table grants roles"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
  - medlib:apps/api/migrations/0002_users.sql
---

# 0005: Cloudflare Access proves identity; our users table grants roles

**Status:** Accepted · 2026-12-05

## Context

Editors need to sign in to the admin, and different people need different rights.

## Decision

Cloudflare Access with Google as the only login method sits in front of `/admin` and `/v1/admin`,
with an Allow policy for any Google account. The API then decides rights from its own `users`
table (`admin`, `editor`, `viewer`) and the owner email.

## Alternatives rejected

Not recorded. A likely reason (inferred, not confirmed): with rights in Access policies, admins
could not manage users from the admin. See [[open-questions]].

## Consequences

- No passwords in the app; free Zero Trust plan and a free Google OAuth client.
- Admins manage users in the admin itself; the owner cannot be locked out.
- Programs need a separate path: [[0009-service-tokens-act-as-an-email]].

## Related

- [[admin-access-and-roles]]
