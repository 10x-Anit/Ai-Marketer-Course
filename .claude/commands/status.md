---
description: "Quick status check"
---

# /status - Quick Status Check

Quick status check for the 10X Vibe Marketer system. Shows current campaign status, active tasks, recent outputs, and system health at a glance.

## Instructions

When the user runs `/status`, follow these steps immediately (no menu needed):

### Step 1: Scan System Health

Check the following components:

**1. Skill Files:**
Verify these exist:
- `.claude/skills/10x-orchestrator/SKILL.md`
- `.claude/skills/10x-campaigns/SKILL.md`
- `.claude/skills/10x-visualizer/SKILL.md`
- `.claude/skills/10x-setup/SKILL.md`

**2. Command Files:**
Verify these exist:
- `.claude/commands/campaign.md`
- `.claude/commands/audit.md`
- `.claude/commands/report.md`
- `.claude/commands/setup.md`
- `.claude/commands/seo.md`
- `.claude/commands/content.md`
- `.claude/commands/social.md`
- `.claude/commands/email.md`
- `.claude/commands/ads.md`
- `.claude/commands/brand.md`
- `.claude/commands/funnel.md`
- `.claude/commands/outreach.md`
- `.claude/commands/research.md`
- `.claude/commands/strategy.md`
- `.claude/commands/community.md`
- `.claude/commands/copy.md`
- `.claude/commands/track.md`
- `.claude/commands/visualize.md`
- `.claude/commands/status.md`
- `.claude/commands/ai-marketer.md`
- `.claude/commands/connect-handle.md`
- `.claude/commands/help-10x.md`

**3. Resource Files:**
Check for:
- `resources/brand-kit/brand-voice.md`
- `resources/templates/` directory with template files

**4. Output Directories:**
Check for:
- `output/campaigns/`
- `output/content/`
- `output/reports/`
- `output/strategies/`
- `output/visuals/`

**5. Integrations:**
Check `.mcp.json` for configured MCP servers — most importantly the handle server(s) (`handle` / `handle-<slug>`, one per brand). Report how many handles are connected and their names. Note any other MCP servers the user added.

### Handle MCP Health
- Check whether `.mcp.json` contains a `handle` server (the data + tool backend).
- If present and loaded, confirm its tools are discoverable (enumerate `mcp__handle__*`); report a one-line capability summary (publish / deploy / read / notify counts).
- If present but no tools resolve, the PAT or URL may be wrong — suggest `/connect-handle` to reconnect.
- If absent: show "Handle MCP: Not connected — run `/connect-handle`. Running in advisory mode (drafts + files only)."

### Step 2: Scan Recent Activity

Use `Glob` to find the 10 most recently modified files in the `output/` directory tree. For each file, read the first line to get the title.

### Step 3: Check Active Campaigns

Scan `output/campaigns/` for directories. For each campaign directory, check for a status or progress file.

### Step 4: Display Status Dashboard

Present the dashboard:

```
============================================================
  10X VIBE MARKETER — STATUS
  [current date and time]
============================================================

  SYSTEM HEALTH
  ------------------------------------------------
  Skills:     [X/4] loaded     [checkmark or X for each]
  Commands:   [X/21] available [checkmark or X for each]
  Resources:  [checkmark] Brand kit found / [X] Brand kit missing
  Output dirs:[checkmark] Ready / [X] Run /setup first
  Handle MCP: [checkmark] Connected (N tools) / [X] Not connected (advisory mode)

  RECENT ACTIVITY (last 10 outputs)
  ------------------------------------------------
  [date] [file-type] [title/filename]
  [date] [file-type] [title/filename]
  [date] [file-type] [title/filename]
  ...
  (or "No outputs yet — start with /campaign or describe what you need")

  ACTIVE CAMPAIGNS
  ------------------------------------------------
  [campaign-name] — [phase/status]
  ...
  (or "No active campaigns")

  QUICK ACTIONS
  ------------------------------------------------
  /campaign    Launch a campaign
  /audit       Run an audit
  /content     Create content
  /help-10x    See all commands and capabilities

============================================================
  10X Vibe Marketer — Developed by 10x.in
============================================================
```

### Step 5: Handle Arguments

If the user runs `/status` with an argument:

| Argument | Action |
|----------|--------|
| `health` or `system` | Show only system health section |
| `recent` or `activity` | Show only recent activity |
| `campaigns` | Show only active campaigns |
| `full` or `verbose` | Show expanded status with file sizes and full paths |

### Step 6: Offer Quick Actions

After displaying status, if there are issues (missing skills, no output dirs), suggest:
- `/setup` to fix configuration issues
- `/campaign` to get started with a campaign
- `/help-10x` to see the full command guide

### Examples

- `/status` -- Full status dashboard
- `/status health` -- System health check only
- `/status recent` -- Recent activity only
- `/status campaigns` -- Active campaigns only

---

*Developed by 10x.in*
