---
name: 10x-setup
description: First-time setup and initialization for 10X Vibe Marketer. A short interactive wizard that lets users choose their business type, marketing focus, campaign style, visuals, and tracking preferences, writes user-preferences.json, and ensures the Handle MCP is connected. Checks setup.log to determine if setup has already been completed. Run via /setup or auto-triggered on first use.
---

# 10X Vibe Marketer — Interactive Setup Wizard

There is no database to install, no Docker, no npm packages, and no local servers. Setup is a short interactive wizard that captures the user's preferences, makes sure their **Handle MCP** is connected (the data + tool backend), and creates the local `output/` folders for deliverables and file-based tracking. That's it.

## FIRST: Check Setup Status

**Before doing ANYTHING, read the setup log file:**

```
Read file: .claude/setup.log
```

### Decision Logic

```
IF STATUS: INITIALIZED AND wizard_completed in user-preferences.json is true
  → Setup done. Show brief status and exit.
  → "10X Vibe Marketer is already set up. Ready to go!"

IF STATUS: NOT_INITIALIZED (or file missing/corrupted)
  → Run the WIZARD, ensure Handle MCP, create folders, write the log.

IF user runs /setup with --force
  → Re-run the full wizard + folder creation even if already initialized.

IF user runs /setup with --preferences
  → Re-run the wizard only (change preferences without anything else).
```

---

## PHASE 1: Interactive Wizard (First Run Only)

Every question uses AskUserQuestion with multiple-choice options. The user should feel like they're designing their own marketing agency.

### Wizard Step 1: Welcome & Business Type

Display welcome banner, then ask:

```
AskUserQuestion({
  questions: [{
    question: "What type of business are you building marketing for?",
    header: "Business",
    options: [
      { label: "SaaS / Software", description: "B2B or B2C software product — recurring revenue, feature marketing, demos, free trials" },
      { label: "E-commerce / Online Store", description: "Physical or digital products — product pages, promotions, seasonal campaigns" },
      { label: "Agency / Freelancer", description: "Marketing or creative services — client work, case studies, thought leadership" },
      { label: "Local Business", description: "Brick-and-mortar or service area — local SEO, Google Maps, reviews, community" },
      { label: "Creator / Personal Brand", description: "Content creator, influencer, coach — audience building, courses, sponsorships" },
      { label: "Startup (Pre-revenue)", description: "Early-stage — product-market fit, MVP marketing, investor decks, lean campaigns" },
      { label: "Enterprise / Corporate", description: "Large organization — multi-channel, compliance, brand governance, ABM" }
    ],
    multiSelect: false
  }]
})
```

Save to `user-preferences.json` (in project root): `business.type`

### Wizard Step 2: Marketing Focus Areas

```
AskUserQuestion({
  questions: [{
    question: "Which marketing areas are your top priorities? (Select up to 4 — these get premium AI models for higher quality)",
    header: "Focus",
    options: [
      { label: "SEO & Organic", description: "Keyword research, technical SEO, content optimization, link building" },
      { label: "Content & Copy", description: "Blog posts, landing pages, email copy, ad creative, content strategy" },
      { label: "Social Media", description: "Platform strategy, post creation, community engagement, influencer outreach" },
      { label: "Paid Ads & PPC", description: "Google Ads, Meta Ads, LinkedIn Ads, budget optimization, ROAS tracking" }
    ],
    multiSelect: true
  }, {
    question: "Any additional focus areas?",
    header: "More Focus",
    options: [
      { label: "Email Marketing", description: "Sequences, newsletters, automation, segmentation, A/B testing" },
      { label: "Branding & Creative", description: "Brand voice, visual identity, messaging, positioning" },
      { label: "Funnel & CRO", description: "Conversion optimization, landing page testing, checkout flows" },
      { label: "Research & Strategy", description: "Market research, competitor analysis, strategic planning" }
    ],
    multiSelect: true
  }]
})
```

Save to `user-preferences.json`: `marketing_focus` (combined array)

### Wizard Step 3: Campaign Style

```
AskUserQuestion({
  questions: [{
    question: "What's your primary marketing approach?",
    header: "Style",
    options: [
      { label: "Product launches", description: "Go-to-market campaigns, feature announcements, release marketing" },
      { label: "Content-driven growth", description: "SEO content, thought leadership, educational marketing" },
      { label: "Lead generation", description: "Landing pages, lead magnets, email funnels, demos" },
      { label: "Brand awareness", description: "Brand building, PR, social presence, community" },
      { label: "E-commerce sales", description: "Product promotions, seasonal campaigns, conversion optimization" },
      { label: "Community growth", description: "Community building, user-generated content, ambassador programs" }
    ],
    multiSelect: false
  }]
})
```

Save to `user-preferences.json`: `campaign_style`

### Wizard Step 4: Visuals & Tracking

```
AskUserQuestion({
  questions: [{
    question: "How do you want visual reports and diagrams?",
    header: "Visuals",
    options: [
      { label: "Mermaid Diagrams (Recommended)", description: "Text-based diagrams rendered in markdown — flowcharts, journey maps, funnels, mind maps, Gantt. Portable, version-friendly, embed anywhere" },
      { label: "Text only", description: "No diagrams — use clean markdown tables and structured text. Fastest" }
    ],
    multiSelect: false
  }, {
    question: "How detailed should activity tracking be?",
    header: "Tracking",
    options: [
      { label: "Full tracking (Recommended)", description: "Track everything — activities, learnings, performance metrics, weekly summaries. Agents learn from history" },
      { label: "Minimal tracking", description: "Track activities only — skip performance analysis and learning system. Lighter" },
      { label: "Off", description: "No tracking at all. Agents work without historical context. Not recommended" }
    ],
    multiSelect: false
  }]
})
```

Save to `user-preferences.json`: `visuals.tool` (`mermaid` or `text_only`), `tracking.level`

> Note: If the connected Handle MCP exposes a design/visual tool, the visualizer will prefer it; otherwise it renders Mermaid + markdown per this preference. See the `10x-visualizer` skill.

### Wizard Step 5: Save Preferences

After all questions are answered:

1. Read the current `user-preferences.json` (project root)
2. Update all fields based on wizard answers
3. Set `wizard_completed: true`
4. Write the updated file back
5. Display a summary:

```
╔══════════════════════════════════════════════════════════════╗
║   YOUR MARKETING AGENCY CONFIGURATION                       ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║   Business: {type}                                          ║
║   Focus: {marketing_focus joined}                           ║
║   Style: {campaign_style}                                   ║
║   Visuals: {tool}                                           ║
║   Tracking: {level}                                         ║
║                                                              ║
║   Connecting your data backend next...                      ║
╚══════════════════════════════════════════════════════════════╝
```

Then proceed to PHASE 2.

---

## PHASE 2: Connect the Handle MCP & Create Folders

This phase has no installers. It (a) makes sure the Handle MCP is connected, and (b) creates the local output directory structure. It is cross-platform with no Docker, no database, and no npm-required steps.

### Step 0: Detect Platform

Detect the user's operating system FIRST so any folder-creation commands use the right shell:

```
┌─────────────────────────────────────────────────────────────┐
│  PLATFORM DETECTION:                                        │
│                                                             │
│  Check process.platform or OS environment:                  │
│  • win32  → Use PowerShell commands, backslash paths       │
│  • darwin → Use bash/zsh commands, forward slash paths      │
│  • linux  → Use bash commands, forward slash paths          │
│                                                             │
│  Store detected platform for all subsequent commands.       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Step 1: Ensure the Handle MCP Is Connected

The **Handle MCP** is the sole data + tool backend (campaigns, brand context, personas, tactics, tracking, publishing, deployment, analytics, CRM, etc.). It is a remote HTTP MCP server (e.g. `https://reviews.mcp.10x.in`) authenticated with a PATv1 Bearer token and configured in `.mcp.json`.

**Do NOT duplicate the connection logic here.** Just verify and point the user to the right place:

```
┌─────────────────────────────────────────────────────────────┐
│  HANDLE MCP CHECK:                                          │
│                                                             │
│  1. Read .mcp.json (project root).                          │
│  2. Is there an MCP server named "handle"?                  │
│                                                             │
│     YES → "Your Handle MCP is configured. Agents will       │
│            discover its tools at runtime."                  │
│                                                             │
│     NO  → Tell the user to connect it. Do NOT inline the    │
│            steps — point them to:                           │
│            • the /connect-handle command, or                │
│            • the `ai-marketer` skill (the front door).      │
│            "To connect your live tools (publishing,         │
│             deployment, data, analytics), run               │
│             /connect-handle (you'll need your Handle URL    │
│             and a PATv1 token), or just load the            │
│             ai-marketer skill and it will walk you          │
│             through it."                                    │
│                                                             │
│  Setup does NOT block on this. Without a Handle MCP, agents  │
│  still work fully using the file-based output/ fallback.     │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

Record the result in `user-preferences.json`: `handle_mcp.connected` (true/false) and, if present, `handle_mcp.url`.

### Step 2: Create Output Directory Structure

Create all output directories for organized deliverable storage and file-based tracking.

**Windows (PowerShell):**
```powershell
$dirs = @(
    "output/campaigns",
    "output/content",
    "output/content/blog-posts",
    "output/content/email-sequences",
    "output/content/social-media",
    "output/content/ad-copy",
    "output/content/landing-pages",
    "output/reports",
    "output/reports/seo-audits",
    "output/reports/competitor-analysis",
    "output/reports/analytics",
    "output/strategies",
    "output/research",
    "output/visuals",
    "output/visuals/strategy-maps",
    "output/visuals/funnel-diagrams",
    "output/visuals/campaign-flows",
    "output/visuals/journey-maps",
    "output/briefs",
    "output/logs",
    "output/tracking",
    "output/tracking/campaigns",
    "output/tracking/performance",
    "output/tracking/learnings",
    "output/tracking/metrics",
    "knowledge"
)
foreach ($dir in $dirs) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
}
Write-Host "Output directories created." -ForegroundColor Green
```

**macOS/Linux (Bash):**
```bash
mkdir -p output/{campaigns,content/{blog-posts,email-sequences,social-media,ad-copy,landing-pages},reports/{seo-audits,competitor-analysis,analytics},strategies,research,visuals/{strategy-maps,funnel-diagrams,campaign-flows,journey-maps},briefs,logs,tracking/{campaigns,performance,learnings,metrics}} knowledge
echo "Output directories created."
```

### Step 3: Validate Plugin Structure

Verify the core files exist:

| File | Required | Purpose |
|------|----------|---------|
| `.claude-plugin/plugin.json` | YES | Plugin manifest |
| `.claude/skills/10x-orchestrator/SKILL.md` | YES | CMO brain |
| `.claude/skills/10x-campaigns/SKILL.md` | YES | Campaign templates |
| `.claude/skills/10x-visualizer/SKILL.md` | YES | Mermaid / markdown visuals |
| `.claude/skills/10x-setup/SKILL.md` | YES | This setup skill |
| `.claude/skills/10x-research/SKILL.md` | YES | Research orchestration |
| `.claude/agents/*.md` | YES | Agent definitions |
| `.claude/commands/*.md` | YES | Slash commands |
| `.mcp.json` | YES | MCP server config (the `handle` / `handle-<slug>` handles live here) |
| `CLAUDE.md` | YES | Project configuration |
| `user-preferences.json` (project root) | YES | User preferences (wizard output) |

Use `Glob` to check each location. Report any missing files. Missing files are informational — do not block setup.

### Step 4: Initialize Tracking System

**Check `tracking.level` from `user-preferences.json`:**

- If `"full"` → Create all tracking files
- If `"minimal"` → Create only `activity-log.md`
- If `"off"` → Skip tracking initialization

```
output/tracking/
├── activity-log.md
├── campaigns/
├── performance/
│   ├── channels.md
│   ├── content-types.md
│   └── strategies.md
├── learnings/
│   ├── what-works.md
│   └── what-doesnt.md
└── metrics/
    └── weekly-summary.md
```

These files are the offline fallback. When a Handle MCP is connected, persistent data lives behind its tools instead — see `references/database.md` (Data Access via the Handle MCP).

### Step 5: Write Setup Log

**After setup, update `.claude/setup.log`:**

```
## 10X Vibe Marketer — Setup Log
## This file tracks setup status. DO NOT DELETE.

STATUS: INITIALIZED
SETUP_DATE: {current date}
PLATFORM: {detected platform}
HANDLE_MCP: {connected/not_connected}
HANDLE_MCP_URL: {url or "none"}
SKILLS_VALIDATED: 5/5
PLUGIN_MANIFEST: OK
OUTPUT_DIRS: CREATED
TRACKING_SYSTEM: {full/minimal/off}
WIZARD_COMPLETED: true
BUSINESS_TYPE: {from preferences}
MARKETING_FOCUS: {from preferences}
CAMPAIGN_STYLE: {from preferences}
VISUALS_TOOL: {from preferences}
```

### Step 6: Display Personalized Welcome

The welcome message adapts to the user's choices:

```
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   10X VIBE MARKETER — Your Agency is Ready                  ║
║                                                              ║
║   Configured for: {business.type}                           ║
║   Data backend: {Handle MCP connected | file-based fallback}║
║   Focus: {marketing_focus}                                  ║
║                                                              ║
║   Recommended Commands for You:                             ║
║   {Show 5 most relevant commands based on preferences}      ║
║                                                              ║
║   Or just describe what you need in plain English.          ║
║   The CMO will assign the right team automatically.         ║
║                                                              ║
║   Visuals: {tool} | Tracking: {level}                       ║
║                                                              ║
║   Developed by 10x.in                                        ║
╚══════════════════════════════════════════════════════════════╝
```

**Personalized command suggestions based on preferences:**

| Business Type | Recommended Commands |
|---------------|---------------------|
| SaaS | `/campaign`, `/content`, `/seo`, `/funnel`, `/ads` |
| E-commerce | `/campaign`, `/ads`, `/social`, `/email`, `/funnel` |
| Agency | `/strategy`, `/research`, `/campaign`, `/brand`, `/report` |
| Local Business | `/seo`, `/social`, `/community`, `/brand`, `/track` |
| Creator | `/content`, `/social`, `/email`, `/brand`, `/community` |
| Startup | `/strategy`, `/research`, `/campaign`, `/content`, `/ads` |
| Enterprise | `/strategy`, `/brand`, `/campaign`, `/research`, `/audit` |

If the Handle MCP is not yet connected, add a one-line nudge: "Tip: run `/connect-handle` to plug in your live tools (publishing, deployment, analytics, CRM)."

---

## Re-Running Setup

### /setup (when already initialized)

```
AskUserQuestion({
  questions: [{
    question: "10X Vibe Marketer is already set up. What would you like to do?",
    header: "Setup",
    options: [
      { label: "Check status", description: "View current configuration and connection health" },
      { label: "Change preferences", description: "Re-run the wizard to update your business type, focus, style, visuals, tracking" },
      { label: "Reconnect Handle MCP", description: "Re-check or re-connect your Handle MCP via /connect-handle" },
      { label: "Re-run full setup", description: "Re-run the wizard and recreate folders" }
    ],
    multiSelect: false
  }]
})
```

### /setup --preferences

Re-run ONLY the wizard (Phase 1). Updates `user-preferences.json` (project root). No folders or logs are recreated.

### /setup --force

Re-run everything: wizard + Handle MCP check + folder creation + log.

### /setup --status

Show current configuration:
- Read `.claude/setup.log` and `user-preferences.json` (project root)
- Read `.mcp.json` to report which handle(s) are configured (`handle` / `handle-<slug>` — there may be several, one per brand)
- Display all settings as a formatted dashboard
- Highlight any issues (Handle MCP not connected, missing core files, etc.)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "NOT_INITIALIZED" keeps appearing | Delete `.claude/setup.log` and run `/setup` again |
| Handle MCP not connected | Run `/connect-handle` (needs your Handle URL + PATv1), or load the `ai-marketer` skill |
| Handle tools not appearing | Confirm the handle server(s) (`handle` / `handle-<slug>`) exist in `.mcp.json` and each PATv1 token is valid; restart Claude Code to reload MCP servers. Run `node scripts/connect-handle.mjs --list` to see connected handles |
| Skills not discovered | Verify `.claude/skills/` directory exists with SKILL.md files |
| No data persistence | Without a Handle MCP, agents use file-based tracking under `output/` — this is expected and fully functional |
| Want to change preferences | Run `/setup --preferences` anytime |

---

*Developed by 10x.in*
