---
title: "How do you test cross-page table recognition before launch?"
date: "2026-12-25"
description: "A parts maker imports supplier quotes. Steel prices end on one page."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: cross-page-table-recognition-acceptance-testing-zh
---

# How do you test cross-page table recognition before launch?

### An extra steel charge

A parts maker imports supplier quotes. Steel prices end on one page. The next page repeats the headings for item, specification and amount, but it covers packaging priced per box instead of per tonne. A parser that joins every pair could score well on a test containing only continuous tables. Have buyers mark the start and end of each table and specify whether currency, units and headings carry over. Save table crops in MatrixOrigin MOI as reference examples for both decisions <sup>[1]</sup>.

Prices switch from tonnes to kilograms across a page break. Both columns say unit price. Carrying the first unit forward can distort the purchase amount by a factor of a thousand.

### Score boundary decisions

In an illustrative test, the system joins 76 of 80 true continuations and misses four. It also joins two of 40 boundaries between separate tables. Recall is 76 divided by 80, or 95%. Precision is 76 divided by 78 attempted joins, about 97.44%. Report both. A missed join can omit later rows. A false join can assign another product’s price to an order.

| Illustrative set | Joined | Kept separate |
| --- | --- | --- |
| 80 continuations | 76 correct | 4 missed |
| 40 distinct tables | 2 false joins | 38 correct |
| 120 boundaries | 78 | 42 |

A false join may change a price group or even assign payment to another supplier. Check the quotation heading against every amount to detect risks that totals conceal.

### Reconcile amounts after the join

Microsoft reports a GriTS content score of 0.9850 and whole-table content accuracy of 0.8243 for TATR-v1.0 on PubTables-1M <sup>[2]</sup>. In a parser comparison, separate structure and whole-table checks. Recalculate the first continuation row’s quantity times unit price, then reconcile page subtotals with the grand total. Inspect repeated headings counted as products and empty discounts that may have inherited the preceding row’s value.

Have an independent buyer work backwards and fill in currency, unit and line amount before seeing the key. A correct conclusion from the wrong source still needs repair. Vary one value to expose coincidental matches.

### Check merged amounts in MOI

MatrixOrigin MOI supports complex table recognition, cross-page merging and flattening merged cells <sup>[1]</sup>. Keep HTML output fixed, preserve original spans on the first run and change only flattening on the second. If group totals appear on every detail line despite identical joins, inspect downstream sums for double counting. Retain source crops, reconstructed tables and imported purchase orders to locate the error.

Rewrite one tonne as a thousand kilograms with the converted rate. An unchanged total is expected. Trace unit assignment if it changes.

### Set release conditions by consequence

Suppose procurement requires at least 95% recall and 98% precision and correction of every critical price misalignment. Recall meets the target but precision falls short, so keep manual review before import. Fix the offending layouts and test quotes from suppliers held out of tuning. Rerun the missed continuations to check for new splits.

Recheck the four missed and two false joins, then a valid long table. A new split points to a tradeoff between the fixes.

### Trace duplicate charges with MOI run records

If the order repeats a subtotal, open the MatrixOrigin MOI workflow run and compare parser output with the following node’s input <sup>[3]</sup>. If one subtotal becomes two imported lines, check field mapping and write behaviour. Archive the workflow version, disputed page crop and purchase order ID. Retest with a new quotation from the same supplier.

The purchase order is the final test. Compare each imported model, unit, quantity and amount with the source to see which layouts support direct entry and which need review.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [github.com · table transformer](https://github.com/microsoft/table-transformer)

[3] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)
