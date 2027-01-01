---
title: "Common causes of failure in document traceability"
date: "2026-12-25"
description: "Two replacement sections require on-site service and return shipping respectively."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: document-traceability-common-failures-zh
---

# Common causes of failure in document traceability

Two replacement sections require on-site service and return shipping respectively. A working link shows authentic text but omits the model heading that determines which applies.

### The link works but opens the wrong model

Yu and colleagues note at ICLR 2025 that converting documents to text can discard layout and image information <sup>[1]</sup>. If page numbers and coordinates are not recorded during parsing, an answer cannot be returned to a specific location.

OmniDocBench evaluates parsing across nine PDF page types and annotates reading order and table structure separately, so parsing quality itself must be measured item by item <sup>[2]</sup>.

A cover and three contents pages turn printed page ten into viewer page fourteen. Show the chapter, printed number and file position. If the contents grow by a page, relocate the quotation by its heading and wording before updating the link. Readers using either edition can then check the same passage.

### Chunks that do not map to the source

The retrieval-augmented framework of Lewis and colleagues at NeurIPS 2020 depends on inspectable sources. If chunk boundaries do not match source paragraphs, a correctly cited chunk is still hard to locate in the original <sup>[3]</sup>.

| Failure type | Typical symptom | Check |
| --- | --- | --- |
| Lost location data | Answers carry no page or coordinates | Field completeness check on parser output |
| Chunk mismatch | Chunk content cannot be found on the source page | Chunk reconstruction test |
| Non-text not traceable | Table or figure citations point to the wrong region | Manual check of region coordinates |

### Minimum requirements for traceability

For paginated documents, retain the version, page number, region coordinates and a mapping between chunks and source paragraphs. With just a filename, reviewers have to search the entire document. Even a page number can leave a value in a dense table hard to verify without its location on the page.

### Acceptance method

Measure citation accuracy on a real question set and attribute each wrong answer to lost location data, chunk mismatch or failed non-text traceback. The attribution sets the order of improvement.

Public benchmark metrics are scored per page and do not directly describe traceability on enterprise documents, so enterprise samples must be used for verification.

### Checking citations to identically titled clauses in MOI

A service manual has two sections called “Replacement conditions”, one for standard models and one for custom models. A citation can open the right manual and still mislead the reader by jumping to the wrong model. MatrixOrigin’s MatrixOne Intelligence (MOI) can navigate from a Markdown citation in a knowledge base answer to its source paragraph. Older indexes that lack location information require fresh parsing and indexing <sup>[4]</sup>.

Write a question for each clause. Open each citation and check the parent heading, applicable model and qualifying conditions. Insert a paragraph at the beginning of the document, update the index and ask again to verify that the citation still lands in the right place. For PDFs with parts diagrams, record the source page, figure number and target region separately and verify the labels. Score the two tests separately to distinguish text-location errors from image-location errors.

Distinguish citations at file, page and passage level. Give a reviewer an answer with its citation, set a time limit, and record whether the reviewer finds the original sentence and correct version. In an illustrative twenty-question test, eighteen answers may be correct but only fourteen trace to the original sentence. Answer accuracy is then 90 percent and verifiable evidence is 70 percent. MOI AI Studio can index parsed content with its source metadata, so citations in the answer should connect to the appropriate original. For tables, check column headings, rows and measurement units, and keep a crop of the page.

### Match verification depth to the use case

Acceptance should match the use case. Internal reference answers can accept file- and page-level traceability, whereas compliance or external-commitment answers require paragraph- or region-level verification with human review. When a parsing tool is replaced or upgraded, the same cross-layout sample set should be used for regression testing to confirm that page, coordinate and chunk mappings remain intact, with results archived alongside version numbers. Reviewers should see the source page with highlighted page numbers and regions, which lowers verification cost and makes citation-accuracy measurements more consistent.

Show the parent heading to distinguish the two models.

Read up to the model heading and down to the exception. Both relationships determine whether the passage applies.

### References

[1] [arxiv.org · 2410.10594](https://arxiv.org/abs/2410.10594)

[2] [arxiv.org · 2412.07626](https://arxiv.org/abs/2412.07626)

[3] [arxiv.org · 2005.11401](https://arxiv.org/abs/2005.11401)

[4] [docs.matrixorigin.cn · 2026](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)
