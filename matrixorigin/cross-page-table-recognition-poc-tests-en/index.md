---
title: "What samples should a cross-page table recognition proof of concept include?"
date: "2026-12-25"
description: "A shipping list can end a page with an item code and continue with its name and carton count."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: cross-page-table-recognition-poc-tests-zh
---

# What samples should a cross-page table recognition proof of concept include?

### Where does a shipment line begin?

A shipping list can end a page with an item code and continue with its name and carton count. For a PDF table extraction proof of concept, format one verified list as a single page and again across pages. Keep products, order and quantities identical. A row comparison separates errors introduced by pagination from fields already misread on one page.

Split a shipment across two pages. The first ends in twenty units per case and the next starts with twelve. Warehouse and finance need both twelve cases and 240 units.

### Prepare three easily confused groups

Start with 24 page pairs. Eight continue a table between complete rows, with or without repeated headings. Eight split an item between its specification and quantity. Eight retain identical columns and stationery but begin a different consignment. The first two groups expose missed continuations. The third exposes false joins. Mark the first and last product codes on each original.

| Suggested pairs | Deliberate challenge | Expected result |
| --- | --- | --- |
| 8 continuations | Repeated or absent headings | One set of column names |
| 8 split rows | Code and count separated | One complete record |
| 8 separate loads | Same columns, new waybill | Two independent tables |

Have two clerks total both versions, then compare cases per dispatch so offsetting mistakes cannot cancel out.

### Isolate the change in MOI AI Studio

In MatrixOrigin MOI AI Studio, select enhanced parsing and HTML tables. Keep complex table understanding on and compare cross-page merging on and off <sup>[1]</sup>. Save table crops in both runs. If duplicate headers disappear but codes still lack counts, record table continuity and split-row reconstruction separately.

Have a receiving clerk keep a key with dispatch number, cases and units per case on one line. Remove clues such as “correct version” from file names. Compare both runs against the key by identifier. A result that changes on renaming may have relied on a title hint.

### Add two cases that alter totals

Span one pallet ID across rows of four, six and ten cartons. Add a second version with a merged total of 20 on the right. MOI flattening copies the upper-left value into covered cells <sup>[1]</sup>. Expanding the pallet ID should leave three lines and 20 cartons. Summing the expanded total column could incorrectly yield 60.

Add a new dispatch number without changing column widths. If the twelve cases still belong to the earlier shipment, layout has overridden the document boundary.

### Test an intervening blank page

Scans often retain blank reverse sides. Insert a blank into one continuation and a delivery photograph into another. MOI merging targets consecutive pages <sup>[1]</sup>. Compare original input with a copy stripped of blank pages. Check waybill identity and original page mapping, including a route back to the delivery photograph.

### Locate the first failed step

Compare parser output with the table writer’s input in MOI workflow records <sup>[2]</sup>. If 15 of 16 continuations succeed with one false join among eight independent pairs, both recall and precision are 93.75%. Check item codes and carton counts within those 15 joins to identify incomplete records. For each repair, note which page supplied the missing field and recalculate the shipment total against the single-page reference. This catches items imported twice during correction.

Keep a single-page control with a blank repeated product name. The item code identifies it. If the next page is appended, the merge rule confuses ordinary blanks with split rows. Keep this control alongside long orders.

Strong samples differ by one detail. Move a page break, change a waybill or add a total and check whether the shipment is still represented accurately. Use the signed total as an independent check on receipts.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)
