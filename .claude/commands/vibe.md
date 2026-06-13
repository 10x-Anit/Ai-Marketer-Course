---
description: Route a task to the right 10x Vibe Agent skill(s) automatically
argument-hint: [what you want done]
---

Route this task to the best 10x Vibe Agent skill(s): $ARGUMENTS

Pick from: `analyse`, `data-analyst`, `developer`, `ml-engineer`, `writer`, `pm`.

Rules:
- If the task spans multiple domains, chain skills in order (e.g. data-analyst → writer for an insights memo).
- State which skill(s) you're using and why, in one line.
- Execute, then return the deliverable in the skill's standard output format.
- If the task is ambiguous, ask one targeted clarifying question before running.
