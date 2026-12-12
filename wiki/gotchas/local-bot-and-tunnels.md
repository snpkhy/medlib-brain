---
title: "Running the bot locally: placeholders and tunnels"
type: gotcha
status: verified
updated: 2026-12-12
sources:
  - medlib:README.md
---

# Running the bot locally: placeholders and tunnels

**Traps:**
- Without a numeric `CHANNEL_ID` in `apps/bot/.dev.vars`, the `-100XXXXXXXXXX` placeholder applies
  and the webhook answers 500.
- Vite refuses an unknown host: start the app tunnel with `--http-host-header localhost:5173`.
- A quick tunnel gets a new address on every start: update `MINIAPP_URL`, restart `pnpm dev`, and
  register the webhook again.
- Leave `VITE_CONTENT_API` unset for phone tests: a phone cannot reach your `localhost`.
- Anyone with the tunnel address reaches your dev server: stop tunnels when done.

Steps: medlib README, "Local development".

Related: [[system-overview]]
