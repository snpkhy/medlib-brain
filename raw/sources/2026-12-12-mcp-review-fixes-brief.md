# Brief: MCP review fixes on medlib#29 — from the Claude session that built it

Received 2026-12-12 from the Claude Code session "MCP server for admin panel tests", about medlib#29
commits 60da804 and 50728ce. Kept as given; do not edit. Its reply on the pull request:
https://github.com/snpkhy/medlib/pull/29#issuecomment-7651702720

medlib PR #29 changed after review: two new commits (60da804, 50728ce) on feat/admin-mcp-server, CI green. Brain PR #2's MCP pages may need updating.

What changed in apps/mcp:
1. /mcp answers GET and DELETE with 405 (Allow: POST). Before, the stateless transport opened an empty event stream on GET, and the SDK client reconnected about once a second (about 86k Worker requests a day per idle client).
2. replace: true now merges. An English text (question en, title.en, name.en), topic num or position that the call leaves out keeps its stored value; null removes it. If a kept en has a different number of options than the new question, the save is refused.
3. Tool input schemas are strict (z.strictObject): unknown arguments are an error, not silently dropped.
4. get_topic returns compact JSON in pages: 20 questions by default (from, limit ≤ 50, total, next). The lesson comes only with the first page.
5. The local stdio server says "could not reach the API at <url> (<error code>)" instead of "fetch failed".

Not changed, left open: the check-then-write overwrite race (a fix needs a create-only PUT in the admin API), Origin validation, and whether Managed OAuth is on the free plan.

From the pull request reply (same session):
- Against wrangler dev, after the 405 fix the SDK client made one GET in 6 s, then stopped.
- The largest topic in the data (30 questions, 43.6k compact) now comes in two pages.
- Overwrite race: check-then-write is not atomic; it needs two saves of the same new number at the same moment. A real fix is a create-only write in the admin API (for example If-None-Match: * on PUT), planned separately.
- Origin: left as is; the content-type check already blocks simple browser requests, and Access sits in front.
- Tests: mcp 32, api 115 pass. The bot test "POST /webhook … ignorable update" failed once in a full run and passed in three reruns; it looks flaky and unrelated.
