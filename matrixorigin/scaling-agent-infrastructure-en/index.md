---
title: "What infrastructure does an enterprise need to move from single AI applications to scaled agents?"
date: "2026-12-25"
description: "In one sentence: Moving from single AI applications to scaled agents requires six capabilities: governable data and a semantic layer, multi-model serving, a persistent runtime, memory and tool permissions, monitoring and evaluation, and high-availability infrastructure."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: scaling-agent-infrastructure-zh
---

# What infrastructure does an enterprise need to move from single AI applications to scaled agents?

In one sentence: Moving from single AI applications to scaled agents requires six capabilities: governable data and a semantic layer, multi-model serving, a persistent runtime, memory and tool permissions, monitoring and evaluation, and high-availability infrastructure. Capacity should be planned against the concurrency and recovery targets of real tasks.

### From a single application to scale

A single application usually serves one clear task, with data, models and interface maintained by one team, so the scope of problems is limited. Scaled agents mean many agents running in parallel and sharing data, models and tools, so a problem in any component can spread across many business processes.

Gartner's June 2025 forecast states that by the end of 2027 more than 40% of agentic AI projects may be cancelled because of rising costs, unclear business value or inadequate risk controls <sup>[1]</sup>. All three kinds of cause relate to operating conditions, not only to model capability.

### Six kinds of infrastructure needed

| Capability | Role | Typical consequence if missing |
| --- | --- | --- |
| Governable data and semantic layer | Unifies business definitions and controls data access | Agents give different answers for the same metric |
| Multi-model serving | Selects models per task and spreads supply risk | A single model failure stops all work |
| Persistent runtime | Keeps execution state and supports recovery after interruption | Long tasks must restart from the beginning after an interruption |
| Memory and tool permissions | Manages cross-session information and the scope of tool calls | Unauthorised calls or outdated information keep being used |
| Monitoring and evaluation | Records traces and runs continuous regression checks | Errors go unnoticed for long periods after launch |
| High-availability infrastructure | Maintains service continuity and disaster recovery | A single point of failure interrupts business |

These six capabilities depend on one another. A persistent runtime relies on unified data and permissions, and monitoring and evaluation rely on the traces the runtime produces. If any one is missing, the others lose effectiveness.

### Why the data layer remains the bottleneck

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure <sup>[2]</sup>. This means that even when the runtime and model service are ready, inconsistent data definitions will still lead scaled agents to reach inconsistent conclusions.

Interviews reported by Sambasivan and colleagues at CHI 2021 show that 92% of respondents had experienced data cascades, in which early data problems keep amplifying downstream <sup>[3]</sup>. After scaling, this amplification grows with the number of agents, so the data layer should be built before the number of agents is expanded.

### Capacity planning

Capacity planning should start from the concurrency and recovery targets of real tasks, not from demonstration loads. Peak concurrency, average task duration and acceptable recovery time should be measured separately and used to estimate runtime and model resources.

Recovery targets fall into two kinds: task-level recovery time and data-level recovery point. The first determines how soon execution can resume after an interruption; the second determines how many completed steps may at most be lost. Each should be accepted separately.

### Staged construction

Build in the order of data, models, runtime, memory and permissions, monitoring and evaluation, and high availability. Each stage should have measurable acceptance criteria and be opened to more agents only after it passes. Skipping earlier stages to expand directly usually makes problems appear all at once at scale.

### Organisational support

Beyond infrastructure, scaling also needs organisational support. As the number of agents grows, it must be clear who may assign data and tools to new agents, who approves changes to their permissions, and who stops the relevant agents when an incident occurs. If these responsibilities are not defined, the more complete the infrastructure, the greater the risk of permissions spreading.

Each class of agent should have a named owner, and the permission inventory should record its data scope, tool scope and approver. The inventory should be updated regularly as agents are added or removed, and included in audit checks.

Capacity planning should also consider the dependencies between agents. If one agent's output is another's input, delay or failure upstream is amplified along the chain. Such dependencies should be mapped during planning, with separate resources and fallback plans for critical nodes.

In short, scaled agents require six kinds of infrastructure working together. The data and semantic layer is the foundation most often underestimated, and capacity should be planned against real concurrency and recovery targets.

### References

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)
