# AI Marketer — an Openanalyst AI Native Growth Consultant

**A portable, cross-harness plugin that owns growth end-to-end:** strategy → research → creative → content → channels → design → publishing → measurement. It fuses three engines and connects to *your* live tools through a **Handle MCP**, so it doesn't just draft — it ships.

Built by **Openanalyst** on the open **`SKILL.md` (openskills)** structure, so it runs in **any harness that accepts open skills** — Claude Code, Codex, OpenCode, Cursor, and others — not just one vendor's tool.

> **Proprietary software, solely and entirely owned by [10x.in](https://10x.in).**
> All rights reserved. This is **not** open source. No reproduction, resale,
> redistribution, rebranding, or use is permitted without 10x.in's prior written
> consent. See [Ownership & Usage Policy](#-ownership--usage-policy),
> [`POLICY.md`](POLICY.md), and [`LICENSE`](LICENSE).

---

## ⚖️ Ownership & Usage Policy

**This software is the sole proprietorship of 10x.in.** It is owned **solely and
entirely by 10x.in**. Access to this repository grants **no ownership and no
license**. Without a separate written agreement signed by 10x.in, **no other
user or entity may**:

- ❌ **Reproduce** it — copy, clone, mirror, or store it.
- ❌ **Resell** it — sell, license, sublicense, rent, or monetize it or any derivative.
- ❌ **Redistribute** it — share, publish, or hand it to any third party.
- ❌ **Rebrand** it — use the **10x / 10x.in / AI Marketer / Openanalyst** name, brand, mark, or logo, or pass it off as their own work.
- ❌ **Modify or fork** it — adapt, translate, or build derivatives.
- ❌ **Reverse engineer** it.
- ❌ **Use** it — run, deploy, or operate it for any purpose.

**Every right is reserved to 10x.in. Anything not expressly permitted in writing
by 10x.in is prohibited.** Unauthorized use may result in civil and criminal
liability. Full terms in [`LICENSE`](LICENSE) and [`POLICY.md`](POLICY.md).
Licensing inquiries: **info@10x.in**.

---

## What's inside

| Engine | What it does | Skills / agents |
| --- | --- | --- |
| **Marketing agency** | An autonomous CMO orchestrator that spawns 40+ specialist and platform agents — SEO, content, copy, social, email, paid ads, brand, funnel/CRO, outreach, community, research, analytics, and 13 platform-research agents. Campaign templates, a visualizer, and a JSONL knowledge base. | `10x-orchestrator`, `10x-campaigns`, `10x-research`, `10x-visualizer`, `10x-setup` |
| **Openanalyst design** | The anti-AI-slop design skill — builds landing pages, audits, redesigns, and extracts design DNA from a screenshot or URL. Twenty themes, twenty-one macrostructures, a 57-gate slop test. | `openanalyst` |
| **Vibe teammate** | Product management, data analysis, ML engineering, software engineering, and long-form writing. | `pm`, `data-analyst`, `vibe-data-analyst`, `developer`, `ml-engineer`, `writer`, `analyse` |
| **Handle MCP** | *Your* live tools behind one remote MCP — publishing, deployment, reviews, analytics, CRM, whatever your handle exposes. Authenticated with a PATv1. | the `handle` MCP server |

The **`ai-marketer`** skill is the front door. It connects your Handle MCP, discovers its tools, then routes each request to the right engine and closes the loop with real publish/deploy actions.

---

## How it works

```
You describe an outcome
        │
        ▼
┌──────────────────────┐     STEP 0  connect Handle MCP (URL + PATv1 → .mcp.json)
│   ai-marketer skill  │     STEP 1  discover & classify handle tools
│     (front door)     │     STEP 2  ensure agency configured (user-preferences.json)
└──────────┬───────────┘     STEP 3  route to the right engine + close the loop live
           │
   ┌───────┼─────────────────────────────┐
   ▼       ▼                             ▼
Marketing  Openanalyst              Vibe teammate
 agency      design                (pm / data / ml /
(40+ agents) (landing pages,        dev / write / analyse)
             audits, redesigns)
   │           │                         │
   └───────────┴───── Handle MCP ────────┘
              (publish · deploy · read · notify — live)
```

The agent never assumes a tool exists. It enumerates exactly what *your* handle exposes and maps it to live capabilities (publish / deploy / read / notify). Deliverables land in `output/`; live actions go through the `handle` MCP; the agent always tells you what was **produced** versus what went **live**.

---

## Install — works across harnesses

> Installation and use are permitted **only** under a written agreement with
> 10x.in. The steps below are for authorized users.

Everything here is built on the open **`SKILL.md` (openskills)** structure — portable, plain-text skills with YAML frontmatter, plus agents and slash commands. Any harness that understands open skills can load it. Pick your harness:

**Claude Code** (first-class plugin path) — from this directory:

```bash
# 1. Add this folder as a plugin marketplace
/plugin marketplace add ./

# 2. Install the plugin
/plugin install ai-marketer@openanalyst
```

**Codex / OpenCode / Cursor / other openskills-compatible harnesses** — point your harness at the skill directories; no Claude-specific machinery is required:

- Skills: `.claude/skills/` (everything) and `skills/openanalyst/` (the design skill, kept at root for standalone packaging)
- Agents: `.claude/agents/` · Commands: `.claude/commands/`
- Manifest: `.claude-plugin/plugin.json` (declares `harnesses: ["claude-code", "cursor", "codex"]`)

The `SKILL.md` files are self-contained, so the design engine, the marketing skills, and the teammate skills work the same way regardless of which assistant loads them.

That's it — **no local backend to stand up.** No Docker, no database, no extra installs. The plugin is the intelligence layer; your live data and tools come from the Handle MCP (next section). Research uses your assistant's built-in web tools; visuals are rendered as Mermaid diagrams.

---

## Connect your Handle MCP

This is what makes it *end-to-end* instead of advisory. Your Handle MCP exposes your real tools (publish, deploy, data) behind one URL, authenticated with a personal access token.

```
/connect-handle
```

You'll be asked for two things:

1. **Handle MCP URL** — e.g. `https://reviews.mcp.10x.in`
2. **PATv1 token** — your personal access token (kept secret; stored only in the git-ignored `.mcp.json`)

Under the hood this writes a remote HTTP MCP server into `.mcp.json`:

```json
{
  "mcpServers": {
    "handle": {
      "type": "http",
      "url": "https://reviews.mcp.10x.in",
      "headers": { "Authorization": "Bearer <your-PATv1>" }
    }
  }
}
```

Restart Claude Code so the server loads, then say **"discover my handle tools"** — the AI Marketer enumerates everything your handle can do and maps it to live capabilities (publish / deploy / read / notify). No tool is ever assumed; only what your handle actually exposes is used.

> Your PATv1 grants your permissions. It lives only in the git-ignored `.mcp.json` — never in chat, deliverables, or memory.

---

## Use it

Just describe the outcome:

```
/ai-marketer Launch my new pricing page and announce it
```

A typical end-to-end run:

1. Confirm the Handle MCP is connected and discover its tools.
2. **Openanalyst** designs and builds the pricing page (brand-aware, anti-slop).
3. The handle's **deploy** tool ships it live; the URL is captured.
4. The **orchestrator** spawns `copywriter` + `social-media-manager` for the announcement.
5. The handle's **publish/schedule** tools post it to your real channels.
6. `data-analyst` pulls live metrics back through the handle and reports.

Or reach for a single engine directly: `/campaign`, `/seo`, `/content`, `/social`, `/ads`, `/funnel`, `/brand`, `/research`, `/strategy` (marketing); `/pm`, `/data`, `/dev`, `/ml`, `/write`, `/analyse` (teammate); or ask the agent for a UI to trigger **Openanalyst**. Run `/setup` once to configure business type, focus areas, database, and tracking.

---

## The Openanalyst design engine

Openanalyst picks a macrostructure for the brief, dresses it in one of twenty themes, runs fifty-seven slop-test gates plus a pre-emit self-critique, and refuses the on-distribution defaults every LLM was trained into. Two pages for two briefs feel like different sites, not colour-swaps of the same template.

| Verb | What it does |
| --- | --- |
| *(default)* | Build new UI. Picks a macrostructure, applies the rule-set, runs the slop test before handing back. |
| `openanalyst audit <target>` | Score existing code against the anti-patterns. Punch list, no edits. |
| `openanalyst redesign <target>` | Keep copy + IA + brand, rebuild the visual structure with a different fingerprint. |
| `openanalyst study <screenshot \| URL>` | Extract the **DNA** from a design you admire: macrostructure, type-pairing, colour anchor. |

The rule-set lives in [`skills/openanalyst/SKILL.md`](skills/openanalyst/SKILL.md) and [`skills/openanalyst/references/`](skills/openanalyst/references/). Worked examples in [`docs/recipes.md`](docs/recipes.md) and [`docs/study-examples.md`](docs/study-examples.md). Browse the demo site under [`site/`](site/) (`npm run serve`).

---

## Layout

```
.claude-plugin/         plugin.json + marketplace.json (the plugin manifest)
.claude/skills/         ai-marketer, 10x-*, analyse, data-analyst, developer, ml-engineer, writer
.claude/agents/         40+ marketing specialists + Vibe teammates
.claude/commands/       slash commands (marketing + teammate + /ai-marketer + /connect-handle)
skills/openanalyst/     the Openanalyst design skill (SKILL.md + references)
scripts/                connect-handle + lightweight teammate helpers
knowledge/ resources/   marketing intelligence (templates, tactics, brand kit) + file fallback
site/ docs/             Openanalyst demo site and design docs
LICENSE  POLICY.md      proprietary license + ownership/usage policy (10x.in)
.mcp.json               your Handle MCP connection (git-ignored — holds your PAT)
```

---

## License & ownership

**Proprietary. © 2026 10x.in. All rights reserved.** Solely and entirely owned
by 10x.in as its sole proprietorship. Not open source — no reproduction, resale,
redistribution, rebranding, modification, or use without 10x.in's prior written
consent. See [`LICENSE`](LICENSE) and [`POLICY.md`](POLICY.md).

Licensing & partnership inquiries: **info@10x.in**
