---
title: "How can enterprises give agents access to databases, documents and operational systems?"
date: "2026-12-25"
description: "Start with a decision. Determine which facts require live queries, which documents can be prepared and which actions need authorization."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: connecting-enterprise-data-to-agents-zh
---

# How can enterprises give agents access to databases, documents and operational systems?

Start with a decision. Determine which facts require live queries, which documents can be prepared and which actions need authorization. MatrixOrigin MOI connects databases and documents for retrieval. Astra can run workflows involving multiple business tools.

### A customer wants earlier delivery

A customer wants 600 units next Friday instead of month end. Sales holds terms, production forecasts completion, the warehouse knows reservations and email contains packaging changes. Combining everything without structure obscures when and where each number applies.

Production completion, warehouse readiness and customer arrival differ. Include inspection, packing and the carrier’s cutoff to explain why enough units may still miss Friday’s requested arrival.

Check partial-delivery terms, then free stock. Of 420 units, 120 are reserved. Another 260 may clear inspection by Thursday. Even on schedule only 560 are available, leaving 40 short.

If partial delivery is allowed, show the first shipment and balance. Otherwise check other plants for transfers. The same inventory leads to different tool calls under different contract terms.

Read inventory and production in parallel once the order is confirmed. Check other plants only for shortages. Stop if canceled and give sales the cancellation time and responsible contact.

| Source | Method | Include |
| --- | --- | --- |
| Contracts and mail | Parse and retain originals | Order and effective date |
| Reservations | Live lookup | Warehouse and query time |
| Production | Latest schedule | Forecast and uncertainty |

### Link records by business object

Build business context in MOI around orders and specifications. Map sales aliases, factory item names and customer terms. Link packaging confirmation to this order so it does not affect other customers or older contracts.<sup>[1]</sup><sup>[2]</sup><sup>[3]</sup>

Carry access scope through the query. Sales needs transferable quantities, not other customers’ names or prices. Aggregate reservations under applicable permissions before returning them to the agent.

Make tools explicit. Return on-hand, reserved and available stock plus update time. If the warehouse is unavailable, show the last reliable query and exclude unverified stock from commitments.

### Before a promise is made

Astra records tools and waits. Production may change while the customer considers a split. Refresh schedules and availability before reserving. If another order takes 20 units, adjust the proposed quantity.<sup>[4]</sup>

If the buyer adds 50 units, retain the change and recalculate. At 650 required and 560 originally available, the gap is 90. Showing both versions explains the revised proposal.

Separate confirmed stock, forecast production and the remaining gap. Link each to evidence so sales can answer questions and revise only affected commitments.

### References

[1] [MatrixOrigin · MatrixOne Intelligence](https://matrixorigin.cn/moi)

[2] [MatrixPipeline · Form filling](https://matrixorigin.cn/solution/form-filling)

[3] [MOI · Multimodal RAG tutorial](https://docs.matrixorigin.cn/moi/zh/5.0/tutorials/multimodal-visual-rag-three-kb-modes.html)

[4] [MatrixOrigin · Astra](https://matrixorigin.cn/astra)
