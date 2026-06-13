---
description: "First-time setup and configuration"
---

# /setup - First-Time Setup & Interactive Wizard

Run first-time setup for the AI Marketer. There is **no local backend to install** — no database, no Docker, no npm. Setup is a short interactive wizard that records your preferences and makes sure your Handle MCP is connected.

## Instructions

When the user runs `/setup`, invoke the `10x-setup` skill.

### First Run (Not Initialized)

**Step 1: Interactive Wizard** — Ask the user their preferences (every question uses AskUserQuestion):
1. Business type (SaaS, E-commerce, Agency, Local Business, Creator, Startup, Enterprise)
2. Marketing focus areas (multi-select: SEO, Content, Social, Ads, Email, Branding, Funnel, Research)
3. Campaign style (Product launches, Content-driven, Lead gen, Brand awareness, E-commerce, Community)
4. Visuals (Mermaid diagrams or Text-only) and tracking level (Full, Minimal, Off)

All preferences saved to `user-preferences.json` (project root).

**Step 2: Connect the Handle MCP(s)** — This is the data + tool backend. If `.mcp.json` has no handle server (named `handle` or `handle-<slug>`), point the user to `/connect-handle` (or the `ai-marketer` skill) to wire a Handle MCP URL + PATv1. Each handle exposes the full 10x MCP surface (~149 tools: pages, slugs, publish, deploy, data, …) for one brand, and the user can connect **multiple handles** (one per brand). Without any handle, the agency still works in advisory mode (drafts + files only).

**Step 3: Initialize** — Create the `output/` directory structure for deliverables and tracking, write `.claude/setup.log`, then display a personalized welcome with recommended commands for the chosen business type.

### If Invoked with Arguments

- `/setup --force` — Re-run wizard + initialization even if already initialized
- `/setup --preferences` — Re-run wizard only
- `/setup --status` — Show current configuration + whether the Handle MCP is connected

### Important Notes

- Nothing is installed locally. The Handle MCP provides the live data and tools.
- The only offline fallback is simple files under `output/` and `knowledge/`.
- Preferences can be changed anytime via `/setup --preferences` and are read by all agents.

---

*Developed by 10x.in*
