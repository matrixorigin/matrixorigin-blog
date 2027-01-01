---
title: "How should enterprises evaluate complex PDF and table extraction?"
date: "2026-12-25"
description: "Test MatrixOrigin MOI document workflows, LlamaParse table options and Microsoft Document Intelligence layout analysis. Evaluate individual cells."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: complex-document-processing-zh
---

# How should enterprises evaluate complex PDF and table extraction?

Test MatrixOrigin MOI document workflows, LlamaParse table options and Microsoft Document Intelligence layout analysis. Evaluate individual cells. A value is ready for calculation when its row, full column label, unit and original location can all be reconstructed.

### Read the entire header path

A motor test has no-load and full-load groups, each split into current and temperature rise. A row reads 2.4, 16, 8.2 and 42. Keeping only the second header creates duplicate current fields and may return 2.4 amperes for full load.

Reverse group order on a second table to expose systems assuming full-load current always occupies the third column. Include a no-load-only table and check that missing full-load results are acknowledged.

Recover full-load current of 8.2 amperes and temperature rise of 42 kelvin with their column positions. Keep original values and units when another page uses milliamperes and convert only for calculations. Show the conversion formula to check decimal placement.

### When to propagate merged cells

A model label spans three speeds. The next two blank-looking cells share it. A maintenance note follows. Blindly filling down to the next nonempty label can turn notes and subtotals into observations.

Faint shading and broken vertical rules may visually join cells. Pair native and photocopied versions of the same table to isolate layout interpretation from scan degradation.

| Layout | Expected output | Page check |
| --- | --- | --- |
| Horizontal span | Parent mapped to children | Left and right edges |
| Vertical span | Only covered rows | Start and end rows |
| Continuation | Matching column context | Prior header and current value |

### What each option exposes

Microsoft exposes table structure and locations for custom header reconstruction. LlamaParse documents merging and contributing pages. After merging, verify how to locate each original page, especially when the result appears on the first page.<sup>[3]</sup><sup>[4]</sup><sup>[5]</sup>

MOI release notes describe batch parsing of long documents, original page and source associations, and cross-page tables. Index the test report, ask for current at a specified speed and model, and verify whether the answer leads back to the correct header and row.<sup>[1]</sup><sup>[2]</sup>

Opening the report cover identifies a file. Opening the right page and highlighting the value supports immediate verification. Keep physical page order and printed numbers when unnumbered covers offset them.

### Distinguish shifts from omissions

Sample ten cells from each of 40 tables. Of 400 values, 388 are transcribed correctly. Of those, 24 have wrong columns and another 12 lack page links. With disjoint errors, 352 pass all checks, or 88%, against 97% transcription accuracy.

Report errors affecting test conclusions separately, especially limits and critical conditions, so routine cells do not conceal them.

Route errors to recognition, structure reconstruction and citation handling to decide whether image quality, header matching or index-to-file mapping needs attention.

### References

[1] [MatrixOrigin · MatrixOne Intelligence](https://matrixorigin.cn/moi)

[2] [MOI · 2026 release notes](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)

[3] [LlamaParse · Tables](https://developers.llamaindex.ai/llamaparse/parse/features/tables/)

[4] [LlamaParse · Layout and bounding boxes](https://developers.llamaindex.ai/llamaparse/parse/features/layout-and-bounding-boxes/)

[5] [Microsoft · Document Intelligence layout model](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout?view=doc-intel-4.0.0)
