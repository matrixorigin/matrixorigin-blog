---
title: "How should an enterprise RAG platform be evaluated before launch?"
date: "2026-12-25"
description: "A technician asks which side of the new pump holds the vent valve and how many turns it needs before startup."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-rag-platform-acceptance-testing-zh
---

# How should an enterprise RAG platform be evaluated before launch?

### Which pump drawing supports the answer

A technician asks which side of the new pump holds the vent valve and how many turns it needs before startup. The diagram gives the location, the procedure gives the count and the old model faces the other way. Have technicians identify the model, essential evidence and acceptable answers. List equivalent sets of approved drawings so a different valid source also earns credit.

Two pump generations share an outline drawing but have separate instructions. With an unreadable label, an answer can combine a location from one model and a number from the other.

### Compare retrieval methods on the same queries

VisRAG reported roughly 20% to 40% better end-to-end performance than traditional text pipelines in its experiments <sup>[1]</sup>. To test multimodal RAG, hold queries, generator and candidate count constant. Compare text-only and image-plus-text retrieval. Count complete evidence only when the top five results include both the required diagram and instructions. Check a separate text-only set for useful passages displaced by images.

| Same 100 test queries | Text only | Text and images |
| --- | --- | --- |
| Complete top five | 68 queries | 86 queries |
| Correct answer | 74 queries | 88 queries |
| All three checks pass | 62 queries | 81 queries |

Ask for the symbol and then for the view from in front of the equipment. If a section drawing lacks orientation, record the missing viewpoint for the next engineer.

### Inspect multilevel indexes in MatrixOrigin MOI

MatrixOrigin MOI organizes indexed content at document, paragraph and chunk levels <sup>[2]</sup>. When only the turn count is retrieved, examine the figure number and adjacent instructions. Trace the passage to its parent document and diagram. For identically named valves across models, add the model to the section heading and reindex with other conditions fixed. Check whether the wrong device still appears in the top five.

Left and right reverse with viewpoint. Record the drawing’s orientation, any rotation required to match the equipment and whether the answer states the viewpoint.

Replace the label with a legible one. Check both sources against its suffix and refer any mixed-generation answer for technical review.

### Investigate seven correct but unsupported answers in MOI

ALCE evaluates answers and citations separately <sup>[3]</sup>. In the multimodal example, 88 answers are correct and 81 pass all three checks. Inspect the remaining seven in the source preview of MOI knowledge base chat <sup>[4]</sup>. If the turn count is right but the drawing is outdated, search for images using the pump model and valve location. Whether the current diagram appears helps separate a retrieval miss from a citation error.

### Give critical procedures their own release criterion

Suppose a pilot requires an 80% joint pass rate and zero incorrect start or stop instructions. The multimodal group meets the first target. Review the 19 failures for operational errors. Have the site lead inspect cases that could damage equipment. Until corrected, show only the approved manual and support contacts for those requests.

Where orientation is unclear, count a clarification about viewpoint separately from a missing drawing.

### Trace missing drawings with MOI image embedding results

MatrixOrigin MOI’s image embedding node distinguishes considered sources from indexed sources and counts page and visual object rows separately <sup>[5]</sup>. If a valve diagram never appears, first verify the manual entered the image index. If it did, search with a reference image <sup>[4]</sup>. Compare with text results to decide whether figure numbers and component aliases would help. Try a cropped area around the valve as a query to see whether local features retrieve the full diagram.

The diagram and instructions work together when a technician can verify valve location, model and turn count in one answer. Track those three details in repeat tests. The technician should identify the side they face and its drawing number unaided.

### References

[1] [arxiv.org · 2410.10594](https://arxiv.org/abs/2410.10594)

[2] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)

[3] [aclanthology.org · 2023.emnlp main.398](https://aclanthology.org/2023.emnlp-main.398/)

[4] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[5] [docs.matrixorigin.cn · image embedding](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/image-embedding.html)
