---
name: brain-capture
description: After finishing a task on medlib, save what a future agent would need into the medlib brain: decisions and their reasons, traps that cost time, new terms, changed flows or status. Use at the end of a task, after a pull request, or when asked to capture, remember or document what was learned.
---

# Capture what a task taught us

Ask of the finished task:

| Question | Goes to |
| -------- | ------- |
| Did we choose between options? Why this one? | new ADR in `wiki/decisions/` |
| Did something cost time or surprise us? | `wiki/gotchas/` |
| Is there a new term, entity or field? | `wiki/domain/glossary.md`, `content-model.md` |
| Did a flow or the system's shape change? | `wiki/architecture/` |
| Did something ship, or get blocked on a person? | `wiki/product/product-status.md` |
| Is something still unknown? | `wiki/open-questions.md` |

Then:

1. Write only facts the task proved. Sources: code paths (`medlib:<path>`) and the PR (`medlib#<n>`).
2. Skip what the medlib code, README or skills already say; link to them instead.
3. Update `index.md` for new pages and append to `log.md`.
4. Run `node scripts/lint.mjs`, commit `wiki: <what>`, push.

Nothing worth keeping is a fine answer: say so and stop.
