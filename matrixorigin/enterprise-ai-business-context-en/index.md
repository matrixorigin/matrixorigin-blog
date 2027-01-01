---
title: "Why does enterprise AI get business questions wrong, and can context improve accuracy?"
date: "2026-12-25"
description: "At a Monday meeting, an assistant reports RMB 120,000 in sales of a new product last week."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: enterprise-ai-business-context-zh
---

# Why does enterprise AI get business questions wrong, and can context improve accuracy?

### How one order produces three sales figures

At a Monday meeting, an assistant reports RMB 120,000 in sales of a new product last week. The store dashboard shows RMB 100,000 collected and the management report shows RMB 90,000. Each figure has a source. Customers placed orders worth RMB 120,000, left RMB 20,000 unpaid and received RMB 10,000 in refunds on paid orders. A question about net sales requires a definition of a completed sale and a rule for dating refunds. Every field may be read accurately while the choice of field still misses the question.

### Where a database schema leaves meaning open

An order table may contain creation, payment and shipment dates. A returns table adds request and completion dates. A warehouse needs dispatch volume for replenishment. A business analyst needs revenue retained. Both may ask “how much did we sell?” while expecting different units and dates. Enterprise business context supplies definitions, metric scope, relationships between tables and the questions needed to resolve ambiguity before calculation begins.

### What the benchmark measured

Sequeda and colleagues compared two ways of translating natural language into queries against an insurance database. In a zero-shot setting, direct SQL generation achieved 16.7% average execution accuracy. A knowledge graph queried in its own language achieved 54.2%, a gain of 37.5 percentage points <sup>[1]</sup>. A follow-up added ontology checks and model repair. The system checked entities and relationships against their definitions and used the error messages to revise queries. The authors reported 72.55% accuracy, with unresolved cases returned as unknown <sup>[2]</sup>.

| Research method | Execution accuracy | Interpretation |
| --- | --- | --- |
| Direct SQL | 16.7% | Query based on database schema |
| Graph query | 54.2% | Explicit entities and relationships |
| Check and repair | 72.55% | Follow-up allows unknowns |

### Define metrics in MatrixOrigin MOI

For the new product, MatrixOrigin’s MatrixOne Intelligence (MOI) supports business rules, table relationships and standard question-answer examples in knowledge base semantic settings <sup>[3]</sup>. Define net sales as paid amounts less completed refunds assigned under the agreed date rule, excluding shipping. Provide separate examples for orders placed and cash received. If a user asks only for sales, the assistant can state the default. When the choice matters, asking whether to deduct refunds is often clearer than offering three unexplained figures.

### How a one-to-many join inflates sales

Suppose a customer pays RMB 300 for two products. One order header joins to two lines. Summing the header after the join produces RMB 600. MOI lets teams specify the tables, join fields and join type <sup>[3]</sup>. After choosing the order key, define whether each result represents an order or a product. Aggregate lines by order for order revenue. Use the allocated payment on each line for product performance. A hand-checkable order for each question exposes double counting.

### Change one condition at a time

Use an order paid on Sunday and refunded the following Tuesday. Ask for last week’s receipts, revenue retained as of Wednesday and the week of the refund. MOI knowledge base chat provides sources and run traces <sup>[4]</sup>. If the amount never changes, inspect whether payment date governs every query. Then refund only one item and check whether the calculation moves from the whole order to the relevant line. Paired questions expose omissions more clearly than dozens of paraphrases.

### Measure the gain on local questions

Select 40 historical questions and hold the model and data snapshot fixed. Compare a schema-only setup with one that adds definitions and join instructions. Suppose correct answers rise from 24 to 32, or 60% to 80%. Pair results by question. If ten answers improve and two regress, inspect the scope of the new rules. The published work motivates this design. These figures illustrate the calculation.

Business context makes a number interpretable. Knowing which orders, refunds and dates contributed lets a reader decide whether the figure answers the question at hand. Repeating these questions after a definition changes also reveals whether the old interpretation has been replaced.

### References

[1] [arxiv.org · 2311.07509](https://arxiv.org/pdf/2311.07509)

[2] [arxiv.org · 2405.11706](https://arxiv.org/pdf/2405.11706)

[3] [docs.matrixorigin.cn · nl2sql rules](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/knowledge-bases/nl2sql-rules.html)

[4] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)
