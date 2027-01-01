---
title: "How do you choose a cross-page table recognition tool?"
date: "2026-12-25"
description: "Page two of a bill of quantities begins with “80” and “square metres”. The description appeared on the previous page."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: cross-page-table-recognition-selection-zh
---

# How do you choose a cross-page table recognition tool?

### Which building gets the eighty square metres?

Page two of a bill of quantities begins with “80” and “square metres”. The description appeared on the previous page. A surveyor recognizes the balance of wall painting work, but estimating software needs a complete record. Start by identifying the consumer of the extracted PDF table. Readers need a legible image, calculations need rows and columns, and bulk imports need an item, unit and source page for each record.

Suppose two buildings have the same rate for interior paint. Moving the second building’s first line into the first leaves the project total unchanged. The error appears only at settlement by building.

### Identify the real end of a table

Two pages can share headers even when the second begins another building. Check whether item codes continue, units change and the footer denotes a page subtotal or a project total. Include all three clues in one sample. Compare merged line items, especially rows with correctly recognized text but amounts assigned to the wrong project. Ordinary proofreading can easily miss them.

| Use | Preferred output | Inspect first |
| --- | --- | --- |
| Source review | Table crop and page | Units and footnotes at edges |
| Recalculation | Rows and column spans | Subtotals versus line items |
| Bulk import | Complete row records | Item codes across pages |

A stairwell item may continue with a blank name after a subtotal. Blindly carrying forward the last nonempty label would turn “page subtotal” into the project name.

### How MatrixOrigin MOI supports review and calculation

Enhanced document parsing in MatrixOrigin MOI offers complex table understanding and cross-page merging. HTML output preserves cell spans and can be accompanied by saved crops for review <sup>[1]</sup>. Selecting table images as the output in the run configuration disables complex table understanding and cross-page merging. Teams needing both calculation and visual checks should try HTML with additional crops first.

For an estimator, a useful comparison is whether building, item code and unit price appear together. Record which files need opening and how often the user switches views. A demonstrator who knows the folders may take seconds. A newcomer reveals how much the product itself contributes.

### Decide whether to expand merged cells

Suppose “interior painting” spans four rows. MOI can copy the upper-left value of a merged area into the covered cells <sup>[1]</sup>, making filtering easier. A spanning total would be counted repeatedly if summed after expansion. Place a merged name beside a merged amount and check how the importer treats each before choosing which fields to expand.

Group the imported lines by building, swap the pages and import again. If ownership follows page order, the tool is treating adjacency as continuity.

### Compare time saved per hundred rows

For an illustrative comparison of 1,000 rows, option A flags 20 rows at 90 seconds each. B flags 30 at 30 seconds each with attached crops. Review takes 30 minutes for A and 15 for B, or 3 and 1.5 minutes per hundred rows respectively. Provided critical amounts are verified in both, B completes the batch sooner despite more flags.

Multiply the minutes saved per schedule by the number received on settlement day to see whether the deadline becomes achievable.

### Follow the data into its next use

In MatrixOrigin’s China Mobile IoT sourcing case, specifications and quantities extracted by MOI are confirmed before supplier and price analysis <sup>[2]</sup>. Apply that sequence to a bill of quantities. Compare parser output and downstream input in MOI workflow records <sup>[3]</sup>. Recalculate a cross-page item and reconcile price, quantity and total with the original.

Prioritize navigation for reading and structural fidelity for calculation. For direct imports, weigh cross-page field completeness alongside correction time per hundred rows.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [matrixorigin.cn · china mobile iot sourcing](https://matrixorigin.cn/case/china-mobile-iot-sourcing)
