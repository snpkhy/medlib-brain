---
title: Open questions
type: product
status: verified
updated: 2026-12-13
sources:
  - raw/sources/2026-12-12-mcp-server-brief.md
  - raw/sources/2026-12-12-mcp-hosted-at-api-brief.md
  - raw/sources/2026-12-12-mcp-review-fixes-brief.md
---

# Open questions

Things nobody has answered yet. When one is answered, move the answer into the right page, delete
the line here, and log it.

## Product

- Why Cloudflare Workers + D1 over other hosting? Which options were compared? ([[0001-cloudflare-workers-and-d1]])
- Why one build for Mini App and website rather than two apps? ([[0004-one-build-mini-app-and-website]])
- Why Access policies were not used for rights, and why lessons avoid HTML — the reasons in
  [[0005-access-for-identity-users-table-for-roles]] and [[0006-lessons-as-markdown-subset]] are
  inferred, not confirmed.
- Were server-side merge or version checks considered for progress? ([[0007-progress-last-write-wins-with-client-merge]])
- When will sign-in and sync come to the website, and with what (Telegram login, Google)?
- Which clinical subjects will STEP 2 draw from?
- What is the order for bot phases 2–6 now that the study app exists?

## MCP server

- Not yet tested against a deployed API, a real service token, or Claude Desktop.
- Is Access Managed OAuth on the Zero Trust free plan? The docs do not say.
  ([[0012-access-managed-oauth-for-mcp]])
- Once Managed OAuth is on, does the admin's browser sign-in still work? (The docs say only
  non-browser clients get the 401.) Not checked on dev.
- Real sign-in from a claude.ai connector, and the exact claude.ai callback URL. Not checked.
- Stdio server only: can a cache between it and the API make the "already exists" check stale?
  ([[catalog-cache-is-60-seconds]]; the hosted route reads D1 and is not affected)
- Should there be a draft/review state, so content from Claude does not go live at once?
- Overwrite race: "already exists" is checked, then written, in two steps. Planned fix: a create-only
  write in the admin API (for example `If-None-Match: *` on `PUT`), in a separate pull request.
- Should `/mcp` check the `Origin` header? Left out for now: the content-type check already blocks
  simple browser requests, and Access sits in front.
- Should lessons and deleting subjects, topics and exams be exposed?
- Bot catalog: list materials oldest first (built so) or newest first? Waits for the owner.
- The bot will read and change the shared course through the content API: service binding or
  HTTPS with a shared secret? Until then the course lives in the bot's D1
  (`apps/bot/src/services/user-course.ts`).
- Why did the seed step leave the catalog empty in an isolated smoke test?
  ([[runbook-isolated-api-smoke-test]])

## Code health

- The bot test "POST /webhook … ignorable update" failed once in a full run and passed in three
  reruns (seen during medlib#29). Looks flaky; not investigated.

## Related

- [[product-status]]
