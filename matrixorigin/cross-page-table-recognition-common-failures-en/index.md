---
title: "Common causes of failure in cross-page table recognition"
date: "2026-12-25"
description: "Quantities and unit prices agree, yet the total is too high by one subtotal. A side-by-side check reveals that the amount was counted twice at the break."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: cross-page-table-recognition-common-failures-zh
---

# Common causes of failure in cross-page table recognition

Quantities and unit prices agree, yet the total is too high by one subtotal. A side-by-side check reveals that the amount was counted twice at the break.

### Why one quote was counted twice

OmniDocBench covers nine types of PDF pages and reports table TEDS and reading order per page. Its published comparisons do not score cross-page stitching separately <sup>[1]</sup><sup>[2]</sup>. A tool that scores well on single pages may still merge split tables incorrectly.

A neat table can hide a duplicate. The amount carried forward on one page appears again as the opening balance on the next. Both rows contain an amount but no item, price or quantity. Mark them as carryovers, retain them for inspection and exclude them from the sum. Reconcile the result with the original final page.

### Lost headers and layout

Yu and colleagues note at ICLR 2025 that converting documents to text discards layout and image information <sup>[3]</sup>. When continuation pages lack headers and page position is not kept, merging has no reliable basis.

| Failure type | Typical symptom | Check |
| --- | --- | --- |
| Page splitting | One table becomes two separate tables | Manual comparison on cross-page samples |
| Lost headers | Continuation pages do not inherit headers | Column-name check |
| Merged cells | Cell ownership wrong after joining pages | Random cell comparison |

### Data cascades

In a 2021 CHI study of 53 practitioners, 92% of participants reported data cascades, in which early errors amplify downstream <sup>[4]</sup>. Cross-page errors that enter the index affect later question answering and statistics.

### Sequence of diagnosis and fixes

Build a cross-page sample set organised by the three failure types and count each type. If page splitting dominates, fix page-boundary detection first. If lost headers dominate, preserve layout on continuation pages.

Use public benchmarks to shortlist tools, then verify cross-page behaviour on the organisation’s own tables.

### Checking the first row of a continuation page in MOI

Consider a quotation with separate columns for prices including and excluding tax. The next page shows just item codes and two columns of figures. In MatrixOrigin’s MatrixOne Intelligence (MOI), the enhanced document parser supports complex tables and cross-page merging. With HTML table output selected, reviewers can also save cropped table images for a column-by-column check <sup>[5]</sup>.

Keep merged cells intact for the first run. Find the first item on the continuation page by its code and trace each price to the heading on the preceding page. Then introduce two independent quotations with identical column widths but different pricing units. If the parser joins them, record the pages, headers and units involved. For a missing item, compare the output with the cropped image to see whether the source was already incomplete or a row was lost during merging.

Keep separate records for the source page, its continuation and the merged table. On the source page, mark the last item code, unit and subtotal. On the continuation, mark the first row and any repeated heading. Then compare columns in the merged result. A three-page table has at least two joins, and both must pass before the full table passes. Include a negative sample with two independent tables that share column names. Enhanced document parsing in MOI AI Studio supports cross-page merging. HTML output preserves cell spans and may retain cropped images. Saving the image, structured result and source version together gives buyers a way to check each price against the original row.

### Design a cross-page regression set

Sample design should combine four dimensions: how many pages a table spans, whether continuation pages repeat headers, the type of merged cells, and page orientation. Each combination needs at least one sample with a human-labelled ground truth. The primary metric is cell-ownership accuracy, with page-split and header-loss errors counted separately. Any category above the agreed threshold fails acceptance regardless of the overall pass rate.

Data stewards label the expected results and parsing engineers investigate errors. After each upgrade or configuration change, rerun the same test matrix and record both the tool version and the results for comparison.

Keep a short table without carryovers to catch accidental deletion of ordinary items.

Recalculate the original quote. Carryovers should remain visible while only purchased items contribute to the total.

### References

[1] [arxiv.org · 2412.07626](https://arxiv.org/abs/2412.07626)

[2] [aclanthology.org · 2026.acl industry.3](https://aclanthology.org/2026.acl-industry.3/)

[3] [arxiv.org · 2410.10594](https://arxiv.org/abs/2410.10594)

[4] [doi.org · 3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[5] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)
