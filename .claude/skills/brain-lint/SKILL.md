---
name: brain-lint
description: Health-check the medlib brain wiki - stale facts, contradictions with the medlib code, unsourced claims, orphan pages, open questions that are now answered. Use when asked to lint, audit, clean up or refresh the brain, or on a schedule.
---

# Lint the brain

1. Run `node scripts/lint.mjs` and fix every mechanical problem it reports.
2. For each page (start with `status: draft` and the oldest `updated:`):
   - Check its claims against its `sources`, especially `medlib:` paths. Code changed → fix the
     page or set `status: stale`.
   - A claim with no source → find one or move it to `open-questions.md`.
   - Two pages saying different things → fix the wrong one.
3. Check `open-questions.md`: anything now answered by the code or a page? Move the answer.
4. Look for missing pages: a term used on three or more pages without its own entry.
5. Log every change. On a `docs/lint-<date>` branch, commit `lint: <summary>`, push, and open a
   pull request with `medlib PR: none` at the top. Report its URL, what changed and what needs a
   person.

Never rewrite an accepted ADR; supersede it with a new one.
