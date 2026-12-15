---
title: Index
type: product
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
---

# medlib brain — index

Read this first. One line per page. Agents keep it complete (`node scripts/lint.mjs` checks).

## Product

- [[product-overview]] — what medlib is, for whom, its parts and principles
- [[product-status]] — what is built, what is not, what is waiting on a person
- [[open-questions]] — unanswered questions; add here instead of guessing

## Domain

- [[glossary]] — КРОК/STEP, subject, topic, lesson, course, roles, initData and more, uk ↔ en
- [[content-model]] — the shape of subjects, topics, questions, lessons and mock exams

## Architecture

- [[system-overview]] — the apps, where they run, which data each owns
- [[content-api]] — the content Worker: route groups, logs, pictures, limits
- [[admin-access-and-roles]] — Cloudflare Access + users table, service tokens, local sign-in
- [[progress-sync]] — how Telegram users' progress is saved, merged and reset
- [[mcp-server]] — Claude's tools for editing content: hosted at `/mcp` and local stdio
- [[bot-access-and-delivery]] — who may use the bot, the membership cache, copy delivery, deleted posts

## Decisions

- [[0001-cloudflare-workers-and-d1]] — everything on Cloudflare's free plan
- [[0002-files-stay-in-telegram]] — the bot stores metadata, not files
- [[0003-bot-is-webhook-only]] — app endpoints live in the content API, not the bot
- [[0004-one-build-mini-app-and-website]] — one static build for Telegram and the web
- [[0005-access-for-identity-users-table-for-roles]] — Google via Access for who, our table for what
- [[0006-lessons-as-markdown-subset]] — lessons render as React, never HTML
- [[0007-progress-last-write-wins-with-client-merge]] — simple server, merge in the app
- [[0008-mcp-thin-layer-over-admin-api]] — MCP goes through the API, never the database
- [[0009-service-tokens-act-as-an-email]] — programs sign in as a listed email with a role
- [[0010-brain-changes-travel-with-medlib-prs]] — a medlib change and its brain change are linked pull requests
- [[0011-host-mcp-in-the-api-worker]] — the same MCP tools at `/mcp` in the API Worker
- [[0012-access-managed-oauth-for-mcp]] — Access is the OAuth server for MCP clients

## Gotchas

- [[telegram-cannot-read-channel-history]] — old posts by forwarding, deletions on failed copy
- [[grammy-catch-never-runs-on-webhook]] — use `errorBoundary`, not `bot.catch`, in the Worker
- [[telegram-callback-data-64-bytes]] — keep callback data tiny
- [[workers-free-plan-limits]] — 10 ms CPU, 100k requests, 50 subrequests
- [[windows-crlf-breaks-biome]] — format only changed files on Windows
- [[mcp-stdout-is-the-protocol]] — log to stderr, run with `pnpm --silent`
- [[api-tests-share-d1-rows]] — unique ids per test
- [[catalog-cache-is-60-seconds]] — public reads are cached
- [[workers-types-have-no-opaqueredirect]] — detect redirects by status in Worker code
- [[stateless-mcp-must-refuse-get]] — 405 on GET, or idle MCP clients reconnect every second
- [[generated-data-is-not-edited-by-hand]] — change the script, not the JSON
- [[local-bot-and-tunnels]] — placeholders, Vite host header, changing tunnel URLs

## Runbooks

- [[runbook-connect-claude-to-hosted-mcp]] — person-only steps for `/mcp` with Managed OAuth
- [[runbook-connect-mcp-to-deployed-api]] — person-only steps for a service token (stdio only)
- [[runbook-isolated-api-smoke-test]] — run the API on scratch data
