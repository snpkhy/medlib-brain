# medlib-brain — rules for AI agents

This repo is the shared memory of the **medlib** product (code: `snpkhy/medlib`). Agents read it
before they work on medlib and write to it after they learn something worth keeping. People read
it too, in any editor or in Obsidian.

The code repo says **how** things are done (README, SPEC, skills). This repo says **what** the
product is, **why** it is that way, and **what bit us**. Do not copy setup steps or code here: link
to them.

## Layout

| Path                     | What                                                              | Who writes        |
| ------------------------ | ----------------------------------------------------------------- | ----------------- |
| `raw/`                   | sources as they came: notes, feedback, specs, chats, screenshots  | people; agents only add |
| `wiki/index.md`          | map of every page with a one-line summary                         | agents            |
| `wiki/log.md`            | append-only log of every change to the wiki                       | agents            |
| `wiki/open-questions.md` | things nobody has answered yet                                    | agents and people |
| `wiki/product/`          | what medlib is, for whom, what is built, roadmap                  | agents            |
| `wiki/domain/`           | glossary and the study content model                              | agents            |
| `wiki/architecture/`     | how the apps fit together and how data flows                      | agents            |
| `wiki/decisions/`        | ADRs: one decision per file, numbered, never rewritten            | agents            |
| `wiki/gotchas/`          | traps that cost someone time, and how to avoid them               | agents            |
| `wiki/runbooks/`         | short "when X happens, do Y" pages that point into the code repo  | agents            |
| `templates/`             | page and decision templates                                       | people            |
| `.claude/skills/`        | the ingest, query, capture and lint workflows                     | people            |

## Every page

- One topic per page. File names are lower-case kebab-case and **unique across `wiki/`**, so a
  link is just the name: `[[content-model]]`.
- Starts with frontmatter (copy `templates/page.md`):

  ```yaml
  ---
  title: Content model
  type: domain            # product | domain | architecture | decision | gotcha | runbook
  status: verified        # draft | verified | stale
  updated: 2026-12-12
  sources:                # where the facts come from: code paths, raw/ files, PRs
    - medlib:packages/shared/src/content.ts
  ---
  ```

- `sources` uses `medlib:<path>` for the code repo, `raw/<path>` for sources here, and
  `medlib#<n>` for a pull request.
- `status: draft` means not checked against a source yet. `stale` means someone saw it is out of
  date and has not fixed it.
- Write short, plain English. Ukrainian terms stay in Ukrainian with the English next to them.
- Link generously: every page links to at least one other page and is listed in `wiki/index.md`.

## How to work

1. **Before a task on medlib:** read `wiki/index.md`, then the pages that touch your task. Check
   `wiki/gotchas/` for the area you are changing.
2. **After a task:** if you learned something a future agent would need (a decision and its
   reason, a trap, a new term, a changed flow), update or add the page, add it to `index.md`, and
   append one line to `log.md`. Use the `brain-capture` skill.
3. **New material in `raw/`:** use `brain-ingest`.
4. **A question about the product:** use `brain-query`. If the answer took real work, save it as a
   page.
5. **Now and then, or when asked:** use `brain-lint`, then `node scripts/lint.mjs`.

## Hard rules

- **Never invent.** Every claim needs a source in the frontmatter. If you are not sure, write it
  in `open-questions.md` instead of the page. This matters double for medical content.
- **Never edit `raw/`** except to add new files. It is the evidence.
- **Never rewrite a decision.** If it changed, add a new ADR that supersedes it and set the old
  one's `status` line in the body to `Superseded by [[NNNN-…]]`.
- **The code wins.** If a page disagrees with the medlib code, the page is wrong: fix it or mark
  it `stale` and log it.
- **No secrets.** No tokens, passwords, database IDs, emails of people or private channel IDs.
  Name the variable (`BOT_TOKEN`), never its value.
- `log.md` is append-only: `- YYYY-MM-DD · <agent or person> · <what changed> · <link to the page>`.

## Git

- Small, separate commits: `wiki: add gotcha about …`, `ingest: feedback from …`, `lint: fix links`.
- Run `node scripts/lint.mjs` before every commit; CI runs it too.
- Every change reaches `main` through a pull request. A person merges it.
- **A change that comes with a medlib change** goes on a branch with **the same name** as the medlib
  branch. Its pull request starts with `medlib PR: <url>`, and the medlib pull request links back on
  its `Brain:` line. Merge it when the medlib one is merged; close it if that one is closed. If the
  branch already has a pull request, push to it.
- **A change of its own** (ingest, lint, answers saved by a query) uses a `docs/…` branch and says
  `medlib PR: none` in its pull request.
- See [[0010-brain-changes-travel-with-medlib-prs]] in the wiki.
