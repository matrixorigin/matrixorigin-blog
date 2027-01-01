---
title: "How should an enterprise budget for an AI platform?"
date: "2026-12-25"
description: "A customer service system will start with a product selection assistant and add a repair assistant. The first finds specifications and prices."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: enterprise-intelligence-platform-implementation-cost-zh
---

# How should an enterprise budget for an AI platform?

### What the second assistant can reuse

A customer service system will start with a product selection assistant and add a repair assistant. The first finds specifications and prices. The second retrieves manuals from fault descriptions. Both use sign-in, models and monitoring, but they need different data. MatrixOrigin MOI can bind separate knowledge bases and tools to each agent <sup>[1]</sup>. Listing resources side by side reveals that the product catalog needs preparing once, while the repair ticket interface requires separate development.

Selection and repair share a catalogue. Sales needs current models while repair also needs discontinued parts and substitutions. Common preparation saves work on current products.

### How to scope a pilot budget

RAND identified misunderstood goals and inadequate infrastructure in interviews with 65 experienced practitioners <sup>[2]</sup>. Test a data intelligence platform with requests for valid models and quotations. For repairs, the same models should yield instructions and conditions of use. Count the shared search service as a base cost and fault code mapping as a repair-specific addition. This isolates the cost of expansion.

| First-year example | Allocation | Amount |
| --- | --- | --- |
| Shared setup | Identity, logs, monitoring and standards | RMB 120,000 |
| Onboarding | Sales RMB 30,000 and support RMB 50,000 | RMB 80,000 |
| Ongoing service | RMB 6,000 per month × 12 | RMB 72,000 |

In a test copy, disconnect the current catalogue to identify which repair answers depend on it and which shared records need ongoing care.

### Measure the second application’s marginal cost

Suppose shared setup costs RMB 120,000, the applications cost RMB 30,000 and 50,000 to onboard, and annual services cost RMB 72,000. Year one totals RMB 272,000. Sales alone would use RMB 4,000 of service monthly. Adding support costs a further RMB 2,000 monthly plus RMB 50,000 to implement, or RMB 74,000 in the first year. Use that figure to assess expansion.

Time a single substitution and a legacy chain with several replacements. Weight both by installed equipment counts to estimate ongoing support work.

### Separate application spending in Genesis

MatrixOrigin Genesis provides credentials, quotas, rate limits and expiration dates for external applications <sup>[3]</sup>. Give the two applications separate keys. Review costs by key and inspect input, output and cache usage by model. For ticket workflows inside MOI AI Studio, also check the AI Services ledger <sup>[4]</sup>. Finance should reconcile both sources for the same month and flag pilot traffic.

Try a discontinued model. If identifiers work but substitutions are missing, budget for historical preparation and ticket integration.

### Check reuse in MOI agent details

MatrixOrigin MOI agent details show the default inference model, system prompt, skills, knowledge bases and tools <sup>[1]</sup>. Sales can reuse the product catalog. Support also needs maintenance manuals and a ticket lookup tool bound to its agent. List validated common skills, instructions to rewrite and new integrations separately. Budget for regression tests, content maintenance and interface development respectively.

Two six-hour preparations become one six-hour catalogue update plus two hours for part relationships. The saving is four hours per series. Multiply by actual releases per year.

### Project second-year costs from Genesis usage

In MatrixOrigin Genesis, compare two months of similar volume using input, cache usage and cost per thousand requests <sup>[4]</sup>. If repair costs rise after a manual revision while request volume stays level, compare requests for the same fault to see whether a full chapter was added. Use the corrected average to forecast next year’s spending.

The first year covers shared setup and onboarding. Later costs depend more on usage and maintenance frequency. Isolating the second application’s incremental cost shows which investments can be reused.

### References

[1] [docs.matrixorigin.cn · agent anatomy](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/manage-agents/agent-anatomy.html)

[2] [www.rand.org · RRA2680 1](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] [matrixorigin.cn · genesis](https://matrixorigin.cn/genesis)

[4] [docs.matrixorigin.cn · genesis usage](https://docs.matrixorigin.cn/moi/zh/5.0/guides/billing/genesis-usage.html)
