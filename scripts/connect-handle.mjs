#!/usr/bin/env node
/**
 * connect-handle.mjs — wire one or more remote "Handle MCP" servers into .mcp.json
 *
 * Each 10x Handle is its own MCP connection: a remote HTTP MCP host (e.g.
 * https://reviews.mcp.10x.in) authenticated with a Personal Access Token (PATv1).
 * A single handle exposes the FULL 10x MCP surface (~149 tools — pages, slugs,
 * publishing, deployment, data, reviews, analytics, …) scoped to that handle/brand.
 *
 * Users can connect MULTIPLE handles — one per brand/site they manage. Each is
 * stored as a separate server in .mcp.json under a `handle` / `handle-<slug>` name,
 * with its own URL + Bearer <PATv1>. .mcp.json is git-ignored (it holds secrets).
 *
 * Usage:
 *   node scripts/connect-handle.mjs --url <https://your.mcp.host> --token <PATv1...> [--name handle-acme] [--force]
 *   node scripts/connect-handle.mjs --list
 *   node scripts/connect-handle.mjs --remove --name handle-acme
 *
 * Naming: pass --name to label a handle (e.g. --name handle-acme). If omitted, the
 * name is derived from the URL host's first label (reviews.mcp.10x.in → handle-reviews).
 * Names are normalized to the `handle` / `handle-<slug>` convention so the AI Marketer
 * skill can detect every connected handle.
 *
 * After adding, restart Claude Code so the server(s) load, then ask the AI Marketer
 * to "discover my handle tools".
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--url") out.url = argv[++i];
    else if (a === "--token") out.token = argv[++i];
    else if (a === "--name") out.name = argv[++i];
    else if (a === "--remove") out.remove = true;
    else if (a === "--list") out.list = true;
    else if (a === "--force") out.force = true;
  }
  return out;
}

function die(msg) {
  console.error("ERROR: " + msg);
  process.exit(1);
}

// A "handle" server is any MCP server named `handle` or `handle-<slug>`.
// This naming convention is how the AI Marketer skill discovers every connected handle.
function isHandleName(name) {
  return name === "handle" || name.startsWith("handle-");
}

function maskAuth(server) {
  const h = server && server.headers && server.headers.Authorization;
  if (!h) return "(no token)";
  const t = String(h).replace(/^Bearer\s+/i, "");
  return t.length > 8 ? t.slice(0, 4) + "…" + t.slice(-4) : "****";
}

function listHandles(cfg) {
  const names = Object.keys(cfg.mcpServers).filter(isHandleName);
  if (names.length === 0) {
    console.log("No handles connected yet. Add one with:");
    console.log("  node scripts/connect-handle.mjs --url <https://your.mcp.host> --token <PATv1>");
    return;
  }
  console.log(`Connected handles (${names.length}):`);
  for (const n of names) {
    const s = cfg.mcpServers[n];
    console.log(`  • ${n}  →  ${s.url}   token ${maskAuth(s)}`);
  }
}

// Normalize any user-supplied or derived name to the handle convention.
function normalizeHandleName(name) {
  const cleaned = String(name).trim().replace(/[^a-zA-Z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!cleaned) return "handle";
  return isHandleName(cleaned) ? cleaned : `handle-${cleaned}`;
}

function slugFromUrl(u) {
  // First label of the host, e.g. reviews.mcp.10x.in → "reviews"
  const first = (u.hostname || "").toLowerCase().split(".")[0];
  return (first || "").replace(/[^a-z0-9-]/g, "");
}

const args = parseArgs(process.argv.slice(2));
const mcpPath = resolve(process.cwd(), ".mcp.json");
const gitignorePath = resolve(process.cwd(), ".gitignore");

// Load or initialize .mcp.json
let cfg = { mcpServers: {} };
if (existsSync(mcpPath)) {
  try {
    cfg = JSON.parse(readFileSync(mcpPath, "utf8"));
  } catch (e) {
    die(".mcp.json exists but is not valid JSON: " + e.message);
  }
  if (!cfg.mcpServers || typeof cfg.mcpServers !== "object") cfg.mcpServers = {};
}

if (args.list) {
  listHandles(cfg);
  process.exit(0);
}

if (args.remove) {
  const name = normalizeHandleName(args.name || "handle");
  if (!cfg.mcpServers[name]) {
    die(`No handle named "${name}" in .mcp.json. Run with --list to see connected handles.`);
  }
  delete cfg.mcpServers[name];
  writeFileSync(mcpPath, JSON.stringify(cfg, null, 2) + "\n");
  console.log(`Removed handle "${name}" from .mcp.json.`);
  console.log("");
  listHandles(cfg);
  process.exit(0);
}

if (!args.url) die("Missing --url (a Handle MCP URL, e.g. https://reviews.mcp.10x.in)");
if (!args.token) die("Missing --token (the PATv1 personal access token for that handle)");

let url;
try {
  url = new URL(args.url.trim());
} catch (e) {
  die("Invalid --url: " + args.url);
}
if (url.protocol !== "https:" && url.protocol !== "http:") {
  die("Handle MCP URL must be http(s). Got: " + url.protocol);
}

const token = args.token.trim();
if (token.length < 8) die("Token looks too short — paste the full PATv1 value.");

// Name resolution: explicit --name wins; otherwise derive handle-<slug> from the URL.
const name = normalizeHandleName(args.name || (slugFromUrl(url) ? slugFromUrl(url) : "handle"));

// Overwrite guard: never silently clobber a DIFFERENT handle stored under the same name.
const existing = cfg.mcpServers[name];
if (existing && existing.url && existing.url !== url.toString() && !args.force) {
  die(
    `A different handle is already stored under "${name}" (${existing.url}).\n` +
      `  • To add this as a SEPARATE handle, pass a distinct --name (e.g. --name handle-<brand>).\n` +
      `  • To OVERWRITE "${name}" with the new URL/token, re-run with --force.\n` +
      `  Run with --list to see all connected handles.`
  );
}

cfg.mcpServers[name] = {
  type: "http",
  url: url.toString(),
  headers: {
    Authorization: "Bearer " + token,
  },
};

writeFileSync(mcpPath, JSON.stringify(cfg, null, 2) + "\n");

// .mcp.json now holds secrets — make sure it is git-ignored.
let ignore = existsSync(gitignorePath) ? readFileSync(gitignorePath, "utf8") : "";
if (!/^\.mcp\.json\s*$/m.test(ignore)) {
  const block =
    (ignore.endsWith("\n") || ignore === "" ? "" : "\n") +
    "\n# Holds your Handle MCP PATv1 secrets — never commit\n.mcp.json\n";
  writeFileSync(gitignorePath, ignore + block);
}

console.log(`${existing ? "Updated" : "Connected"} handle "${name}".`);
console.log(`  URL:   ${url.toString()}`);
console.log(`  Token: ${maskAuth(cfg.mcpServers[name])} (stored in .mcp.json, which is git-ignored)`);
console.log("");
listHandles(cfg);
console.log("");
console.log("Next:");
console.log("  1. Restart Claude Code so the handle server(s) load.");
console.log('  2. Ask the AI Marketer to "discover my handle tools" — each handle exposes the full 10x MCP surface (~149 tools: pages, slugs, publish, deploy, data, …).');
