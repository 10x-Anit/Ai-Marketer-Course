# AI Marketer — project guide

This repository is a **Claude Code plugin** that turns Claude into an **AI Native Growth Consultant**. It bundles three engines plus a connection to the user's live tools via a **Handle MCP**.

## Front door

The **`ai-marketer`** skill (`.claude/skills/ai-marketer/SKILL.md`) is the entry point for any end-to-end growth engagement. It:
1. Connects the **Handle MCP** (STEP 0) — asks for a URL + PATv1, runs `scripts/connect-handle.mjs` to write a remote HTTP MCP into `.mcp.json` with `Authorization: Bearer <PAT>`.
2. **Discovers** the handle's tools (STEP 1) — never assume a tool exists; enumerate `mcp__handle__*` and classify (publish / deploy / read / notify).
3. Ensures the agency is configured via `10x-setup` / `user-preferences.json` (STEP 2).
4. **Routes** the request to the right engine and closes the loop with live actions (STEP 3).

## The three engines

- **Marketing agency** — `10x-orchestrator` is the CMO brain; it spawns 40+ agents in `.claude/agents/`. Supporting skills: `10x-campaigns`, `10x-research`, `10x-visualizer`, `10x-setup`. It auto-discovers any MCP in `.mcp.json` (see `.claude/skills/10x-orchestrator/references/integrations.md`).
- **Openanalyst design** — `skills/openanalyst/` (note: at repo root, not under `.claude/`). Anti-AI-slop landing pages, audits, redesigns, design extraction. Demo site in `site/`, docs in `docs/`.
- **Vibe teammate** — `pm` agent and the `analyse` / `data-analyst` / `developer` / `ml-engineer` / `writer` skills.

## Conventions

- **Skills live in two places**: `.claude/skills/` (everything) and `skills/openanalyst/` (the design skill, kept at root for standalone packaging). `plugin.json` lists both via `"skills": ["./.claude/skills", "./skills"]`.
- **Agents**: `.claude/agents/`. The general data analyst is `vibe-data-analyst` (renamed to avoid colliding with the marketing `data-analyst`).
- **Secrets**: the Handle MCP PATv1 lives **only** in `.mcp.json`, which is git-ignored. Never write a PAT into chat, deliverables, tracking files, or memory.
- **Deliverables** go in `output/` (created by `/setup`). **Live actions** go through the `handle` MCP. Always distinguish "produced" from "went live".
- **Brand voice** comes from `user-preferences.json` and `resources/brand-kit/` — keep marketing, design, and writing consistent.
- **No local backend.** There is no database, no Docker, no TLDraw/npm, no Python research scripts. The Handle MCP is the sole data/tool backend; the only offline fallback is simple files under `output/` and `knowledge/*.jsonl`. Research uses built-in WebSearch/WebFetch (+ any handle research tool); visuals are **Mermaid**/markdown (+ any handle visual tool).
- This is a Claude Code plugin. The OpenCode/Codex mirrors and the legacy local DB/Docker/TLDraw/research stack from the source repos were intentionally not bundled.

## Common entry points

- `/ai-marketer <goal>` — full engagement. `/connect-handle` — wire the Handle MCP.
- `/setup` — agency wizard. `/campaign`, `/seo`, `/content`, `/social`, `/ads`, `/funnel`, `/brand`, `/research`, `/strategy` — marketing.
- `/pm`, `/data`, `/dev`, `/ml`, `/write`, `/analyse`, `/vibe` — teammate.
- Ask the agent for a UI to trigger **Openanalyst**; `openanalyst audit|redesign|study <target>` for its verbs.
