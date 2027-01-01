---
title: "How can enterprise AI move from demonstration to sustained operation?"
date: "2026-12-25"
description: "In one sentence: The move from demonstration to sustained operation depends on proving the stability of long-running tasks across multi-step execution and interruption, because public forecasts suggest that many agent projects may be cancelled once investment grows."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: enterprise-ai-long-term-operations-zh
---

# How can enterprise AI move from demonstration to sustained operation?

In one sentence: The move from demonstration to sustained operation depends on proving the stability of long-running tasks across multi-step execution and interruption, because public forecasts suggest that many agent projects may be cancelled once investment grows.

### The gap between demonstration and production

Many AI projects perform well in demonstrations but reveal stability and cost problems in production. The gap is often underestimated, because demonstrations usually cover a single ideal path.

In June 2025, Gartner predicted that by the end of 2027 more than 40% of agentic AI projects would be cancelled because of rising costs, unclear business value or inadequate risk controls. It also estimated that only about 130 of the thousands of agentic AI vendors are genuinely building agentic capabilities <sup>[1]</sup>.

### Stability requirements for long tasks

Long tasks are multi-step agent tasks that run over extended periods. An error at any step can propagate along the chain, and poorly designed recovery after interruption can cause duplicated actions or inconsistent data.

AgentBench, presented at ICLR 2024, covers eight environments and evaluates 29 LLMs. GPT-4 scored 4.01 overall, and gpt-3.5-turbo 2.32. The authors identify weak long-term reasoning, decision-making and instruction following as main obstacles <sup>[2]</sup>.

| Stage | Typical problem | Acceptance method |
| --- | --- | --- |
| Demonstration | Good results on a single ideal path | Test set covering exception paths |
| Trial operation | Errors accumulate over multi-step tasks | End-to-end success rate; error attribution |
| Sustained operation | Recovery after interruption; duplicated actions | Recovery drills; idempotency checks |
| Scale-up | Cost and permissions grow with scale | Cost per task; unauthorised access blocked |

### A path from demonstration to production

Exception paths and recovery mechanisms should be designed during the demonstration stage rather than added later. Each stage should have measurable acceptance criteria and proceed only after passing them.

MatrixOrigin's Astra is positioned as an enterprise agent runtime providing controlled tool calls, task graphs and checkpoints. These features provide a basis for interruption recovery, but actual effects should be confirmed on enterprise tasks <sup>[3]</sup>.

### Points for the investment decision

When deciding whether to expand a project, enterprises should weigh cost and business value together. If cost per task does not fall, or business value cannot be quantified, the risk of expanding investment rises markedly.

In short, stability and cost control for long tasks determine whether AI moves from demonstration to sustained operation, and staged acceptance should replace a single investment judgment.

### References

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Astra agent runtime product materials (internal guidance, AI-CN-003 and AI-CN-020).
