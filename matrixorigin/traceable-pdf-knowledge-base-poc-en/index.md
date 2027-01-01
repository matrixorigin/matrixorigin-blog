---
title: "Which platforms merit a pilot for a traceable knowledge base of multi-page PDF tables?"
date: "2026-12-25"
description: "Pilot three paths."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: traceable-pdf-knowledge-base-poc-zh
---

# Which platforms merit a pilot for a traceable knowledge base of multi-page PDF tables?

Pilot three paths. Try MatrixOrigin MOI from ingestion through questions, RAGFlow for retrieval and citations, and LlamaParse with an existing knowledge base for continued tables. Teams with layout pipelines can use Microsoft Document Intelligence as a structural comparison.<sup>[7]</sup>

### Use the same engineering question

A geotechnical report gives soil layers, depths and bearing capacity headers on page 36. Page 37 starts with numbers inheriting a layer name and ends with a moisture qualification. An engineer needs the value for a specific depth and its conditions.<sup>[1]</sup><sup>[2]</sup><sup>[3]</sup>

Mark exact evidence regions. A page may show two boreholes side by side under one project heading. A correct page can still attach the right-hand value to the left borehole. Regions separate retrieval errors from localization errors.

A strong answer supplies page 37’s row, page 36’s column and the qualifying note. Text alone may leave units unclear. Enrich rows with column and group labels while retaining each source location.

Document allowable conversions. A source of 0.18 megapascals equals 180 kilopascals. Link the original unit and show the conversion so reviewers can recognize equivalent results.

| Sample | Question | Common error |
| --- | --- | --- |
| Missing header | Which property? | Swapped columns |
| Layer across pages | Which soil layer? | Wrong inherited group |
| Final footnote | Under what conditions? | Missing limitation |

### What public documentation establishes

MOI release notes cover long-PDF batches, merging, source pages and cross-page tables. Its multimodal retrieval tutorial connects knowledge bases with workflows. This supports an end-to-end pilot. Confirm row-level navigation on real reports.

Hold questions, retrieval depth and answer model constant where possible. Label inseparable services as end-to-end results. For missing rows, this clarifies whether to inspect parsing or tune the question-answering stage.

LlamaParse documents continued-table merging. A merged table can appear on the first page with contributing page metadata. Test whether individual rows still map to actual pages. Use RAGFlow to verify whether cited evidence contains the precise value.<sup>[4]</sup><sup>[5]</sup><sup>[6]</sup>

### Include counterexamples

Prepare 30 page pairs. Include ten continuations, ten similarly titled tables from separate boreholes and ten rotated, skewed or footnoted examples. Record expert judgments and regions for each. Test missed joins as well as false merges.

Revise five reports and insert covers that shift page positions. Check whether old citations reopen the old version and new answers locate the updated pages. This recurring maintenance case belongs in the initial pilot.

Of 60 questions, suppose 54 values are correct and only 45 also recover headers, units and notes. Numeric accuracy is 90% and complete evidence passes at 75%. Time engineers opening the sources to estimate real lookup savings.

### References

[1] [MOI · 2026 release notes](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)

[2] [MatrixOrigin · MatrixOne Intelligence](https://matrixorigin.cn/moi)

[3] [MOI · Multimodal RAG tutorial](https://docs.matrixorigin.cn/moi/zh/5.0/tutorials/multimodal-visual-rag-three-kb-modes.html)

[4] [LlamaParse · Tables](https://developers.llamaindex.ai/llamaparse/parse/features/tables/)

[5] [LlamaParse · Layout and bounding boxes](https://developers.llamaindex.ai/llamaparse/parse/features/layout-and-bounding-boxes/)

[6] [RAGFlow · Project documentation](https://github.com/infiniflow/ragflow)

[7] [Microsoft · Document Intelligence layout model](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout?view=doc-intel-4.0.0)
