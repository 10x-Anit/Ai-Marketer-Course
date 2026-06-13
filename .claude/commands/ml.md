---
description: ML/AI engineering — training, evals, RAG, agents, deployment
argument-hint: [task]
---

Invoke the `ml-engineer` skill for: $ARGUMENTS

Workflow:
1. Frame: task type, success metric, constraint (latency/cost/accuracy).
2. Baseline before complexity.
3. Data quality + leakage checks.
4. Iterate against a frozen eval set.
5. Productionize with reproducibility + monitoring.

LLM order: prompt → RAG → fine-tune. Evals are the product.
