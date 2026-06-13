# Data Access — via the Handle MCP

There is **no local database**. No Dolt, no Postgres, no Docker, no server, no connection string. Persistent marketing data — campaigns, brand context, personas, tactics, tracking, learnings — lives behind the user's **Handle MCP** and is accessed through the tools that server exposes. When no Handle MCP is connected, agents read and write **simple local files** under `output/` and `knowledge/*.jsonl`.

This document explains how agents should query and persist data through discovered Handle tools, and how they fall back to files.

---

## Where Data Lives

| Layer | What it holds | How agents touch it |
|-------|---------------|---------------------|
| **Handle MCP (primary)** | Campaigns, brand profiles, voice, personas, marketing tactics, activity/tracking, learnings, quality history — whatever the Handle exposes | Call discovered `handle` tools, classified by capability (read / write / publish / deploy / analytics / notify) |
| **Local files (fallback)** | The same kinds of data, in markdown + JSONL | Read/Write/Edit/Glob under `output/` and `knowledge/` |
| **Web (fresh data)** | External, real-time intelligence | Built-in WebSearch / WebFetch (always available) + any Handle search/research tool |

The Handle MCP is the source of truth when connected. Files are the offline mirror and the only no-MCP path.

---

## How Agents Access Data Through the Handle MCP

### 1. Discover, don't assume

At the start of a task, read `.mcp.json` and list the tools the `handle` server exposes. **Never hardcode a tool name.** Classify each tool by what it does:

- **read / data** — fetch campaigns, brand context, personas, tactics, prior results
- **write / persist** — create/update campaigns, log activity, record learnings
- **analytics** — pull metrics and performance
- **publish / deploy / notify** — actions that go live (covered in `integrations.md`)

If the Handle exposes nothing matching a needed capability, fall back to files for that capability.

### 2. Pre-task read (intelligence before work)

Before producing a deliverable, every agent gathers context:

1. If the Handle MCP exposes a **read** tool for the data you need (brand context, personas, tactics, prior campaigns, learnings), call it with the narrowest query that gets the job done.
2. If it does not — or no Handle MCP is connected — read the corresponding files (see "File Fallback" below).
3. Only then consult the web (WebSearch / WebFetch) for anything still missing.

### 3. Post-task write (persist results)

After completing work, persist what matters:

1. If the Handle MCP exposes a **write/persist** tool (activity log, learnings, campaign update, content record), call it with a structured payload — what you did, the result, the status, any learning, and the output file path(s).
2. If not, append to the file fallback (`output/tracking/...`, `knowledge/*.jsonl`).
3. Always record the absolute path of any deliverable you wrote under `output/`.

### 4. On failure, degrade gracefully

If a Handle tool call errors or times out: log it, then complete the task using the file fallback and/or web research. Never block a deliverable on a missing or failing tool.

---

## The Kinds of Data (conceptual model)

The Handle MCP is the backend for these concepts. Tool names vary per Handle — map your needs to whatever the server exposes.

| Concept | What it covers |
|---------|----------------|
| **Brand context** | Brand identity, tagline, industry, target market, UVP; voice/personality, tone per context; personas (demographics, pains, goals) |
| **Asset libraries** | Marketing tactics (with effectiveness signals), design templates / brand assets |
| **Campaigns** | Campaign records, phases, tasks, status, goals, channels, KPIs |
| **Tracking** | Activity log (append-only), channel/content performance, strategy effectiveness |
| **Learnings** | What works / what doesn't, with confidence and recommendation |
| **Quality** | Content/quality evaluations and history |
| **Research** | Multi-platform research sessions and per-platform findings |

When reading or writing any of these, prefer a matching Handle tool; otherwise use the file mirror.

---

## File Fallback (no Handle MCP, or a missing capability)

When the Handle MCP is unavailable or doesn't expose a needed capability, use these local paths. They are created by `/setup` and grow at runtime.

```
output/
  campaigns/                 # Campaign briefs, plans, status
  content/                   # Deliverables (blog, email, social, ads, landing)
  reports/                   # Audits, competitor analysis, analytics summaries
  strategies/                # Strategy docs
  research/                  # Research outputs (per topic / platform)
  visuals/                   # Mermaid + markdown visuals (see 10x-visualizer)
  briefs/                    # Working briefs
  tracking/
    activity-log.md          # Append-only log of agent activities
    performance/             # channels.md, content-types.md, strategies.md
    learnings/               # what-works.md, what-doesnt.md
    metrics/                 # weekly-summary.md
knowledge/
  strategies.jsonl           # Reusable strategies that work
  learnings.jsonl            # Accumulated learnings (one JSON object per line)
  prompts.jsonl              # Effective prompts
  templates.jsonl            # Output templates
  errors.jsonl               # Error patterns and fixes
```

### Reading from files
- Brand/persona/tactic context: read the relevant markdown under `output/` or the matching `knowledge/*.jsonl`.
- Prior activity/learnings: read `output/tracking/activity-log.md`, `output/tracking/learnings/*`, and `knowledge/learnings.jsonl`.

### Writing to files
- **Activity log:** append a dated entry to `output/tracking/activity-log.md` — agent, action, task, result, status, learning, output paths.
- **Learnings:** append one JSON object per line to `knowledge/learnings.jsonl`, e.g.
  ```json
  {"type":"works","title":"Short subject lines","recommendation":"Keep email subjects under 40 chars for ~23% higher open rate","confidence":"high","context":"SaaS launch email","tags":["email","subject_lines"],"agent":"email-marketer","date":"2026-06-11"}
  ```
- **Performance/metrics:** append to the relevant file under `output/tracking/performance/` or `output/tracking/metrics/`.
- **Deliverables:** write to the appropriate `output/` subfolder and record the absolute path.

---

## Data Priority (for all agents)

1. **Knowledge / prior results first** — check the Handle MCP read tools (or `knowledge/*.jsonl` + `output/tracking/`) before fetching from the web. If fresh, reuse it.
2. **Handle MCP data** — campaigns, brand, personas, tactics, tracking via discovered tools.
3. **Local files** — the offline mirror when no Handle tool fits.
4. **Web research** — WebSearch / WebFetch (and any Handle research tool) only when the above miss. Save useful findings back (to a Handle write tool if available, else `knowledge/*.jsonl`) for reuse.

---

## Rules Summary

- No local database, server, Docker, or connection strings — ever.
- Discover Handle tools at runtime; classify by capability; never assume a specific tool name.
- Prefer a Handle tool; fall back to files; never block on a missing tool.
- Files under `output/` and `knowledge/*.jsonl` are the only offline data path.
- Always cite sources and record absolute output paths.

---

*Developed by 10x.in*
