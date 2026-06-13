---
description: "Create Mermaid diagram visuals"
---

# /visualize - Create Visual Diagrams

Create visual strategy maps, flowcharts, org charts, customer journey maps, and diagrams as **Mermaid** (rendered in markdown). If the Handle MCP exposes a visual/design tool, prefer it. An expanded visualization-focused companion to `/report`.

## Instructions

When the user runs `/visualize`, follow these steps:

### Step 1: Determine Visualization Type

If the user provided an argument (e.g., `/visualize funnel`), skip to Step 2 with that selection.

Otherwise, use `AskUserQuestion` to present options:

```
AskUserQuestion({
  questions: [{
    question: "What type of visual do you want to create?",
    header: "Visual Canvas",
    options: [
      { label: "Strategy Map", description: "Visual map of your marketing strategy — channels, tactics, and connections" },
      { label: "Funnel Diagram", description: "Conversion funnel with stages, metrics, and drop-off points" },
      { label: "Customer Journey Map", description: "End-to-end customer experience across touchpoints and emotions" },
      { label: "Campaign Flowchart", description: "Visual workflow of campaign execution — phases, tasks, dependencies" },
      { label: "Org Chart", description: "Marketing team or agent department structure visualization" },
      { label: "Competitive Landscape", description: "Positioning map showing you vs. competitors on key dimensions" },
      { label: "Content Map", description: "Visual content ecosystem — pillar pages, clusters, and internal linking" },
      { label: "Channel Mix Diagram", description: "Visual breakdown of marketing channels with budget and performance" },
      { label: "Mind Map", description: "Brainstorm and organize ideas visually around a central theme" },
      { label: "Custom Diagram", description: "Describe any custom diagram and we'll create it" }
    ],
    multiSelect: false
  }]
})
```

### Step 2: Argument Mapping

| Argument | Visualization Type |
|----------|--------------------|
| `strategy` or `strategy-map` | Strategy Map |
| `funnel` or `conversion` | Funnel Diagram |
| `journey` or `customer-journey` | Customer Journey Map |
| `flowchart` or `flow` or `campaign` | Campaign Flowchart |
| `org` or `org-chart` or `team` | Org Chart |
| `competitive` or `landscape` or `positioning` | Competitive Landscape |
| `content-map` or `cluster` or `topic` | Content Map |
| `channels` or `channel-mix` | Channel Mix Diagram |
| `mindmap` or `brainstorm` | Mind Map |
| `custom` | Custom Diagram |

### Step 3: Output Format

Visuals are rendered as **Mermaid** diagrams in markdown — no local tooling required. If the Handle MCP exposes a visual/design tool (discover first), offer to render with it for a richer asset and capture the returned URL.

### Step 4: Gather Context

Use `AskUserQuestion` to collect visualization data:

```
AskUserQuestion({
  questions: [{
    question: "What data or context should this visual include? (Provide details, or reference an existing output file.)",
    header: "Visual Content",
    allowFreeText: true
  }]
})
```

**Check for existing data sources:**

Scan `output/` directories for relevant files that can feed into the visualization:
- `output/strategies/` — Strategy documents with data to visualize
- `output/reports/` — Reports with metrics and findings
- `output/campaigns/` — Campaign structures and phases
- `output/content/` — Content inventories and calendars

### Step 5: Generate the Visual

Invoke the `10x-visualizer` skill. Generate the appropriate Mermaid diagram type:

| Visualization | Mermaid Type |
|---------------|-------------|
| Strategy Map | `flowchart` or `mindmap` |
| Funnel Diagram | `flowchart TD` |
| Customer Journey | `journey` |
| Campaign Flowchart | `flowchart LR` |
| Org Chart | `flowchart TD` |
| Competitive Landscape | `quadrantChart` |
| Content Map | `mindmap` |
| Channel Mix | `pie` or `flowchart` |
| Mind Map | `mindmap` |

Save the Mermaid markdown to `output/visuals/{diagram-type}/YYYY-MM-DD-{description}.md`.

### Step 6: Present and Refine

1. Display the visual inline (Mermaid renders in markdown viewers).
2. If a Handle MCP visual tool was used, provide the returned asset URL/ID.
3. Offer refinement options:

```
AskUserQuestion({
  questions: [{
    question: "How does the visual look? Any changes needed?",
    header: "Refinement",
    options: [
      { label: "Looks great!", description: "No changes needed — save and deliver" },
      { label: "Add more detail", description: "Include additional data points or sections" },
      { label: "Simplify it", description: "Remove clutter, focus on key elements" },
      { label: "Change the layout", description: "Rearrange the structure or flow direction" },
      { label: "Different style", description: "Change colors, sizing, or visual theme" },
      { label: "Start over", description: "Try a different diagram type entirely" }
    ],
    multiSelect: false
  }]
})
```

### Examples

- `/visualize` -- Show the visualization menu
- `/visualize funnel` -- Create a funnel diagram
- `/visualize strategy` -- Create a strategy map
- `/visualize journey` -- Create a customer journey map
- `/visualize flowchart` -- Create a campaign flowchart
- `/visualize org` -- Create an org chart
- `/visualize competitive` -- Create a competitive landscape map
- `/visualize mindmap` -- Create a mind map

---

*Developed by 10x.in*
