---
title: "How much does it cost to implement cross-page table recognition?"
date: "2026-12-25"
description: "In MatrixOrigin’s China Mobile IoT case, MOI extracts items, specifications and quantities from quotations and technical documents."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: cross-page-table-recognition-implementation-cost-zh
---

# How much does it cost to implement cross-page table recognition?

### Why a thousand pages can mean different workloads

In MatrixOrigin’s China Mobile IoT case, MOI extracts items, specifications and quantities from quotations and technical documents. Buyers confirm the parameters before comparing prices <sup>[1]</sup>. To estimate PDF table extraction costs, count continuations. A three-page table has two joins. Mark the columns requiring review at subtotals, repeated headers and changes of orientation. The following volumes are illustrative.

One supplier repeats headings on every page. Another gives tax treatment only on the first. With equal page counts, each break in the second requires an extra lookup.

### Convert referrals into staff hours

Assume 1,200 joins in a month. Three quarters are ordinary continuations and the rest require nested headings to be reconstructed. Suppose 4% of ordinary joins take three minutes of review each, while 20% of complex joins take eight minutes each. That gives 108 and 480 minutes respectively. At an illustrative fully loaded rate of RMB 100 an hour, the monthly review bill is RMB 980. All rates and volumes are assumptions.

| Review example | Calculation | Labour cost |
| --- | --- | --- |
| Ordinary joins | 900 × 4% × 3 min | RMB 180 |
| Complex joins | 300 × 20% × 8 min | RMB 800 |
| Monthly total | 588 min, or 9.8 hours | RMB 980 |

With sixty complex reviews per month, saving two minutes each using side-by-side crops releases two hours, worth RMB 200 at the assumed rate. Compare that with storage and upkeep.

### Compare two runs in MOI AI Studio

MatrixOrigin’s MOI AI Studio offers cross-page merging and complex table recognition in enhanced parsing. It can return HTML with cell spans and save cropped table images <sup>[2]</sup>. Keep the sample and format fixed and run with merging on and off. Have the same reviewers check item codes, quantities and tax-inclusive prices on the first continuation row. Time source lookup and correction separately. Compare any time saved by retaining images with the added storage cost.

Time a buyer finding continuation, tax rate and pricing unit separately from confirmation and correction. The activities may carry different rates. Applying a specialist rate to the entire task overstates costs if only final confirmation requires that expertise.

### Price processing and rework

MatrixOrigin lists default AI Studio document parsing at 120 credits per million tokens, with one credit worth about RMB 0.10 <sup>[3]</sup>. Five million billable tokens would cost about RMB 60. Assume RMB 6,000 for rule adaptation and integration, spread over 12 months at RMB 500 per month. The three known items total RMB 1,540 a month. Add compute, storage, reruns and project management using pilot invoices and contract terms.

Time the round trip to the first page. Across dozens of short tables it may take longer than correcting the figure.

### Identify the best use of engineering time

Microsoft reports a GriTS content score of 0.9850 and whole-table content accuracy of 82.43% for TATR-v1.0 on PubTables-1M <sup>[4]</sup>. The metrics operate at different levels. Purchasing needs every line to match, so budget using actual referrals on company samples. In the example, complex joins account for only a quarter of the workload but over four fifths of review time. They are the strongest candidate for reducing labour costs.

If repeated tax and currency headers halve the complex review rate from 20 to 10 percent, thirty reviews disappear. At eight minutes each this saves four hours or RMB 400. Apply faster lookup savings only to the thirty remaining reviews.

### Cost the output options in MOI

MOI can save cropped images alongside HTML tables for side-by-side review. Choosing images as the table output in the run configuration turns off complex table understanding and cross-page merging <sup>[2]</sup>. Specify both importable line items and review images in the quotation. Price storage and verification labour separately.

Report parsing cost per thousand pages, review hours per hundred joins and total cost per accepted table. Buyers can then attribute price differences to volume, layout complexity or verification standards.

### References

[1] [matrixorigin.cn · china mobile iot sourcing](https://matrixorigin.cn/case/china-mobile-iot-sourcing)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [matrixorigin.cn · pricing](https://matrixorigin.cn/pricing)

[4] [github.com · table transformer](https://github.com/microsoft/table-transformer)
