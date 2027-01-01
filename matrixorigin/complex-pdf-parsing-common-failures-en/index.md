---
title: "Common causes of failure in complex PDF parsing"
date: "2026-12-25"
description: "A mechanic compares a printed procedure with its export. A sidebar warning now follows step three. Every word survives, but reading order changes the meaning."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: complex-pdf-parsing-common-failures-zh
---

# Common causes of failure in complex PDF parsing

A mechanic compares a printed procedure with its export. A sidebar warning now follows step three. Every word survives, but reading order changes the meaning.

### How a warning became an instruction

OmniDocBench evaluates text, formulas, tables and reading order separately. MonkeyOCR-pro-3B and dots.ocr scored just 0.44 points apart overall and both scored 86.78 on table TEDS. Their reading-order edit distances were 0.128 and 0.053 respectively, with a lower value indicating better ordering <sup>[1]</sup><sup>[2]</sup>.

A scan may include an older text layer beneath a corrected date. Process an image-only copy alongside the original. If only the handwritten revision differs, keep a crop for review. If the whole page is misaligned, check its rotation and how the text layer maps to the underlying image.

### Three principal failure modes

Reading-order errors cluster in two-column papers and mixed-media pages. Table errors often involve merged cells and multi-level headers. Scan quality often varies with resolution, skew and handwritten annotations.

| Failure type | Published reference | Diagnosis |
| --- | --- | --- |
| Reading order | MinerU2.5 edit distance 0.044 (lower is better) <sup>[2]</sup> | Check two-column and mixed-media samples |
| Table structure | olmOCR table TEDS 68.92 <sup>[2]</sup> | Structural comparison on table samples |
| Scan quality | OmniDocBench includes handwritten notes among hard cases <sup>[1]</sup> | Separate statistics for low-quality scans |

### Establishing item-level baselines

Sambasivan and colleagues found in 2021 that 92% of participants had experienced data cascades <sup>[3]</sup>. Parsing errors that go undetected are amplified in indexing and question answering, so item-level baselines are a necessary first step.

### Diagnostic sequence

Build sample sets for each failure type, measure error rates per type, and tune or replace tools for the largest category. If overall scores rise while a category does not improve, that category's error rate should drive the decision.

The mix of layouts in the organisation’s own documents determines how much weight each measure deserves.

### Comparing reading order on a two-column page in MOI

A service manual lists instructions in the left column and troubleshooting notes in the right. If a warning interrupts the sequence after parsing, readers may mistake it for the next instruction. The document parser in MatrixOrigin’s MatrixOne Intelligence (MOI) accepts a page range. Enhanced mode offers original order or layout-based reordering, with a separate setting for formula repair <sup>[4]</sup>.

Parse the affected page and its neighbours in both modes, keeping all other settings fixed. Mark where each instruction begins and ends. Check that warnings remain intact and captions follow the right illustrations. If reordering restores the steps but superscripts or subscripts are missing, test formula repair separately. Recording the two defects independently makes it possible to check both when the parser changes.

Select a two-column report, an equipment manual with captions and a scanned contract with annotations. Label the sequence of headings, paragraphs, tables, images and footnotes on each original page. Check reading order first, cell ownership second and question answering third. If a warning beside an instruction on page six becomes an instruction in the answer, record the source location, parsed text and citation. The MOI AI Studio document parsing node processes complex documents inside a workflow and supplies its output for indexing. Retaining the relationship between cropped images and text helps reviewers distinguish a poor source scan from a parsing or retrieval error.

### Set acceptance criteria by layout

Samples should be stratified by five layouts: two-column papers, mixed text and graphics, scans, formula-dense pages and multi-level headers. Each layer should report reading-order, table and formula metrics separately. Scanned samples should record resolution, skew and the share of handwritten annotations, so that failures can be attributed to the tool or to input quality. A new parameter or tool is adopted only if the target category improves and no other category deteriorates materially. A regression in any category should act as a veto.

Long-term maintenance costs also depend on release frequency, how quickly a supplier or community fixes problems and how much work it takes to adapt the parser to local layouts. Published rankings rarely capture these costs.

Record the source of each sample.

Retain the image where handwriting overlaps print.

Move the sidebar to the opposite side and retest. Readers should identify the same affected step in both layouts.

### References

[1] [arxiv.org · 2412.07626](https://arxiv.org/abs/2412.07626)

[2] [aclanthology.org · 2026.acl industry.3](https://aclanthology.org/2026.acl-industry.3/)

[3] [doi.org · 3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[4] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)
