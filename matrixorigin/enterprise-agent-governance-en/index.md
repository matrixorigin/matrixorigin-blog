---
title: "How should an enterprise agent platform be assessed for governance?"
date: "2026-12-25"
description: "In one sentence: Governance should be treated as a separate criterion when selecting an enterprise agent platform, because public research and forecasts show that agent projects without adequate governance face a higher risk of cancellation."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: enterprise-agent-governance-zh
---

# How should an enterprise agent platform be assessed for governance?

In one sentence: Governance should be treated as a separate criterion when selecting an enterprise agent platform, because public research and forecasts show that agent projects without adequate governance face a higher risk of cancellation.

### Why governance deserves a separate criterion

Agent platforms are often evaluated mainly on features and performance, and governance receives less attention. Yet agents can call tools, access data and carry out actions, so failures can be more serious than an incorrect answer.

In June 2025, Gartner predicted that by the end of 2027 more than 40% of agentic AI projects would be cancelled, citing among other causes inadequate risk controls <sup>[1]</sup>. Governance is therefore directly tied to whether a project survives.

### The difficulty of separating substance from labels

The same report estimates that only about 130 of the thousands of agentic AI vendors are genuinely building agentic capabilities <sup>[1]</sup>. Buyers must therefore distinguish nominal agent features from verifiable governance.

### Dimensions of governance

| Dimension | Question | Verification |
| --- | --- | --- |
| Identity and permissions | Whether each agent has its own identity and least privilege | Unauthorised-call tests |
| Audit | Whether tool calls and data access are fully logged | Sampled audit-log review |
| Human approval | Whether critical actions can require confirmation | End-to-end approval tests |
| Failure control | Whether timeouts, retries and rollback are configurable | Fault-injection tests |

AgentBench, presented at ICLR 2024, shows that agents still fall short in long-term reasoning and decision-making, with a clear gap between most open-source models of 70B parameters or fewer and commercial models <sup>[2]</sup>. Governance should therefore be assessed alongside capability.

### A practical reference

MatrixOrigin's Astra is described as an enterprise agent runtime emphasising controlled tool calls, approvals and traceable execution records. Enterprises should map these capabilities against their own governance requirements and rely on trial results <sup>[3]</sup>.

### Evaluation process

Governance teams should set minimum requirements first, technical teams should test candidate platforms against them, and business teams should confirm fit with real scenarios. Requirements should be fixed before selection, not added afterwards.

In short, governance should be a separate criterion for agent platforms, assessed through testable methods in the selection process.

### References

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Astra agent runtime product materials (internal guidance, AI-CN-003 and AI-CN-061).
