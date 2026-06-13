---
name: 10x-research
description: 10X Research — Real-Time Platform Research Skill. Multi-platform marketing research using Claude's built-in WebSearch + WebFetch (always available) and any research tool the Handle MCP exposes. Spawns platform-specific research agents in parallel, consolidates findings, and delivers actionable intelligence.
---

# 10X Research — Real-Time Platform Research Skill

The research orchestration engine for 10X Vibe Marketer. Powers multi-platform marketing research across up to 13 platforms using Claude's **built-in WebSearch and WebFetch** (always available, no setup) plus **any research/scraping tool the Handle MCP exposes**. Spawns platform-specific research agents in parallel, consolidates findings through the research lead, and delivers actionable marketing intelligence.

*Developed by 10x.in*

---

## When This Skill Activates

This skill activates when the CMO orchestrator detects research intent:

**Trigger keywords:** "research", "trending", "what's happening on", "deep research", "platform trends", "analyze {platform}", "what's working on", "competitive intelligence", any platform name (LinkedIn, Twitter, Reddit, Instagram, Facebook, Google Ads, Google Keywords, YouTube, Pinterest, TikTok, Quora, Medium, Product Hunt)

**Trigger commands:** `/deep-research`, `/research` (with platform option), `/analyze`

---

## No-Setup-Required Architecture

Research works with **zero setup**. Built-in WebSearch and WebFetch are always available, and findings always persist to files. Optional layers enhance — they are never required.

| Tier | Setup Required | Capabilities | Data Persistence |
|------|---------------|--------------|-----------------|
| **Tier 1: Built-in (default)** | Nothing | WebSearch + WebFetch research across all platforms | Files (`output/research/`) + `knowledge/*.jsonl` |
| **Tier 2: Handle research tools** | A Handle MCP that exposes a research/scrape tool | Deeper retrieval/scraping via discovered Handle tools | Files + JSONL, and Handle-side persistence if a write tool exists |
| **Tier 3: Browser (optional)** | Claude in Chrome already installed & logged in | Authenticated platform browsing as an enhancement only | Files + JSONL (+ Handle if connected) |

**Tools, in priority order, per platform agent:**
1. **WebSearch + WebFetch** — always available, the default. Use first.
2. **Handle MCP research/scrape tool** — if `.mcp.json` exposes one (classify as `search`/`research`), use it for deeper or authenticated data.
3. **Claude in Chrome** — OPTIONAL enhancement, only if the user already has it installed and is logged into the target platform. Never required. If unavailable, silently fall back to WebSearch/WebFetch and proceed.

### Setup Warning (One-Time Per Session)

Before starting research, check `user-preferences.json` (project root) → `wizard_completed`. If `false`, show this warning ONCE:

```
AskUserQuestion({
  question: "You haven't run /setup yet. You can use all research features right now — results save to files and the knowledge base. Run /setup later to record preferences and connect your Handle MCP. How would you like to proceed?",
  header: "Setup",
  options: [
    { label: "Continue without setup (Recommended)", description: "Research works fully. Results saved to output/research/ and knowledge/. Run /setup anytime." },
    { label: "Run /setup first", description: "Capture preferences and connect your Handle MCP before researching. Takes ~1 minute." },
    { label: "Don't ask again this session", description: "Proceed and suppress this warning for the rest of this session." }
  ],
  multiSelect: false
})
```

After this warning, set an internal flag and NEVER show it again in the same session.

---

## References

| Reference | File |
|-----------|------|
| Platform registry | [references/platform-registry.md](references/platform-registry.md) |
| Research patterns | [references/research-patterns.md](references/research-patterns.md) |
| Scoring rubric | [references/scoring-rubric.md](references/scoring-rubric.md) |
| Platform research domain guide | The orchestrator's `references/domains/platform-research.md` |

---

## Research Orchestration Flow

### Step 1: Detect Research Intent

Parse the user's request for:
- **Topic:** What they want to research (e.g., "SaaS marketing trends")
- **Platforms:** Which platforms they mention (or "all" for broad research)
- **Depth:** Quick scan vs deep dive
- **Purpose:** Content creation, competitor analysis, trend tracking, audience research

### Step 2: Determine Persistence & Available Tools

Read `user-preferences.json` (project root) and `.mcp.json`:
- Findings always persist to `output/research/` and `knowledge/*.jsonl`.
- If the Handle MCP exposes a **write** tool, also persist results there (classify per `references/database.md`).
- Catalog any Handle **research/scrape** tool so platform agents can use it as Tier 2.

Show the one-time setup warning if `wizard_completed` is false (see above).

### Step 3: Present Platform Selection

Use AskUserQuestion with multiSelect to let the user choose platforms:

```
AskUserQuestion({
  question: "Which platforms should I research for '{topic}'? I'll deploy specialist agents for each approved platform.",
  header: "Platforms",
  options: [
    { label: "LinkedIn", description: "Professional trends, industry discussions, B2B insights" },
    { label: "Twitter/X", description: "Real-time trends, hashtags, public sentiment" },
    { label: "Reddit", description: "Community discussions, pain points, authentic feedback" },
    { label: "Instagram", description: "Visual trends, hashtag engagement, Reel formats" },
    { label: "Facebook", description: "Group discussions, Ad Library intelligence, community insights" },
    { label: "Google Ads", description: "Competitor ads, ad copy patterns, bid landscape" },
    { label: "Google Keywords", description: "Search trends, SERP features, keyword opportunities" },
    { label: "YouTube", description: "Video trends, channel analysis, content gaps" },
    { label: "Pinterest", description: "Visual trends, seasonal content, pin engagement" },
    { label: "TikTok", description: "Trending content, sounds, hashtag challenges" },
    { label: "Quora", description: "Audience questions, pain points, expert insights" },
    { label: "Medium", description: "Thought leadership, article trends, publication analysis" },
    { label: "Product Hunt", description: "Product launches, tech trends, maker insights" }
  ],
  multiSelect: true
})
```

### Step 4: Load Prior Context

Before spawning agents, load relevant context to avoid re-researching:
- Read recent files under `output/research/` for this topic.
- Read `knowledge/learnings.jsonl` and `knowledge/strategies.jsonl` (filter by topic/platform tags) — if fresh data exists (< 7 days), prefer it.
- If the Handle MCP exposes a read tool for prior research, query it too.

Inject the relevant strategies, learnings, and past findings into the agent prompts.

### Step 5: Spawn Platform Agents in Parallel

For each approved platform, spawn the corresponding platform agent as a background task:

```python
Task(
    subagent_type="platform-{platform}",
    description="{emoji} {Platform} Research -- {topic}",
    prompt="""CONTEXT: You are a WORKER agent for the 10X Vibe Marketer agency (Developed by 10x.in).
You are the {Platform} Research Specialist.
PLATFORM: win32

RULES:
- Complete ONLY the research task described below.
- Tool priority: (1) WebSearch + WebFetch (always available, use first),
  (2) a Handle MCP research/scrape tool if one is exposed in .mcp.json,
  (3) Claude in Chrome ONLY if already installed and logged in — optional, never required.
  If a higher tier is unavailable, fall back silently to WebSearch/WebFetch.
- Do NOT spawn sub-agents or call TaskCreate/TaskUpdate.
- Extract structured data: trending topics, engagement signals, key content.
- Save findings to: output/research/{platform}/YYYY-MM-DD-{platform}-{description}.md
- Append key learnings as one JSON object per line to knowledge/learnings.jsonl
  (and to a Handle write tool if one is exposed).
- Include source URLs for all data points.
- Report results with absolute file paths.

PRIOR CONTEXT:
{injected context from Step 4}

RESEARCH QUERY: {user's original query}
FOCUS AREA: {specific topics/keywords}

OUTPUT LOCATION: output/research/{platform}/

TASK:
Research '{topic}' on {Platform}. Extract trending topics, engagement data, relevant content, and audience insights. Structure findings in the standard platform research report format.""",
    model="{sonnet|haiku per registry}",
    run_in_background=True
)
```

### Step 6: Consolidate Findings (Research Lead)

After all platform agents complete, spawn the research-analyst as Research Lead:

```python
Task(
    subagent_type="research-analyst",
    description="Research Dept -- consolidate platform findings",
    prompt="""CONTEXT: You are the Research Lead consolidating multi-platform findings.

PLATFORM RESEARCH FILES:
{list of output file paths from each platform agent}

ORIGINAL QUERY: {what the user asked for}
BUSINESS CONTEXT: {from user-preferences.json}

TASK:
1. Read ALL platform research files.
2. Synthesize into a unified cross-platform research report.
3. Identify cross-platform patterns and themes.
4. Rank findings by strategic importance.
5. Save consolidated report to: output/research/consolidated/YYYY-MM-DD-research-{topic}.md
6. Append key learnings to knowledge/learnings.jsonl (and a Handle write tool if available).
7. Produce an executive summary with the top 5 insights.""",
    model="opus",
    run_in_background=True
)
```

### Step 7: Quality Gate

Spawn quality-judge to evaluate the consolidated report:

```python
Task(
    subagent_type="quality-judge",
    description="Quality Review -- platform research evaluation",
    prompt="""DELIVERABLE TO EVALUATE: {consolidated_report_path}
ORIGINAL TASK: Multi-platform research on '{topic}' across {platforms}
EVALUATION TYPE: research""",
    model="sonnet",
    run_in_background=True
)
```

Score >= 75: Deliver to user.
Score < 75: Send back to research-analyst for revision (max 2 rounds).

### Step 8: Deliver Results

Present to user:
- Executive summary (top 5 insights)
- File paths to all outputs (per-platform + consolidated)
- Key recommendations
- Suggested next actions (e.g., "/content to create content from these findings", "/strategy to build a strategy")

---

## Platform Agent Registry

All agents use WebSearch + WebFetch as their primary tool. The "Enhancement" column lists an optional Tier 2/3 path that is used only if available — never required.

| Agent | Emoji | Model | Primary Tool | Optional Enhancement | Best For |
|-------|-------|-------|-------------|----------------------|----------|
| platform-linkedin | 🔗 | sonnet | WebSearch + WebFetch | Handle research tool / Chrome if logged in | B2B, professional trends |
| platform-twitter | 🐦 | sonnet | WebSearch + WebFetch | Handle research tool | Real-time trends, hashtags |
| platform-reddit | 🟠 | sonnet | WebSearch + WebFetch | Handle research tool | Pain points, community feedback |
| platform-instagram | 📸 | sonnet | WebSearch + WebFetch | Chrome if logged in | Visual trends, Reels |
| platform-facebook | 👤 | sonnet | WebSearch + WebFetch | Chrome if logged in | Groups, Ad Library |
| platform-google-ads | 💲 | sonnet | WebSearch + WebFetch | Chrome if logged in | Competitor ads, PPC |
| platform-google-keywords | 🔎 | sonnet | WebSearch + WebFetch | Handle research tool | SERP, keyword trends |
| platform-youtube | ▶️ | sonnet | WebSearch + WebFetch | Handle research tool | Video trends, channels |
| platform-pinterest | 📌 | sonnet | WebSearch + WebFetch | Handle research tool | Visual trends, seasonal |
| platform-tiktok | 🎵 | sonnet | WebSearch + WebFetch | Chrome if logged in | Short-form, sounds |
| platform-quora | ❓ | haiku | WebSearch + WebFetch | Handle research tool | Questions, pain points |
| platform-medium | 📝 | haiku | WebSearch + WebFetch | Handle research tool | Thought leadership |
| platform-producthunt | 🚀 | haiku | WebSearch + WebFetch | Handle research tool | Product launches, tech |

---

## Integration with Existing Agents

When platform research is completed, the CMO can inject research file paths into subsequent department agent prompts:

```
RESEARCH CONTEXT AVAILABLE:
Recent platform research has been completed for '{topic}':
- LinkedIn: output/research/linkedin/2026-06-11-linkedin-{topic}.md
- Reddit: output/research/reddit/2026-06-11-reddit-{topic}.md
- Consolidated: output/research/consolidated/2026-06-11-research-{topic}.md
Use these findings to inform your work. Do NOT re-research what's already gathered.
```

### Department → Platform Research Triggers

| Department Agent | When They Need Research | Relevant Platforms |
|-----------------|----------------------|-------------------|
| seo-specialist | Keyword trends, SERP data | google-keywords, youtube |
| social-media-manager | Platform-specific trends | linkedin, twitter, instagram, tiktok, facebook, pinterest |
| paid-ads-specialist | Competitor ad intelligence | google-ads, facebook |
| content-strategist | Content trend data | medium, reddit, quora, youtube |
| outreach-pr-specialist | Influencer data | linkedin, twitter, medium, producthunt |
| community-manager | Community discussion data | reddit, quora, facebook |
| brand-creative-director | Visual trend data | instagram, pinterest, tiktok |
| copywriter | Messaging trends | twitter, linkedin, reddit |

---

## Knowledge Base Integration (file-based)

The knowledge base is a set of simple JSONL files under `knowledge/`. Agents read them before researching and append to them after — no scripts, no database.

### Before every research task
- Read `knowledge/strategies.jsonl` and `knowledge/learnings.jsonl`; filter lines by `{platform}` / `{topic}` tags.
- If fresh (< 7 days), reuse rather than re-fetching.

### After every research task
Append one JSON object per line to `knowledge/learnings.jsonl`:

```json
{"type":"learning","title":"{key finding}","description":"{what was learned}","tags":["{platform}","{topic}","research"],"source_urls":["..."],"date":"2026-06-11"}
```

If the Handle MCP exposes a write/persist tool, also record the learning there for cross-session reuse.

### Knowledge Base Files
- `knowledge/strategies.jsonl` — Research strategies that work
- `knowledge/learnings.jsonl` — Platform-specific learnings (grows with use)
- `knowledge/prompts.jsonl` — Effective research prompts
- `knowledge/templates.jsonl` — Research output templates
- `knowledge/errors.jsonl` — Error patterns and solutions

---

## Output Structure

```
output/research/
├── linkedin/           # LinkedIn agent outputs
├── twitter/            # Twitter/X agent outputs
├── reddit/             # Reddit agent outputs
├── instagram/          # Instagram agent outputs
├── facebook/           # Facebook agent outputs
├── google-ads/         # Google Ads agent outputs
├── google-keywords/    # Google Keywords agent outputs
├── youtube/            # YouTube agent outputs
├── pinterest/          # Pinterest agent outputs
├── tiktok/             # TikTok agent outputs
├── quora/              # Quora agent outputs
├── medium/             # Medium agent outputs
├── producthunt/        # Product Hunt agent outputs
└── consolidated/       # Cross-platform consolidated reports
```

---

## Scoring

Each platform finding and the consolidated report are scored for actionability, recency, source credibility, and relevance to the user's business — see `references/scoring-rubric.md`. The quality gate (Step 7) enforces a minimum consolidated score of 75 before delivery.

---

*Developed by 10x.in*
