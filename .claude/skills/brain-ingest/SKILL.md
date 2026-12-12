---
name: brain-ingest
description: Turn a new source in raw/ (notes, feedback, a spec, a chat, a brief from another agent) into wiki pages of the medlib brain. Use when asked to ingest, import, process or file a source, or when a new file appears in raw/.
---

# Ingest a source

1. Read `AGENTS.md` and `wiki/index.md`.
2. Read the source in full. If it holds secrets, emails of people or private ids, stop and tell the
   person; do not commit it.
3. List the facts it contains. For each, decide: new page, update to an existing page, or a
   question for `wiki/open-questions.md`. Facts that contradict a page: check the medlib code; the
   code wins. If the code cannot settle it, record both in `open-questions.md`.
4. Write the changes:
   - New pages from `templates/page.md` or `templates/decision.md` (next free ADR number).
   - Add the source path to `sources:` of every page you touch and set `updated:` to today.
   - Link new pages from at least one existing page and add them to `wiki/index.md`.
5. Append one line per page touched to `wiki/log.md`.
6. Run `node scripts/lint.mjs` and fix what it reports.
7. On a `docs/ingest-<source>` branch, commit `ingest: <source name>`, push, and open a pull request
   with `medlib PR: none` at the top. Report its URL, which pages changed and which questions stayed
   open.

A single source often touches 5–15 pages. Prefer updating a page to adding a near-duplicate.
