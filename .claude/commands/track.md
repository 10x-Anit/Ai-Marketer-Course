---
description: "View activity tracking and metrics"
---

# /track - Activity Tracking

View campaign status, agent outputs, recent deliverables, and performance metrics. Reads from output/tracking/ and output/ directories for a comprehensive activity overview.

## Instructions

### Handle-MCP tracking (when connected)

If the Handle MCP exposes data/analytics tools (discover them first — never assume), use them to pull richer, live tracking: recent activity, active campaigns, channel performance, proven/failed tactics, and weekly performance. Cite the handle tool you used as the source. **If more than one handle is connected** (`handle` / `handle-<slug>`), metrics are per-brand — pull from the handle that matches the active brand, or ask which handle to report on, and label results by handle.

### File-based tracking (default / offline fallback)

When no Handle MCP data tool is available, read the local files:

- **Recent activity & deliverables** — `output/tracking/activity-log.md` and the `output/` subfolders
- **Campaign status** — `output/tracking/campaigns/`
- **Channel / content-type performance** — `output/tracking/performance/`
- **Learnings** — `knowledge/learnings.jsonl` (and `output/tracking/learnings/`)
- **Weekly summary** — `output/tracking/metrics/weekly-summary.md`

**Content Quality:**
```sql
SELECT * FROM v_content_by_quality LIMIT 10;
```

If the database is unavailable, fall back to scanning `output/tracking/` files (existing behavior below).

When the user runs `/track`, follow these steps:

### Step 1: Determine Tracking View

If the user provided an argument (e.g., `/track campaigns`), skip to Step 2 with that selection.

Otherwise, use `AskUserQuestion` to present options:

```
AskUserQuestion({
  questions: [{
    question: "What would you like to track?",
    header: "Activity Tracking",
    options: [
      { label: "Recent Activity", description: "See all recent agent outputs, deliverables, and completed tasks" },
      { label: "Campaign Status", description: "View progress on active campaigns — phases, completion, next steps" },
      { label: "Content Outputs", description: "Browse all generated content — blog posts, emails, social posts, ad copy" },
      { label: "Reports & Audits", description: "View all generated reports, audits, and research findings" },
      { label: "Strategy Documents", description: "Browse all strategy docs — plans, roadmaps, brand guides, funnel maps" },
      { label: "Visual Assets", description: "View all generated visuals — diagrams, charts, maps" },
      { label: "Performance Metrics", description: "Review KPIs and performance data across campaigns" },
      { label: "Full Dashboard", description: "Complete overview of everything — all outputs, all campaigns, all metrics" }
    ],
    multiSelect: false
  }]
})
```

### Step 2: Argument Mapping

| Argument | Task Type |
|----------|-----------|
| `recent` or `activity` or `latest` | Recent Activity |
| `campaigns` or `campaign` | Campaign Status |
| `content` or `outputs` | Content Outputs |
| `reports` or `audits` | Reports & Audits |
| `strategy` or `strategies` | Strategy Documents |
| `visuals` or `diagrams` | Visual Assets |
| `metrics` or `performance` or `kpis` | Performance Metrics |
| `all` or `dashboard` or `full` | Full Dashboard |

### Step 3: Scan Output Directories

Read the relevant output directories based on the selected view:

**Directory mapping:**

| View | Directories to Scan |
|------|---------------------|
| Recent Activity | All `output/` subdirectories, sorted by date |
| Campaign Status | `output/campaigns/` |
| Content Outputs | `output/content/` and all subdirectories |
| Reports & Audits | `output/reports/` and all subdirectories |
| Strategy Documents | `output/strategies/` |
| Visual Assets | `output/visuals/` and all subdirectories |
| Performance Metrics | `output/reports/analytics/`, `output/logs/` |
| Full Dashboard | All of the above |

**Scan process:**

1. Use `Glob` to find all files in the target directories.
2. Sort by modification date (most recent first).
3. Read the first few lines of each file to extract titles and summaries.
4. Group by type and date.

### Step 4: Present Activity Dashboard

Display the results in a structured format:

```
============================================
  10X ACTIVITY TRACKER
  Last updated: [current date/time]
============================================

  RECENT DELIVERABLES (last 7 days)
  ------------------------------------------------
  [date] [type] [title] — [file path]
  [date] [type] [title] — [file path]
  ...

  ACTIVE CAMPAIGNS
  ------------------------------------------------
  [campaign name] — Phase [X] of [Y] — [status]
  ...

  OUTPUT SUMMARY
  ------------------------------------------------
  Content pieces: [count]
  Reports: [count]
  Strategies: [count]
  Visuals: [count]

============================================
```

### Step 5: Offer Actions

After presenting the tracking view, offer follow-up actions:

```
AskUserQuestion({
  questions: [{
    question: "What would you like to do next?",
    header: "Next Action",
    options: [
      { label: "Open a deliverable", description: "Read the full contents of a specific output file" },
      { label: "Continue a campaign", description: "Resume work on an active campaign" },
      { label: "Generate a report", description: "Create a visual report from the tracked data" },
      { label: "Start something new", description: "Launch a new campaign, audit, or content project" },
      { label: "Nothing — just checking", description: "All good, just wanted to see the status" }
    ],
    multiSelect: false
  }]
})
```

If the user selects:
- **Open a deliverable**: Read and display the selected file.
- **Continue a campaign**: Route to `/campaign` with the active campaign context.
- **Generate a report**: Route to `/report dashboard` with the tracked data.
- **Start something new**: Ask what they want to do and route accordingly.

### Step 6: Handle Empty State

If no output files are found:

```
============================================
  10X ACTIVITY TRACKER
============================================

  No deliverables found yet!

  Get started by:
    /campaign    — Launch a marketing campaign
    /audit       — Run a marketing audit
    /content     — Create content
    /strategy    — Build a strategy

  Or just describe what you need in plain English.

============================================
```

### Examples

- `/track` -- Show the tracking menu
- `/track recent` -- Show all recent activity
- `/track campaigns` -- Show campaign status
- `/track content` -- Browse content outputs
- `/track reports` -- Browse reports and audits
- `/track all` -- Full activity dashboard

---

*Developed by 10x.in*
