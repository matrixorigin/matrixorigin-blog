---
title: "How do you choose an enterprise knowledge base?"
date: "2026-12-25"
description: "A customer bought two items and returned one. Does the original discount still apply?"
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-knowledge-base-selection-zh
---

# How do you choose an enterprise knowledge base?

### Does the discount survive a partial return?

A customer bought two items and returned one. Does the original discount still apply? Support needs the promotion rules, each item’s transaction price and whether the coupon uses the original order or retained goods. This question tests more than manual search. It shows whether the knowledge base finds applicable clauses, understands order data and accounts for this particular return.

A 200 yuan shirt and 120 yuan trousers qualify for 30 yuan off a 300 yuan purchase. The buyer pays 290. If returning the trousers cancels the discount, the shirt costs 200 and the refund is 90.

### Identify what files and tables contribute

In MatrixOrigin MOI, files and tables from the data workspace catalog can enter a knowledge base <sup>[1]</sup>. Files suit promotion terms. Tables suit order lines, actual payments and returns. Apply one rule to two orders of different amounts. Ask for the wording first, then ask which order still qualifies. Inspect the evidence supplied for each answer.

| Example threshold of RMB 300 | Required fact | Expected answer |
| --- | --- | --- |
| RMB 320 retained | Value after return | Still qualifies |
| RMB 280 retained | Value after return | RMB 20 below threshold |
| Original total only | Retained lines unknown | Ask which item was returned |

Ask what happens if both items go back. With a shipping voucher, separate the merchandise refund from freight, flag what awaits shipment status and give the next agent the confirmed facts.

### Translate commercial terms into calculations

A threshold can use list prices or actual payments. This business context changes the answer. MOI semantic configuration supports business rules for selected tables and definitions of join fields, directions and types <sup>[2]</sup>. In this example, exclude returned goods and shipping from the threshold. Check that orders and line items join on the correct order identifier.

An experienced service representative knows where missing details live. Have a newcomer repeat the task independently and compare their records of promotion dates, discount allocation and refund. Where the newcomer took extra steps, identify the screen that most needs a source link.

### Locate the change when terms evolve

Suppose the threshold falls to RMB 200 for new orders only. In MOI’s chunk editor, check whether the date and amount remain together and inspect chunk history <sup>[3]</sup>. Query two orders placed a day apart, each retaining RMB 280. Editors should be able to identify which older rule still affects calculations and which questions a change may alter.

Replace the rule with a refund of the amount paid for each item. The allocation on the order now matters. If the assistant still says 90, inspect the promotion it cited.

### Find out which assistant uses the material

Check whether the customer-facing assistant actually uses the promotion material found in the knowledge base. Bind the library in the target MOI agent’s details <sup>[4]</sup>. Give the offer a unique short name and query it with an amount in a new conversation. If last year’s promotion appears, inspect the selected sources before rephrasing repeatedly.

Show the discount allocation next to the refund so support can explain the thirty-yuan difference from the order without transferring the customer.

### Match features to the question mix

In an illustrative 100 inquiries, 60 need policy lookup, 25 need order data and 15 involve exceptions. Prioritize clause retrieval and order calculations for routine volume. If exceptions dominate call time, focus on retaining conditions through follow-ups and citing the relevant exceptions.

Customers need an explanation of the amount. Testing clauses, orders and exceptions together reveals how well a knowledge base fits everyday service.

### References

[1] [docs.matrixorigin.cn · create and sources](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/create-and-sources.html)

[2] [docs.matrixorigin.cn · nl2sql rules](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/knowledge-bases/nl2sql-rules.html)

[3] [docs.matrixorigin.cn · chunks semantics](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chunks-semantics.html)

[4] [docs.matrixorigin.cn · browse bind kb](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/knowledge-bases/browse-bind-kb.html)
