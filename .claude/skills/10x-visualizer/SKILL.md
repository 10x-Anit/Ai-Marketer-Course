---
name: 10x-visualizer
description: Generate visual marketing deliverables — strategy boards, funnel diagrams, flowcharts, journey maps, dashboards, and more — as Mermaid diagrams and structured markdown saved under output/visuals/. Each department agent creates visuals for their own domain. Invoke with /report.
---

# 10X Visualizer — Mermaid + Structured Markdown

## Overview

The 10X Visualizer skill generates professional visual deliverables for marketing strategy as **Mermaid diagrams embedded in markdown** plus **clean markdown tables and ASCII** where a diagram doesn't fit. Every visual — strategy boards, funnel diagrams, flowcharts, journey maps, dashboards — is plain text the agent writes directly into a markdown file under `output/visuals/`. Nothing is installed; nothing is exported through a CLI.

**There is no SDK, no npm install, no `node_modules/`, no `.tldr` files, and no canvas tool.** Visuals are portable, diff-friendly, and render anywhere markdown renders (GitHub, docs, chat, most editors).

**If the Handle MCP exposes a design/visual tool, prefer it** for deliverable-quality imagery — discover it from `.mcp.json`, classify it as a `design` capability, and use it. When no such tool is available (the common case), produce Mermaid + markdown as described here. This is also the offline fallback.

**Each department agent creates its own visuals.** There is no separate "visualizer agent." The Strategy Planner creates strategy boards. The Funnel CRO Specialist creates funnel diagrams. The Content Strategist creates content calendars. Every agent owns the visuals for their domain.

---

## How a Visual Is Produced

```
Agent decides a visual would help
  -> If Handle MCP exposes a design/visual tool -> use it (preferred)
  -> Else -> write a Mermaid diagram (or markdown table/ASCII) into a .md file
            under output/visuals/{category}/{name}-{date}.md
  -> Reference that file (and embed the diagram) in the deliverable
```

Steps for the Mermaid/markdown path:
1. Choose the right diagram type for the data (see "Choosing a Diagram Type").
2. Write the Mermaid block (or a markdown table / ASCII layout) directly.
3. Save it to `output/visuals/{category}/{name}-{date}.md` with a short title and caption.
4. Embed or link the visual in any markdown report the agent produces.

No setup, no verification step, no export command.

---

## Choosing a Diagram Type

| Need | Use |
|------|-----|
| Process / workflow / campaign execution | Mermaid `flowchart` |
| Conversion funnel with stage metrics | Mermaid `flowchart` (stacked) or a markdown funnel table |
| Customer journey across phases | Mermaid `journey` (or flowchart with phase subgraphs) |
| Multi-step interaction / handoff | Mermaid `sequenceDiagram` |
| Timeline / campaign schedule | Mermaid `gantt` |
| Topic clusters / brainstorm / brand architecture | Mermaid `mindmap` |
| Distribution / share-of-mix | Mermaid `pie` |
| Comparison, RACI, status board, calendar grid | Markdown table |
| Quick spatial sketch when nothing else fits | ASCII layout in a fenced block |

When in doubt, a clean markdown table beats a forced diagram.

---

## Mermaid Building Blocks

### Flowchart (processes, funnels, campaign flows)

```mermaid
flowchart TD
    A([Start: Visitor lands]):::start --> B[Reads landing page]
    B --> C{Signs up?}
    C -- Yes --> D[Lead captured]:::good
    C -- No --> E[Retargeting ad]:::warn
    E --> B
    D --> F([Customer]):::good

    classDef start fill:#4A90D9,stroke:#333,color:#fff
    classDef good fill:#27AE60,stroke:#333,color:#fff
    classDef warn fill:#F39C12,stroke:#333,color:#fff
```

- `TD` top-down, `LR` left-right.
- `[ ]` process, `( )` rounded, `([ ])` stadium (start/end), `{ }` decision, `[( )]` data store.
- Use `classDef` + `:::class` for color conventions (see "Color Conventions").
- `subgraph Name ... end` groups phases (Planning / Execution / Measurement).

### Funnel (conversion stages with metrics)

A funnel is a stacked flowchart with a metric in each node:

```mermaid
flowchart TD
    S1[Visitors: 50,000]:::s1 --> S2[Leads: 5,000 — 10%]:::s2
    S2 --> S3[MQLs: 1,500 — 30%]:::s3
    S3 --> S4[SQLs: 500 — 33%]:::s4
    S4 --> S5[Customers: 100 — 20%]:::s5

    classDef s1 fill:#AED6F1,stroke:#333
    classDef s2 fill:#5DADE2,stroke:#333,color:#fff
    classDef s3 fill:#A569BD,stroke:#333,color:#fff
    classDef s4 fill:#E67E22,stroke:#333,color:#fff
    classDef s5 fill:#27AE60,stroke:#333,color:#fff
```

Or, when conversion rates matter more than shape, a markdown table:

| Stage | Count | Conversion | Drop-off |
|-------|-------|-----------|----------|
| Visitors | 50,000 | — | — |
| Leads | 5,000 | 10% | 45,000 |
| MQLs | 1,500 | 30% | 3,500 |
| SQLs | 500 | 33% | 1,000 |
| Customers | 100 | 20% | 400 |

### Customer Journey

```mermaid
journey
    title Awareness to Advocacy
    section Awareness
      Sees social ad: 3: Prospect
      Reads blog post: 4: Prospect
    section Consideration
      Compares options: 2: Prospect
      Books demo: 4: Lead
    section Decision
      Signs up: 5: Customer
    section Advocacy
      Refers a friend: 5: Customer
```

### Sequence (handoffs, automations)

```mermaid
sequenceDiagram
    participant U as User
    participant E as Email Platform
    participant C as CRM
    U->>E: Submits form
    E->>C: Create contact
    C-->>E: Trigger welcome sequence
    E->>U: Day 0 welcome email
    E->>U: Day 3 value email
```

### Gantt (timelines)

```mermaid
gantt
    title Q1 Product Launch
    dateFormat YYYY-MM-DD
    section Research
      Competitor analysis :a1, 2026-01-05, 7d
    section Content
      Landing page        :a2, after a1, 5d
      Email sequence      :a3, after a1, 5d
    section Launch
      Go-live             :milestone, 2026-02-01, 0d
```

### Mind Map (clusters, brand architecture)

```mermaid
mindmap
  root((Brand))
    Voice
      Confident
      Warm
    Audiences
      SMB owners
      Marketers
    Channels
      SEO
      Social
      Email
```

### Pie (distribution)

```mermaid
pie title Channel Mix
    "Organic" : 40
    "Paid" : 25
    "Email" : 20
    "Social" : 15
```

---

## Supported Visual Types (by domain)

### 1. Strategy Planning Boards
**Created by:** Strategy Planner. Use a `flowchart` with `subgraph`s per strategic category, or a `mindmap` for positioning/architecture. Use markdown tables for SWOT and 2x2 positioning. Color: blue = current state, green = targets, red = risks, yellow = opportunities.

### 2. Campaign Flowcharts & Workflows
**Created by:** Strategy Planner, Email Marketer, Content Strategist. `flowchart` with stadium start/end, decision diamonds, labeled Yes/No edges, and `subgraph`s grouping phases (Planning / Execution / Measurement).

### 3. Funnel Diagrams with Metrics
**Created by:** Funnel CRO Specialist. Stacked `flowchart` (widest concept at top) with the metric in each node, or the funnel markdown table above for precise conversion/drop-off figures.

### 4. Org Charts / Agent Responsibility Maps
**Created by:** Strategy Planner (agent maps), any agent for team hierarchies. `flowchart TD` with parent→child edges, or a RACI markdown table.

### 5. Customer Journey Maps
**Created by:** Funnel CRO Specialist, Content Strategist. Mermaid `journey` for the emotion-scored arc, or a phase table (Awareness → Advocacy) with touchpoints, pain points, and opportunities per phase.

### 6. Activity Tracking Dashboards
**Created by:** Strategy Planner, any agent tracking work. A three-column markdown table (To Do / In Progress / Done) plus a KPI table. Use ✅ / 🚧 / ⛔ status markers.

### 7. Performance Comparison Visuals
**Created by:** Research Analyst, Funnel CRO Specialist. Side-by-side markdown comparison table (Before/After or A/B) with a Delta column, plus a `pie` or bar-style table where useful.

### 8. Content Calendar Visualizations
**Created by:** Content Strategist, Social Media Manager. Markdown grid table (rows = channels, columns = days/weeks), color/emoji-coded by content type, or a `gantt` for campaign timelines.

### 9. Competitive Positioning Maps
**Created by:** Research Analyst, Brand Creative Director. A 2x2 markdown table (or a labeled quadrant in ASCII) plotting brands across two dimensions, plus a feature-comparison table.

### 10. What Works / What Doesn't Boards
**Created by:** Strategy Planner, any agent reviewing results. Three markdown sections (What Worked / What Didn't / Next Experiments) with bullet items; mark high-impact items with ⭐.

---

## Integration with Department Agents

Every agent creates visuals for its own domain.

| Agent | Visual Responsibilities | Output Folders |
|-------|------------------------|----------------|
| **Strategy Planner** | Strategy boards, OKR maps, campaign flowcharts, agent responsibility maps, tracking & experiment boards | `strategy-maps/`, `campaign-flows/`, `dashboards/` |
| **Research Analyst** | Competitive positioning, market landscape, performance comparisons | `strategy-maps/`, `reports/` |
| **Funnel CRO Specialist** | Funnel diagrams, A/B flow charts, customer journey maps | `funnel-diagrams/`, `journey-maps/` |
| **Content Strategist** | Content calendars, topic cluster mind maps, distribution flows | `content-calendars/`, `campaign-flows/` |
| **Email Marketer** | Email automation sequence/flow diagrams, segmentation maps | `campaign-flows/` |
| **Social Media Manager** | Multi-platform distribution flows, posting calendars | `campaign-flows/`, `content-calendars/` |
| **SEO Specialist** | Site architecture flowcharts, keyword cluster mind maps, internal-link maps | `strategy-maps/`, `reports/` |
| **Brand Creative Director** | Brand positioning maps, brand architecture mind maps | `strategy-maps/` |

### How an Agent Creates a Visual
1. If the Handle MCP exposes a design/visual tool, call it (preferred).
2. Otherwise pick the diagram type (table above), write the Mermaid block or markdown table.
3. Save it as `output/visuals/{category}/{name}-{date}.md` with a title and one-line caption.
4. Embed or link it in the deliverable.

---

## Output Location

All visual outputs are markdown files saved to:

```
output/
  visuals/
    strategy-maps/           # Positioning, landscape, channel maps, OKR boards
    funnel-diagrams/         # Conversion and journey funnels
    campaign-flows/          # Campaign execution flowcharts, automation flows
    journey-maps/            # Customer journey visualizations
    dashboards/              # Activity tracking, KPI dashboards, status boards
    reports/                 # Performance comparisons, benchmark visuals
    content-calendars/       # Editorial calendars, posting schedules
    competitive/             # Positioning maps, market landscapes
    experiments/             # What-works/what-doesn't boards, retrospectives
```

**Naming Convention:** `{type}-{campaign-or-context}-{date}.md`

Examples:
- `funnel-saas-launch-2026-06-11.md`
- `strategy-map-competitor-analysis-2026-06-11.md`
- `journey-onboarding-2026-06-11.md`

Each file contains the Mermaid diagram (and/or tables) plus a short title and caption so it stands alone as a deliverable.

---

## Color Conventions (Mermaid `classDef`)

- **Blue** (`#4A90D9`, `#5DADE2`) — Primary elements, current state, informational.
- **Green** (`#27AE60`) — Positive outcomes, completed, targets, growth.
- **Red** (`#E74C3C`) — Negative outcomes, risks, blockers, drop-off.
- **Yellow / Orange** (`#F39C12`, `#E67E22`) — Warnings, decisions, in-progress, email/CRM.
- **Violet** (`#A569BD`) — Creative/brand elements, mid-funnel stages.
- **Grey** (`#95A5A6`) — Inactive, to-do, background.

Define once per diagram with `classDef name fill:#hex,stroke:#333,color:#fff` and apply with `:::name`.

---

## Layout Best Practices

- Keep diagrams to one clear idea; split complex flows into multiple diagrams.
- Prefer `TD` for funnels/journeys/org charts, `LR` for pipelines/timelines.
- Use `subgraph` to group phases; label every decision edge (Yes/No).
- Put a one-line title and caption above each diagram so the file reads on its own.
- When a diagram would be cramped or imprecise, use a markdown table instead — clarity over decoration.

---

## Usage

```
/report                          # Generate a visual report of recent outputs
/report funnel                   # Generate a funnel diagram (Mermaid + metrics table)
/report strategy-map             # Generate a strategy map / mind map
/report campaign-flow            # Generate a campaign flowchart
/report journey-map              # Generate a customer journey map
/report dashboard                # Generate an activity tracking dashboard (tables)
/report competitive              # Generate a competitive positioning map
/report calendar                 # Generate a content calendar (grid table or Gantt)
/report experiments              # Generate a what-works/what-doesn't board
```

---

*Developed by 10x.in*
