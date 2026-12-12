---
title: "0010: Brain changes travel with medlib pull requests"
type: decision
status: verified
updated: 2026-12-12
sources:
  - medlib:AGENTS.md
  - medlib:.claude/skills/create-pr/SKILL.md
---

# 0010: Brain changes travel with medlib pull requests

**Status:** Accepted · 2026-12-12

## Context

The brain is only useful while it matches the code. A page written days after a change is often
never written at all.

## Decision

A medlib change worth remembering comes with a brain change on a branch with the same name, in its
own pull request. The two pull requests link each other (`Brain:` line in medlib, `medlib PR:` line
here). A person merges the brain one when the medlib one is merged. Changes not tied to code
(ingest, lint) also go through a pull request, with `medlib PR: none`. medlib's `create-pr` skill
opens the brain pull request; a change with nothing to record says `Brain: no change` and why.

## Alternatives rejected

- Pushing brain edits straight to `main` — the first setup; asked to replace it so every brain change
  is reviewed next to the code it describes.
- Keeping the brain inside the medlib repo — the person chose a separate repo.

## Consequences

- Two pull requests to review and merge for most changes.
- A brain change can be reviewed against the exact diff it describes.
- If the medlib pull request is closed, its brain pull request must be closed too.

## Related

- [[product-overview]] · [[index]]
