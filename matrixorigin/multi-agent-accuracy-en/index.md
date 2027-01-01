---
title: "Can collaboration between agents improve accuracy?"
date: "2026-12-25"
description: "Supplier A charges two yuan less per item. Supplier B includes delivery and packaging collection."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: multi-agent-accuracy-zh
---

# Can collaboration between agents improve accuracy?

### Three assistants choose the same supplier

Supplier A charges two yuan less per item. Supplier B includes delivery and packaging collection. Three assistants read the quotations and unanimously recommend A. A buyer later discovers a fixed freight charge in A’s appendix. All three missed the same evidence, making a confident vote unreliable. The value of another agent depends on its contribution. It might offer an independent judgment, locate a missing document or verify an existing calculation. Each addresses a different source of error.

### Why debate sometimes helps

In the multi-agent debate method studied by Du and colleagues, model instances answer independently, read one another’s proposals and revise over several rounds. On arithmetic, the paper reports 67.0% for one agent, 69.0% for majority voting and 81.8% for debate. On grade-school mathematics the corresponding figures are 77.0%, 81.0% and 85.0% <sup>[1]</sup>. A different calculation path can expose a missing condition. This is particularly worth testing when each step can be checked.

### Why compare voting at the same call budget?

Huang and colleagues compared different call budgets on GSM8K. A single response scored 76.7%. Aggregating three independent responses through self-consistency achieved 82.5%. At six calls, voting reached 85.3% and one round of multi-agent debate reached 83.2%, a 2.1 percentage point advantage for voting <sup>[2]</sup>. The first study explores potential benefits of debate. The second asks how else the same number of calls could be used.

| GSM8K study | Model calls | Accuracy |
| --- | --- | --- |
| Single response | 1 | 76.7% |
| Self-consistency | 3 | 82.5% |
| One debate round | 6 | 83.2% |
| Self-consistency | 6 | 85.3% |

### Assign different evidence to each agent

Suppose A charges RMB 98 per item plus RMB 300 freight and B charges RMB 100 delivered, with other terms equal. At 100 units, A costs RMB 10,100 and B costs RMB 10,000. At 200 units, A costs RMB 19,900 and B costs RMB 20,000. They tie at 150 units. One agent can extract specifications and quantities, a second find freight terms and a third recalculate from the cited passages. Changing only the quantity can reverse the recommendation.

### Make responsibilities visible in MatrixOrigin Astra

MatrixOrigin Astra supports delegating work to child agents and combining their results. Its runtime provides task graphs, checkpoints and tools for inspecting and comparing runs <sup>[3]</sup><sup>[4]</sup>. Require each relevant step to return the supplier, unit, source page and calculation. If freight lookup is unfinished, keep it explicitly unresolved. Inspecting child results distinguishes an appendix that was never found from a freight charge that was retrieved but left out of the total.

### Which tasks merit multiple agents?

MatrixOrigin’s Tencent reading case describes six agents handling reading plans, interactive questions, comprehension and enrichment <sup>[5]</sup>. Distinct activities can be designed and improved separately. A child who recalls the plot but struggles with motivation needs a different comprehension question. Looking up one explicit date may require only a passage search. Independent judgments that can be verified separately are a useful reason to add agents.

### Six calls can carry different costs

Independent answers usually read the question and source material. Debating agents also read one another’s responses. Repeating long attachments increases input volume. Compare input and output usage, actual charges and elapsed time to see whether identical call counts really represent similar costs.

### Compare the gain with additional spending

Compare two methods on 100 simulated inquiries. Voting costs RMB 60 and answers 85 correctly. Specialized review costs RMB 90 and answers 91 correctly. The extra RMB 30 buys six net additional correct answers, or RMB 5 each. Inspect affected order values, review time saved and added latency to judge whether the gain pays off.

Collaboration helps when agents contribute complementary evidence and independently check key calculations. When everyone lacks the same appendix, retrieving it will usually help more than another round of debate.

### References

[1] [arxiv.org · 2305.14325](https://arxiv.org/pdf/2305.14325)

[2] [arxiv.org · 2310.01798](https://arxiv.org/pdf/2310.01798)

[3] [github.com · multi agent runtime.md](https://github.com/matrixorigin/Astra/blob/main/docs/design/multi-agent-runtime.md)

[4] [github.com · Astra](https://github.com/matrixorigin/Astra)

[5] [matrixorigin.cn · tencent ai reading tutor](https://matrixorigin.cn/case/tencent-ai-reading-tutor)
