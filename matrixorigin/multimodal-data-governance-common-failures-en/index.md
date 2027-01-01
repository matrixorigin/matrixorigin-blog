---
title: "Common causes of failure in multimodal data governance"
date: "2026-12-25"
description: "Fifty millimetres on a drawing and five centimetres on a quote are read correctly but become distinct sizes in the catalogue."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: multimodal-data-governance-common-failures-zh
---

# Common causes of failure in multimodal data governance

Fifty millimetres on a drawing and five centimetres on a quote are read correctly but become distinct sizes in the catalogue.

### Do the drawing and quote agree on size?

In a 2021 CHI study of 53 practitioners, 92% reported data cascades, in which early data problems compound downstream. The authors noted that many could have been avoided through deliberate early practice <sup>[1]</sup>.

Multimodal risk is hard to see: errors in images, tables and text may only appear after they are merged, so governance must cover each modality's ingestion and parsing.

An overview gives overall dimensions and a detail gives hole spacing. Preserve the endpoints of each dimension line with the unit so spacing never becomes an outside diameter.

### Parsing quality without continuous monitoring

OmniDocBench covers nine page types with separate annotations for text, formulas, tables and reading order <sup>[2]</sup>. In one comparison, olmOCR scored 81.79 overall and 68.92 on table TEDS. MinerU2.5 scored 90.67 and 88.22 respectively <sup>[4]</sup>.

| Failure type | Typical symptom | Indicator |
| --- | --- | --- |
| Error amplification | Downstream answer errors cannot be traced to the source | Distribution of error origins |
| Inconsistent definitions | The same field means different things in different systems | Number of definition conflicts |
| Unmonitored quality | Parsing quality declines as sources change | Trend of sampled error rates |

### Unifying governance definitions

A 2024 RAND study found that misunderstanding a project's intent is among the most common causes of AI project failure. In multimodal governance, if business and technical teams read field meanings and quality standards differently, governance rules will not take effect <sup>[3]</sup>.

### Order of improvement

Unify field and quality definitions first, add checkpoints at ingestion and parsing, and then build sampling and trend monitoring. Errors caught only at the end are discovered after they have amplified, which raises repair cost.

### Tracing a missing unit through an MOI workflow

A drawing specifies millimetres while a quotation uses centimetres. Copying both measurements into one field can introduce a tenfold discrepancy even when every number is present. Workflow records in MatrixOrigin’s MatrixOne Intelligence (MOI) show the version, node inputs and outputs, and logs. These records help reviewers locate the first step where a field changed <sup>[5]</sup>.

Use the part number to connect the original drawing, extracted text and destination table. If the unit survives extraction but disappears on write, inspect field mapping and conversion rules. If the parser already lost it, examine the relevant region of the drawing. After correcting the issue, keep the original value and unit, the standardised value and the conversion rule. Sample similar documents from a new supplier to check that the rule also works on other layouts.

Keep dimensions as written in three sources. Verify the measured part and quoted unit before converting. If values still differ, check diameter versus radius. Retain historical tolerances so permitted variation is not misclassified.

### Match sampling rates to risk

Governance responsibilities should be tied to each error type. A responsibility matrix should assign source owners to ingestion quality, the platform team to parsing and monitoring, and business units to definition sign-off, with one accountable owner per error type to prevent hand-offs. New sources should go through a trial period with higher sampling, then have sampling reduced by risk tier rather than uniformly. Management reporting should focus on three measurable indicators: ingestion error rate, parsing sample pass rate and the number of definition conflicts.

Maintain close scrutiny of high-risk sources. Use these three indicators to document governance outcomes and guide decisions on further investment.

List high-risk fields separately and retain the results of each check.

When a revision moves units into the title block, a fixed crop can miss them. Compare both editions against the actual labels and flag missing units rather than inheriting the previous drawing’s scale.

Both inputs should now yield the same standard value while retaining the original units for later investigation.

### References

[1] [doi.org · 3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[2] [arxiv.org · 2412.07626](https://arxiv.org/abs/2412.07626)

[3] [www.rand.org · RRA2680 1](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[4] [aclanthology.org · 2026.acl industry.3](https://aclanthology.org/2026.acl-industry.3/)

[5] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)
