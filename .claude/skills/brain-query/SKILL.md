---
name: brain-query
description: Answer a question about the medlib product (how something works, why it was built that way, what is planned) from the medlib brain wiki, with links to the pages used. Use when asked what the brain or the docs say about something, or before planning work on medlib.
---

# Answer from the brain

1. Read `wiki/index.md` and pick the pages that may hold the answer. Follow their `[[links]]`.
2. Answer with the page names you used. Say plainly what the brain does **not** know.
3. If a page looks out of date against the medlib code, say so and offer to fix it (or mark it
   `status: stale` and log it).
4. If the answer took real work (several pages, or reading code), save it: add or extend a page,
   update `index.md` and `log.md`, run `node scripts/lint.mjs`, and
   open a pull request as in `brain-ingest` step 7.
5. If nothing answers it, add the question to `wiki/open-questions.md`.
