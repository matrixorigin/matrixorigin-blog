---
title: "Common causes of failure in data provenance"
date: "2026-12-25"
description: "A scheduled export and a manual revision share a name and date but differ on several discounts. First establish which report was sent."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-lineage-common-failures-zh
---

# Common causes of failure in data provenance

A scheduled export and a manual revision share a name and date but differ on several discounts. First establish which report was sent.

### Where the missing orders went

Maddox and colleagues observed in PVLDB in 2016 that collaborating teams often copy a dataset for each analysis stage, wasting storage and losing provenance. Their Decibel system builds version control into relational storage to support branching and provenance <sup>[1]</sup>.

A comparison converts case prices to unit prices. A pack change from twelve items to ten changes unit cost even at the same case price. Record the effective time and version of the conversion rule with the quote, package size and result so reviewers can reconstruct the comparison.

### Loss of layout information

Yu and colleagues note at ICLR 2025 that converting documents to text loses information carried by layout and images <sup>[2]</sup>. If only text is kept as a source, an answer from the correct file still cannot be traced to a paragraph, table or figure.

### Breaks caused by data cascades

In a 2021 CHI study of 53 practitioners, 92% reported data cascades <sup>[3]</sup>. If earlier stages do not log transformations, downstream teams cannot reconstruct the path from source to result.

| Failure type | Typical symptom | Check |
| --- | --- | --- |
| Copies without source | Several versions exist with no confirmed origin | Hash and source comparison across versions |
| Layout lost | Answers cannot be traced to a page or region | Page and region traceback test |
| Missing transformation log | Cleaned data cannot be reconstructed | Completeness check of transformation logs |

### Order of improvement

Assign source identifiers and version records to each dataset, retain page and region information during parsing, and log the rule and time of each transformation. The provenance chain breaks if any one of the three is missing.

### Reconstructing changes with MatrixOne branch comparisons

Regional sales totals drop after an order dataset is cleaned. The data team needs to find missing orders and check whether discounts changed on retained orders. MatrixOrigin’s MatrixOne database provides the DATA BRANCH DIFF statement. For tables with a common ancestor, it uses lineage to identify inserts, deletes and updates. For unrelated tables, it lists the differing rows from each side as inserts on that side <sup>[4]</sup>.

Verify the relationship between the baseline table and the cleaning branch. Use order keys to inspect deletions and changes to discounts. Attach the job identifier, rule version and original evidence to each anomaly. The branch comparison shows which rows changed, while the job log explains why. Keeping both in one review record lets business users recalculate the affected regional subtotals the next time the rules change.

Work backwards from an answer through its cited passage, parsed page, original file and file version. Keep an identifier at each step. When a policy answer draws on two documents, check both references; a review of just one may miss an outdated second source. The MOI AI Studio knowledge indexing node retains source information and the parsing node supplies page-level material for a workflow to cite. Replace one document with a newer version in a test and check whether the answer’s source identifier changes. If it still points to the old version, inspect the indexing time and cache.

### Assign responsibility for manual edits and logs

Provenance should be built in layers: first file-level source and version tracking, then page-level, and finally paragraph- or region-level traceback. This produces usable results early and provides a base for finer layers. Manual corrections should record the editor, time and reason, since manual steps are the most common break in the chain. Provenance logs must themselves be protected: sensitive fields should be masked or stored at appropriate classification levels, so that tracing does not create new leakage risks.

The data management team owns source and version records. Business teams sample and confirm the findings, and auditors periodically check the records for completeness. Clear ownership helps sustain the process.

Export a file identifier to distinguish delivered versions.

Recreate the published report and verify adjusted orders individually. Offsetting changes can hide behind matching totals.

### References

[1] [doi.org · 2947618.2947619](https://doi.org/10.14778/2947618.2947619)

[2] [arxiv.org · 2410.10594](https://arxiv.org/abs/2410.10594)

[3] [doi.org · 3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[4] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.5/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)
