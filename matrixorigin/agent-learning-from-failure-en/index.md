---
title: "Can agents improve by learning from their mistakes?"
date: "2026-12-25"
description: "A store assistant quotes RMB 190 for an item and leaves out RMB 12 shipping. After a customer points out the omission, it adds the fee."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: agent-learning-from-failure-zh
---

# Can agents improve by learning from their mistakes?

### What a missed shipping charge can teach an agent

A store assistant quotes RMB 190 for an item and leaves out RMB 12 shipping. After a customer points out the omission, it adds the fee. The next day it charges another customer RMB 12 for store pickup. The assistant remembered the missed amount but lost the condition. A transferable lesson would identify the delivery method, consult the shipping rule and reconcile the total. The failure offers a clue. What matters on the next task is which conditions the assistant extracted.

### How reflection changes a later attempt

In Reflexion, proposed by Shinn and colleagues, an agent receives feedback after a task, describes what went wrong and records a possible strategy in episodic memory for later attempts <sup>[1]</sup>. This changes behaviour while keeping model weights fixed. In programming, failed tests can expose boundary conditions. A verified order can serve a similar role in quotations because it brings together the product, delivery method, discounts and amount due.

### Where published results improved or deteriorated

Reflexion reported 91% pass@1 on HumanEval against a GPT-4 comparison of 80%. In ALFWorld, the authors reported an absolute gain of 22 percentage points over strong baselines after twelve iterations <sup>[1]</sup>. Huang and colleagues examined self-correction without external feedback. On a mathematics benchmark, some models changed previously correct answers into errors <sup>[2]</sup>. These studies use different tasks and feedback conditions. They call attention to the evidence used to revise an answer.

| Benchmark | Comparison | Result after intervention |
| --- | --- | --- |
| HumanEval | GPT-4 at 80% | Reflexion at 91% |
| GSM8K | GPT-3.5 at 75.9% | 74.7% after two corrections |
| GSM8K | Llama-2 at 62.0% | 36.5% after two corrections |

### Investigate the failure in MatrixOrigin Astra

MatrixOrigin’s Morpheus approach to continuous learning combines execution traces, evaluations and feedback to improve an agent. A quotation may fail because the assistant never checked delivery type, or because a tool returned RMB 12 and the final answer omitted it. MatrixOrigin’s Astra runtime supports snapshots of the context at model invocation, including prompts, skills and model settings, and comparison of recorded runs <sup>[3]</sup><sup>[4]</sup>. Locate the first divergence. Missing delivery information calls for better inputs. A correct tool response followed by a wrong total calls for reconciliation during summarization. Identical monetary discrepancies can require different changes.

### Write a lesson with explicit conditions

Suppose standard delivery costs RMB 12, orders of RMB 200 qualify for free shipping, store pickup is free and promotions have special terms. Read the offer first, then use delivery type and qualifying spend. Specify whether coupons apply before or after the threshold calculation. MatrixOrigin Memoria supports memory snapshots and branches <sup>[5]</sup>. Keep the earlier rule as a control and try the proposed lesson in a separate branch to identify both improvements and side effects.

### Test old lessons on fresh orders

Use baskets of RMB 199, 200 and 201, each with delivery and pickup. Under the standard terms, only the delivered RMB 199 order incurs shipping. Hold back promotional orders unseen during revision. This separates recall of the previous corrected price from applying the right charging principle to unfamiliar combinations of price and delivery method.

### Count gains and regressions

On 50 simulated orders, the earlier version priced 41 correctly. The revision fixes seven and breaks two previously correct pickup orders. Accuracy rises from 82% to 92%, or 46 correct orders. If those errors overcharge customers, repair the pickup rule first. Continuous learning must preserve successful behaviour as well as correct past mistakes. Astra can show configuration differences between runs <sup>[4]</sup>, helping teams revisit the two regressions before making another change.

Agents can improve when feedback is verifiable, conditions are explicit and examples are independent. Correctly pricing a different customer’s order under different delivery conditions demonstrates that the lesson transfers.

### References

[1] [arxiv.org · 2303.11366](https://arxiv.org/pdf/2303.11366)

[2] [arxiv.org · 2310.01798](https://arxiv.org/pdf/2310.01798)

[3] [matrixorigin.cn · ](https://matrixorigin.cn/)

[4] [github.com · Astra](https://github.com/matrixorigin/Astra)

[5] [matrixorigin.cn · memoria](https://matrixorigin.cn/memoria)
