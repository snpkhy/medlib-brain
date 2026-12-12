# Brief: MCP tools hosted at /mcp in the API Worker — from the Claude session that built it

Received 2026-12-12 from the Claude Code session "MCP server for admin panel tests", about medlib#29
commit 6d3380b. Kept as given; do not edit.

PR #29 changed: the MCP tools are now also hosted at <api host>/mcp in the API Worker (commit 6d3380b). Please update the mcp-server page, ADRs and open questions. Facts:

- WHAT: The API Worker serves the same 8 tools over Streamable HTTP at /mcp. It runs stateless with JSON answers: a new McpServer per request, no sessions, nothing stored between requests. apps/mcp/src/server.ts now exports handleMcpRequest, and apps/api depends on the workspace package @medlib/mcp. The local stdio server still exists unchanged. The PR title is now "Let Claude edit study content through MCP, locally and at /mcp".
- AUTH (hosted): /mcp signs in exactly like /v1/admin: the Cf-Access-Jwt-Assertion check, then a role in the users table. Each editor acts as themselves. The shared helper is signIn() in apps/api/src/handler.ts. Responses: 401 without a valid token, 403 without a role, 503 if Access is not configured (except localhost with DEV_EDITOR_EMAIL). No new env vars or secrets.
- DECISION: Use Cloudflare Access Managed OAuth. Access becomes the OAuth server for MCP clients, which get a 401 + WWW-Authenticate pointing to /.well-known/oauth-authorization-server, and Access still forwards Cf-Access-Jwt-Assertion to the Worker (Cloudflare Managed OAuth docs page, dated 2026-11-03). Rejected: workers-oauth-provider with Access for SaaS, because it needs its own KV, 6 secrets and sign-in code.
- DECISION: Tools run in-process. Reads use the content.getCatalog/getTopic queries, and writes call handleAdmin with a synthetic request, so they are validated, role-checked and logged as admin edits. If handleAdmin throws, the details go to the log and the client gets only a request id.
- The service-token path (ACCESS_SERVICE_TOKENS) stays, but it is now only needed for the local stdio server against a deployed API.
- Person-only setup steps (hosted):
  1. Add path <host>/mcp to the SAME admin Access application. The Worker checks one ACCESS_AUD, so a separate app would be rejected.
  2. Enable Managed OAuth there, and if dynamic client registration is restricted, add the client's redirect URI.
  3. Deploy, then add the connector (claude mcp add --transport http medlib https://<host>/mcp, or a claude.ai custom connector).
- GOTCHAS:
  - The SDK runs fine in workerd (tested). Vitest prints harmless "sourcemap points to missing source files" warnings for the SDK.
  - Workers types have no "opaqueredirect" Response.type, so the stdio client detects redirects by status 3xx/0 only.
  - The Worker bundle grows to ~257 KiB gzip (1494 KiB raw), well under the 3 MiB free limit.
- OPEN:
  - It is unknown whether Managed OAuth is on the Zero Trust free plan (the docs don't say).
  - Not yet verified on dev: the admin browser flow after Managed OAuth is enabled (the docs say only non-browser clients get the 401), real sign-in from a claude.ai connector, and the exact claude.ai callback URL.
  - Resolved for the hosted route: the 60-second catalog cache concern doesn't apply, because the existence check reads D1 directly. It still applies to the stdio server.
