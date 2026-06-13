# Universal Integrations — 10x Reference

## Overview

10X Vibe Marketer's data and tool backend is the user's **Handle MCP** — a remote HTTP MCP server (e.g. `https://reviews.mcp.10x.in`) authenticated with a PATv1 Bearer token and configured in `.mcp.json`. The orchestrator reads `.mcp.json` at runtime, discovers every tool the Handle MCP (and any other configured MCP server) exposes, and routes agents to use them when relevant.

**The Handle MCP is the PRIMARY integration.** It is the backend for data and actions — campaigns, brand context, personas, tactics, tracking, learnings, plus publishing, deployment, analytics, CRM, pages/slugs, and whatever else the user's handle exposes (~149 tools per handle). One handle per brand; the user may connect several. **Never assume a specific tool exists.** Discover the tools at runtime and classify each by capability (publish / deploy / read / notify / design / analytics / etc.).

**Handles are plural — one per brand/site.** A user can connect **multiple Handle MCPs**, each its own server in `.mcp.json` (URL + PATv1), named `handle` or `handle-<slug>` (e.g. `handle-acme`, `handle-reviews`). **Each handle exposes the full 10x MCP surface — ~149 tools** (pages, slugs, publish, deploy, data, reviews, analytics, …) scoped to that one brand. Discover and classify tools **per handle** (`mcp__<handle-name>__*`), and **route every live action to the correct handle** — never publish, deploy, send, or read against the wrong brand, and never blend one handle's data into another's deliverable. When more than one handle is connected and the target is ambiguous, confirm which brand before acting; default to the brand named in `user-preferences.json` / the active engagement.

**MCP is not limited to one server.** Beyond handles, the user can add other MCP servers — analytics, CMS, social, design, custom APIs — and agents discover and use them the same way.

The ONLY offline fallback is **simple local files** under `output/` (markdown deliverables, tracking) and `knowledge/*.jsonl`. There is no local database, no Docker, no server.

---

## How Universal MCP Routing Works

```
┌─────────────────────────────────────────────────────────────┐
│  UNIVERSAL MCP DISCOVERY:                                    │
│                                                             │
│  1. Orchestrator reads .mcp.json at task start              │
│  2. Lists ALL configured MCP servers and their tools        │
│     (handle / handle-<slug> servers are the backends)       │
│  3. CLASSIFIES each tool by capability:                     │
│     publish / deploy / read / write / notify / analytics /  │
│     design / search / custom                                │
│  4. Injects available tools into agent context              │
│  5. Agent uses the right tool for its task                  │
│                                                             │
│  RULE: Never hardcode which tools exist.                    │
│  RULE: Always discover dynamically from .mcp.json.          │
│  RULE: Classify by capability, not by tool name.            │
│  RULE: If a tool fails or is absent, fall back to files.    │
│  RULE: output/ + knowledge/*.jsonl are the no-MCP fallback. │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Discovery Protocol

When a task begins, the orchestrator:

1. **Reads `.mcp.json`** to get all configured MCP servers (primarily the `handle` / `handle-<slug>` handles — there may be several).
2. **Lists each server's tools** at runtime — never from a hardcoded list.
3. **Classifies capabilities** — read (fetch data), write (persist data), publish (push content live), deploy (ship a site/asset), notify (alert/message), analytics (metrics), design (visuals), search/research, custom.
4. **Injects context** into agent prompts listing the available tools and what each is for.
5. **Monitors usage** — records which tools agents used in `output/tracking/` (or via the Handle MCP if it exposes a tracking tool).

### Agent Prompt Template (Universal)

```
CONTEXT: You are a WORKER agent for the 10X Vibe Marketer agency (Developed by 10x.in).

AVAILABLE TOOLS (auto-discovered from .mcp.json):
{for each MCP server in .mcp.json}
- [{server_name}] — {what this server provides}
  Tools (classified): {tool_name → capability, e.g. "publish_post → publish", "get_metrics → analytics"}
{end for}

LOCAL TOOLS ALWAYS AVAILABLE:
- File system (Read, Write, Edit, Glob, Grep)
- Web search and fetch (WebSearch, WebFetch) — always available, no setup
- Bash commands for CLI tools

TOOL USAGE RULES:
1. Discover and classify tools BEFORE starting work — do not assume a tool exists.
2. Use a Handle MCP tool when it makes the output live, specific, or actionable
   (publishing, deploying, reading real data, recording results).
3. If a needed capability is not exposed, fall back to writing files under output/.
4. If a tool call fails, log it and proceed with web research or local files.
5. Always cite data sources in deliverables.
6. Prefer specific reads over broad ones for efficiency.

TASK:
[Specific task description]
```

---

## Capability Classes (how to think about discovered tools)

The orchestrator routes by **capability class**, not by a fixed catalog of vendors. Whatever the Handle MCP (or an added MCP) exposes, slot it into one of these:

| Capability | What it does | Typical consumers |
|------------|--------------|-------------------|
| **Read / data** | Fetch campaigns, brand context, personas, tactics, customer/analytics data | Research Analyst, Strategy Planner, Funnel CRO, all agents (pre-task) |
| **Write / persist** | Save campaigns, log activity, record learnings, update tracking | All agents (post-task) |
| **Publish** | Push content live — blog/CMS posts, social posts, landing pages | Content Strategist, Copywriter, Social Media Manager |
| **Deploy** | Ship a site, page, or asset to a live environment | Funnel CRO, Brand Creative Director, Content Strategist |
| **Analytics** | Traffic, conversions, campaign performance, behavior | Research Analyst, SEO Specialist, Paid Ads Specialist |
| **Notify** | Send email/message/alert to people or channels | Email Marketer, Outreach PR, Community Manager |
| **Design / visual** | Generate or manage visuals and brand assets | Brand Creative Director, Social Media Manager, visualizer |
| **Search / research** | Scrape, search, or retrieve external intelligence | Research Analyst, SEO Specialist, platform research agents |
| **Custom** | Anything else the user's Handle or added MCP exposes | Routed by best-fit capability |

> A single Handle MCP commonly spans several of these classes at once. Always inspect the actual tool list and map each tool to its class.

---

## Adding More MCP Servers

The Handle MCP is the primary backend, but users can add any other MCP server (analytics, CMS, social, design, custom APIs). Add it and the orchestrator auto-discovers it:

1. **Edit `.mcp.json`** in the project root to add the server (HTTP or stdio), then restart Claude Code to load it.
2. **Or use the Claude Code CLI:** `claude mcp add ...`.
3. **The orchestrator auto-discovers it** on the next task — its tools are classified and routed exactly like the Handle MCP's tools.

No vendor is pre-configured by default. The user owns what gets connected.

---

## File-Based Fallback (the only no-MCP path)

When **no** MCP backend is available (no Handle MCP connected, or a tool is missing/failing), agents read and write **simple local files**:

- `output/` — all deliverables (content, reports, strategies, visuals, briefs)
- `output/tracking/` — activity log, performance notes, learnings, weekly summaries
- `knowledge/*.jsonl` — reusable strategies, learnings, prompts, templates, error patterns

This is the sole offline mode. It always works, with zero setup. See `references/database.md` for exactly how agents read/write data through discovered Handle tools and how they fall back to files.

---

## Orchestrator Routing Rules (by capability)

The orchestrator passes only the RELEVANT discovered tools to each agent, keeping context focused:

| Agent | Gets which discovered tools |
|-------|------------------------------|
| SEO Specialist | analytics, search/research, publish (CMS) |
| Copywriter | publish (CMS), design, read (brand/persona) |
| Content Strategist | publish (CMS), analytics, search, read |
| Social Media Manager | publish (social), analytics, design |
| Email Marketer | notify (email), read (CRM/persona), analytics |
| Research Analyst | read (any data), analytics, search/research |
| Strategy Planner | read + write (campaigns/tracking), analytics |
| Paid Ads Specialist | analytics, publish (ads), read |
| Brand Creative Director | design, read + write (brand/persona) |
| Funnel CRO Specialist | analytics, deploy, read + write |
| Outreach PR Specialist | notify, publish (social), read (CRM) |
| Community Manager | notify, publish (social), read |
| Quality Judge | read (for verification across all data) |
| Platform Research Agents | WebSearch + WebFetch (always available) + any Handle search/research tool |

**Never assume a tool exists.** If the Handle MCP doesn't expose, say, a publish tool, the relevant agent produces a file under `output/` and notes that publishing requires a connected publish tool.

---

*Developed by 10x.in*
