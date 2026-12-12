# medlib-brain

The shared memory of **medlib**, a Telegram bot and study app for Ukrainian medical students
(code: [snpkhy/medlib](https://github.com/snpkhy/medlib)).

It is a set of linked markdown pages that AI agents read before they work on medlib and keep up to
date after. It follows Andrej Karpathy's "LLM wiki" idea: people drop sources into `raw/`, agents
turn them into the `wiki/`, and every change is a git commit you can review.

- Start at [`wiki/index.md`](wiki/index.md).
- Rules for agents: [`AGENTS.md`](AGENTS.md) (Claude Code loads it through `CLAUDE.md`).
- Open it in [Obsidian](https://obsidian.md) ("Open folder as vault") to get the graph and
  backlinks. `[[links]]` work there and on GitHub they show as plain text.

## Using it from medlib

Clone both repos side by side:

```
projects/
├── medlib/
└── medlib-brain/
```

medlib's `AGENTS.md` tells agents to read `../medlib-brain/wiki/index.md` before a task. A medlib
change worth remembering comes with a pull request here on **the same branch name**, and the two pull
requests link each other. Merge the brain one when the medlib one is merged. In Claude Code, add the folder once per session with
`/add-dir ../medlib-brain`, or start with `claude --add-dir ../medlib-brain`.

## Workflows

| Ask the agent            | Skill           | What happens                                                  |
| ------------------------ | --------------- | ------------------------------------------------------------- |
| "ingest raw/…"           | `brain-ingest`  | reads a new source, updates or adds pages, index and log      |
| "what does the brain say about …" | `brain-query` | answers from the pages with links; saves good answers |
| "capture what we learned" | `brain-capture` | after a task: decisions, gotchas, terms go into pages        |
| "lint the brain"         | `brain-lint`    | finds stale, contradicting, orphan and unsourced pages        |

`node scripts/lint.mjs` checks the mechanical parts (frontmatter, links, index). CI runs it on
every push and pull request. Every change goes through a pull request.

## Adding a source

Drop a file into `raw/` (`sources/`, `feedback/` or `meetings/`), named
`YYYY-MM-DD-short-name.md`, and ask an agent to ingest it. Remove names, emails and secrets first:
the repo is private, but the brain may be read by many agents.
