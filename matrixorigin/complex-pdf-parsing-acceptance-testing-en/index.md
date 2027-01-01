---
title: "How should complex PDF parsing be tested before launch?"
date: "2026-12-25"
description: "Engineers reading a maintenance procedure check the applicable model, sequence and cautions."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: complex-pdf-parsing-acceptance-testing-zh
---

# How should complex PDF parsing be tested before launch?

### Where a warning belongs

Engineers reading a maintenance procedure check the applicable model, sequence and cautions. On a two-column page, a reset step from the right column could appear before the isolation instruction on the left even if every word is recognised. Ask a subject expert to annotate the order of titles, prose, warnings and captions. Flag units, superscripts, subscripts and minus signs that alter the meaning.

A warning applies only to one model in the right column. In plain text it appears after the general instructions on the left. Readers could choose the wrong procedure.

### Interpret each metric

On OmniDocBench, the MinerU2.5 paper reports 90.67 overall, table TEDS of 88.22 and reading-order edit distance of 0.044 <sup>[1]</sup>. Higher TEDS means closer structure. Lower edit distance means a closer sequence. Sample by origin, clarity and layout. Reserve complete documents for blind testing so near-identical pages from one manual do not appear in both tuning and acceptance sets.

| Example test | Unit checked | Correct and rate |
| --- | --- | --- |
| Column order | 50 page sequences | 48 pages, 96% |
| Formula symbols | 200 critical symbols | 199 symbols, 99.5% |
| Table units | 100 field and unit pairs | 100 pairs, 100% |

Have a manual editor start normally and a colleague resume a saved result. Compare model, warning location and sequence. Preserve the initial view if one path is stale, even if refreshing fixes it. People may act on the first answer.

### Compare original and reordered layouts in MOI AI Studio

The document parser in MatrixOrigin’s MOI AI Studio accepts page ranges. Enhanced mode offers original order, layout reordering and formula repair <sup>[2]</sup>. Include neighbouring pages when retesting a sequence error. Compare paragraph positions with other settings fixed. Run a separate formula trial to inspect denominators, exponents and brackets. If only a low-resolution scan fails, test a clear original of the same page before requesting a rescan.

Have a reader transcribe ambiguous symbols from the output. Mark missed minus signs beside rules and superscripts near headers on the original for direct comparison after changes.

Move the warning to the end of the same section. Ask readers to mark the affected model in each layout and compare the scope.

### Check units in the MOI chunk editor

Load the maintenance chapter into a MatrixOrigin MOI test knowledge base. Compare the file preview with chunks in source order, then sort by retrieval priority to see which passage appears first <sup>[3]</sup>. If the preview says “tolerance of five millimetres” but retrieval gives only “five”, merge the fragments in the active version. Repeat the question and ask the engineer for the model, value and unit. Repeat the query using the device abbreviation to see whether the same limitations still appear in full.

### Decide what can publish automatically

The example has one incorrect formula symbol. A missing minus sign in a tolerance changes the maintenance decision. Require exact matches for critical values and set a separate tolerance for cosmetic defects. Route affected documents to reviewers. After correction, add fonts, similar glyphs and scan angles to check that the fix generalises.

After fixing minus signs, check rules and page dividers for spurious mathematical symbols.

### Preserve original pages across MOI batches

Hold back a long manual and use MOI page ranges to process it in two batches. Retain sources and page numbers in the document array when combining outputs <sup>[2]</sup>. Check the ends of the second batch and a chapter spanning both. If numbering restarts, an engineer may find the wrong page despite a correct formula. Record that integration defect.

A parsed manual becomes useful when technicians find each step in order, read the signs in formulas and recover the correct measurement and unit for the equipment model. Use the marked source page for the recheck.

### References

[1] [aclanthology.org · 2026.acl industry.3](https://aclanthology.org/2026.acl-industry.3/)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [docs.matrixorigin.cn · chunks semantics](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chunks-semantics.html)
