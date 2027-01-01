---
title: "How do you choose a parser for complex PDFs?"
date: "2026-12-25"
description: "An architectural catalog places a floor plan on the left, materials on the right and a floor-area table below."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: complex-pdf-parsing-selection-zh
---

# How do you choose a parser for complex PDFs?

### How a designer follows a callout

An architectural catalog places a floor plan on the left, materials on the right and a floor-area table below. A designer locates a room number, checks the legend and looks up its area. Search needs the number. An automated room schedule needs all three linked. Ask readers to trace their path on a sample page and circle the text, graphics and tables behind each answer. Longer paths make relationships more important.

A leader runs from a shared wall across a corridor to a moisture protection note. A text copy keeps both room names and the material but loses the line linking them.

### Group files by the challenge they present

Selectable text may interleave columns. A clear-looking scan may reduce superscripts to a few pixels. Compiled editions may have outdated contents. For each category choose a typical page, a hard page and two consecutive pages. These twelve pages support an initial screen. Use whole documents next to check continuity.

| Material | Comparison question | Relationship to preserve |
| --- | --- | --- |
| Two columns | Which rooms need damp proofing? | Heading and reading order |
| Measurements | What is the area unit? | Number and superscript |
| Plan and key | What does the shading mean? | Legend and location |

Give both outputs to the same designer without product names. Mark room, wall location and material code on the first view and circle anything requiring the source. Open the detailed views and see which uncertainties they resolve. Repeated circles indicate everyday work.

### Choose how MatrixOrigin MOI reads the page

The document parsing node in MatrixOrigin MOI accepts page ranges. Start with standard processing for plain text. For columns, captions or formulas, compare original order with layout reordering in enhanced mode <sup>[1]</sup>. Check that “all dimensions in millimetres” remains next to the dimension table. A shift into the next section can assign the unit to another drawing.

Room identifiers connect the plan to its area schedule. Dropping leading zeroes can collapse distinct codes. Preserve them as text and join on both floor and room to count real matches.

Cover the notes, identify the leader’s origin and locate the matching material row in the output. If this requires reopening the drawing, include that time in schedule preparation.

### Make chapter structure survive splitting

MOI heading enhancement identifies hierarchy. Its hierarchical splitter then divides text at actual Markdown headings and retains source information <sup>[1]</sup><sup>[2]</sup>. If “Basement” merely looks bold, inspect whether it became a heading. Long sections can be split further by length. Check that room numbers and material requirements remain together.

### Compare lettering with visual meaning

Enhanced MOI parsing can read lettering and describe pictures <sup>[1]</sup>. Ask for a room number and an evacuation route from the same drawing. Compare the number character by character and verify the route against the legend and plan. For frequent detail checks, count the steps from a retrieved passage back to its page.

Ask the buyer to trace room codes back to the plan. Repeated equipment room labels on one floor quickly reveal whether the schedule is usable.

### Measure usability with a room schedule

Compare previews and chunks in a test MOI knowledge base <sup>[3]</sup>. Suppose 48 of 50 room identifiers are correct and 45 also match area and material. Identifier accuracy is 96% and usable record yield is 90%. Use the latter for schedules and measure retrieval speed separately for drawing lookup.

Text search, layout reconstruction and usable records have distinct criteria. Following the reader’s actual path reveals which capabilities justify investment.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [docs.matrixorigin.cn · hierarchical chunking](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/hierarchical-chunking.html)
