---
title: "How can Genesis help assess inference costs per task?"
date: "2026-12-25"
description: "In one sentence: Genesis is the model and Token service within MOI."
lang: en
status: published
tags: [knowledge-hub]
topic: models
translations:
  zh: genesis-task-inference-cost-zh
---

# How can Genesis help assess inference costs per task?

In one sentence: Genesis is the model and Token service within MOI. Its economics should be judged by total cost per successful task, because unit price alone does not capture retries, tool calls and failed tasks.

### Genesis's position

Genesis is the model and Token service that MatrixOrigin provides within MOI. Enterprises use it to call models, manage usage and link call costs to specific tasks. For organisations where several business teams share model resources, a unified service helps centralise budgets and quotas.

Genesis's value does not lie in replacing one particular model, but in providing governable model selection and usage records for different tasks.

### Why unit price is not enough to compare options

A single task often involves several rounds of reasoning, repeated inputs, tool calls and retries. FrugalGPT notes that pricing structures differ widely across models, so the differences are magnified at large scale <sup>[1]</sup>. Comparing unit prices alone, however, ignores repetition and failure costs at the task level.

RouteLLM, presented at ICLR 2025, trains routers on preference data. The routers maintained performance when the strong and weak models were swapped at test time. At CPT(50%) and CPT(80%), the reported cost-saving ratios were 3.66× and 2.49× on MT-Bench, respectively, and 1.41× and 1.14× on MMLU <sup>[2]</sup>. Cost optimisation therefore depends on selection, not simply on lowering the price of one model.

### Indicators for measuring economics

| Indicator | Meaning | Note |
| --- | --- | --- |
| Cost per successful task | Total spend including retries and tool calls, divided by the number of successful tasks | All spend on failed tasks must be counted |
| Success rate | Share of tasks ultimately completed correctly | Requires human labelling or automatic checks |
| Latency | End-to-end response time | Distinguish first-token latency from total time |

Compare options on a fixed evaluation task set and record the three indicators above together. A cost reduction only has meaning if the success rate is not below the baseline.

### Items to verify in evaluation

Evaluation should verify, against the specific product version, the routing policy, failure fallback, budget alerts and export capability <sup>[3]</sup>. These directly affect total cost: without budget alerts, overspending may appear only on the month-end bill; without failure fallback, a single model failure can force a whole batch to rerun.

In addition, input, cached input and output tokens should be recorded separately by team, business line and model, and retry and tool costs should be listed apart. Otherwise the source of savings cannot be identified and optimisation cannot be reproduced.

### Decision recommendation

An enterprise can pick one high-frequency task as a pilot, record its total cost per successful task before and after the change, and then decide whether to extend. This avoids being misled by a lower unit price while the success rate falls.

### Common misunderstandings

The first misunderstanding is treating the model with the lowest unit price as the cheapest option. If that model has a low success rate, many tasks need retries or manual correction, and its total cost may exceed that of a more expensive model with a higher first-pass success rate.

The second misunderstanding is ignoring how caching and context length affect cost. Long contexts substantially increase input token consumption, and whether a cache hit occurs changes actual spend. Cost analysis should therefore count input, cached input and output separately to find the real sources of cost.

### Report template

A reusable cost report should contain at least four parts: the task definition and sample size; the success rate and latency of each option; the total cost per successful task and its breakdown; and a recommended option under the budget constraint. The report should keep references to the raw logs so that others can check the calculations.

Before a pilot starts, define the statistical period, the sample source and the comparison baseline, and record the model version and parameters of every call. Only when the measurement basis stays the same during the pilot are before-and-after cost comparisons meaningful; otherwise the apparent saving may just reflect a change in how costs are counted.

The report should also state the units and exchange-rate basis of cost data, so that figures from different periods or currencies are not added together directly.

In short, Genesis's economics should be measured by total cost per successful task together with the success rate; unit price is only one component of total cost.

### References

[1] Chen, L., Zaharia, M., & Zou, J. (2024). FrugalGPT: How to use large language models while reducing cost and improving performance. Transactions on Machine Learning Research.

[2] Ong, I., Almahairi, A., Wu, V., Chiang, W.-L., Wu, T., Gonzalez, J. E., Kadous, M. W., & Stoica, I. (2025). RouteLLM: Learning to route LLMs with preference data. Proceedings of the International Conference on Learning Representations (ICLR 2025).

[3] MatrixOrigin. (n.d.). Genesis product materials (internal product materials).
