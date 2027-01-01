---
title: "How much does it cost to implement document traceability?"
date: "2026-12-25"
description: "A customer asks whether a machine still qualifies for free repairs."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: document-traceability-implementation-cost-zh
---

# How much does it cost to implement document traceability?

### Which lookup slows warranty checks

A customer asks whether a machine still qualifies for free repairs. Support needs the warranty period, engineering needs serial-number exceptions and the approver needs the original delivery annex. A link to the entire manual may send three people searching through dozens of pages. Watch each role verify a claim and record the steps from opening the citation to reaching a decision. A complete provenance record should identify the edition used for that check. MatrixOrigin MOI lets readers preview the original from a file source <sup>[1]</sup>. Use that view to measure time spent looking through pages.

Serial ranges sit in an appendix and warranty exceptions in the main text. Time the path from serial number to batch and then to the applicable rule to prioritise links.

### Separate three kinds of source material

Policies with stable headings lend themselves to paragraph anchors. Paginated reports require version, page and paragraph. Scanned drawings call for figure identifiers, regions and coordinates that survive zooming. All three need access checks and a viewer, but development effort differs. Inventory fields already available from parsing. Time a sample of reuse, re-extraction and manual backfill separately.

| Backfill example | Items requiring work | Review time |
| --- | --- | --- |
| Paragraph links | 300 articles × 2 min | 10 hours |
| Page checks | 120 reports × 5 min | 10 hours |
| Drawing regions | 60 drawings × 15 min | 15 hours |

Time rotation and zoom on phone photos. Ask a second reader to locate characters under glare. Estimate savings from saved regions by the frequency of repeated checks.

### Price migration of existing MOI indexes

MatrixOrigin MOI can open the original paragraph from a Markdown citation. Older indexes without position data need reparsing and reindexing <sup>[2]</sup>. Sample each archive year and follow existing links. For paginated files, the document parser can pass file and page metadata to downstream nodes <sup>[3]</sup>. Verify coordinate output and viewer support separately before pricing region highlighting for drawings.

Reuse the batch link while checking each serial individually.

Add row links to a daily batch table first and time calls again. Price rarely used drawings by actual views.

### Put a price on human verification

The illustrative backfill requires 35 hours. At RMB 80 an hour for clerks handling the first two groups and RMB 200 for engineers checking drawings, labour totals RMB 4,600. Just 60 drawings account for most of the expense. Start region navigation with frequently serviced models and give other drawings page and figure references until usage justifies wider coverage.

### Budget for evidence quality

Gao and colleagues found that even the best models lacked complete citation support about half the time on ELI5 <sup>[4]</sup>. Allow time to assess whether the cited text supports the model, date and applicable conditions together. Add a chapter to a regularly revised manual and time reindexing, fixing broken links and reviewing historical answers separately.

Ten legacy drawings at eight minutes each need eighty minutes monthly. Annotate on demand, save the results and verify reuse on later visits before deciding the backlog size.

### Compare two verification paths in MOI

Choose material supporting both preview and paragraph navigation. Ask two groups to start from MOI’s file preview or a Markdown citation <sup>[2]</sup><sup>[1]</sup>. If correct verification saves 40 seconds on average across 900 monthly checks, that releases ten hours. Value those hours at the support team’s rate and compare them with reindexing and upkeep.

Quote legacy backfill, viewer development and annual maintenance separately. Multiply verification frequency by time saved per check to compare the labour benefit of finer navigation with upkeep. Reuse the saved location when that drawing is next opened.

### References

[1] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[2] [docs.matrixorigin.cn · 2026](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)

[3] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[4] [aclanthology.org · 2023.emnlp main.398](https://aclanthology.org/2023.emnlp-main.398/)
