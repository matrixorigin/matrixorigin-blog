---
title: "What samples should you use in a proof of concept for complex PDF parsing?"
date: "2026-12-25"
description: "A laboratory textbook combines columns, numbered equations, plots and observation tables."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: complex-pdf-parsing-poc-tests-zh
---

# What samples should you use in a proof of concept for complex PDF parsing?

### Can a student reconstruct the curve?

A laboratory textbook combines columns, numbered equations, plots and observation tables. Take a chapter with an electronic original and produce a paper scan and a slightly skewed photocopy. With content fixed, observe when symbols disappear. The original supplies the reference sequence, formulas and captions.

A solid curve denotes room temperature and a dashed curve heating. Move the legend below the figure. Reversing the two series changes the conclusion even if every tick is correct.

### Cover four challenges in sixteen pages

Choose four pages each for columns and illustrations, mathematical notation, graphs with legends and long sections with nested headings. The three editions produce 48 page instances. Preserve page order, especially captions on a following page and equation definitions on a preceding one. Such cases reveal broken context.

| Sample | Controlled change | Meaning to preserve |
| --- | --- | --- |
| Two-column steps | Move image between columns | Original sequence |
| Exponents | Reduce scan clarity | Correct signs and powers |
| Plot and legend | Copy in greyscale | Correct series labels |

Let a lab instructor change one of condition, line style and peak unit while keeping the rest fixed. Predict the effect before seeing an answer, then reverse submission order. A system that always prefers the last upload may pass the first round and fail the second.

### Ask the same question under both reading orders

Enhanced document parsing in MatrixOrigin MOI offers reading order options <sup>[1]</sup>. End the left column with “record initial temperature” and begin the right with “read again after ten minutes”. Compare original order with layout reordering. Ask which reading is the baseline. If a time printed in a figure becomes a step, locate its entry into the text.

A monochrome copy removes colour clues. Check whether line style alone still supports the answer.

Ask a student unfamiliar with the original for the heated peak and the legend entry supporting it. This tests both the reading and its association with the curve.

### Choose formulas whose outputs expose errors

Prepare formulas with coefficients of ten to the minus three and ten to the plus three. The values differ by a factor of one million. In MOI, hold other settings fixed and compare formula repair on and off <sup>[1]</sup>. Substitute identical inputs and recalculate to detect changes to exponents, brackets and denominators.

### Check whether headings stay with their content

Put two sections titled “Results” under different experiments. MOI’s hierarchical splitter uses Markdown headings and retains source metadata <sup>[2]</sup>. Compare a version using bold text alone. If readings become mixed, trace the original page, parsed text and chunks to find where the heading first disappeared.

### Repeat with an unfamiliar layout

Repeat the four challenges with another publisher’s fonts, captions and headers. Compare source order and retrieval priority in MOI’s chunk editor <sup>[3]</sup>. If a plot surfaces without its legend, inspect whether splitting separated the graph from its explanation. Ask a reader to infer the experimental conditions from the retrieved material alone. This checks whether text and image still explain the result together.

Ask for the heated maximum without naming the figure or chapter, then add the figure number. Success only on the second attempt points to missing retrieval clues.

Pair each page change with an answerable question. Order, calculated results and chart meaning then reveal which files are suitable for bulk processing. Ask the student to identify the exact scale mark used.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [docs.matrixorigin.cn · hierarchical chunking](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/hierarchical-chunking.html)
