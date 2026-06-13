---
description: Connect one or more Handle MCPs (e.g. https://reviews.mcp.10x.in) with a PATv1 each, so the AI Marketer can use your live tools end-to-end
argument-hint: [optional: Handle MCP URL]
---

Load the `ai-marketer` skill and run STEP 0 — Connect the Handle MCP. $ARGUMENTS

Each **handle** is its own MCP connection: a remote URL + a **PATv1** token, exposing the full 10x MCP surface
(~149 tools — pages, slugs, publish, deploy, data, reviews, analytics, …) scoped to that one handle/brand. A user
can connect **multiple handles** (one per brand/site they manage); each is stored as a separate server in
`.mcp.json` under a `handle` / `handle-<slug>` name with its own token.

### Add a handle

1. If a URL was provided above, use it; otherwise ask the user for the Handle MCP URL (e.g. `https://reviews.mcp.10x.in`).
2. Ask for the **PATv1** token for that handle. Treat it as a secret — never echo it back in full.
3. (Optional) Ask for a short **label** if they're connecting more than one handle (e.g. `acme`, `reviews`). If they don't give one, a name is derived from the URL host.
4. Wire it in deterministically:
   ```bash
   node scripts/connect-handle.mjs --url "<URL>" --token "<PATv1>" --name "handle-<label>"
   ```
   - Omit `--name` to auto-name from the URL host (`reviews.mcp.10x.in` → `handle-reviews`).
   - Names are normalized to the `handle` / `handle-<slug>` convention so the skill can detect every handle.
   - The script **refuses to overwrite** a different handle stored under the same name — pass a distinct `--name`, or `--force` to replace.
   - (Falls back to editing `.mcp.json` directly if Node is unavailable. `.mcp.json` is git-ignored because it holds the secrets.)
5. Tell the user to **restart Claude Code** so the handle server(s) load, then to say *"discover my handle tools"* to enumerate what each handle can do.

### Manage handles

- **List connected handles:** `node scripts/connect-handle.mjs --list`
- **Remove a handle:** `node scripts/connect-handle.mjs --remove --name "handle-<label>"`

### Routing across multiple handles

When the user has more than one handle connected and asks for a live action (publish, deploy, send, pull data),
**confirm which handle/brand the action targets** before acting — each handle has its own pages, slugs, and data.
Never run a live action against the wrong handle.
