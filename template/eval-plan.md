# Eval Plan: {{feature / model}}

## Goal
The product decision this eval supports.

## Dataset
- Source, size, construction method.
- Train/val/test splits — frozen and versioned.
- Known biases or gaps.

## Metrics
- **Primary** — the one number that decides ship/no-ship.
- **Secondary** — quality, safety, cost, latency.
- **Guardrails** — regressions to block.

## Baselines
- Dumb baseline (e.g. majority class, retrieval-only).
- Current production system (if any).

## Harness
How runs are executed, logged, and compared. Seeds, configs, model versions.

## Acceptance thresholds
Minimum primary metric to ship. Maximum guardrail regression allowed.

## Review cadence
Who reviews eval results, how often, and what triggers a re-run.
