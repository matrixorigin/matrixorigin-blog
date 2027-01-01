---
title: "Why does a drawing disappear when you crop it?"
date: "2026-12-25"
description: "A designer crops a mounting hole from an old drawing to find a bracket. Three parts with circular holes appear, but the bracket is missing."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: drawing-fragment-search-zh
---

# Why does a drawing disappear when you crop it?

A designer crops a mounting hole from an old drawing to find a bracket. Three parts with circular holes appear, but the bracket is missing. The designer widens the crop to include the rib beside the hole. This time the right drawing ranks first.

Only a few lines differ between these hypothetical searches. In MatrixOrigin’s Zhongding case, engineers can upload a crop and see three similar drawings and match evidence from more than two hundred PDFs. The system combines image, text and full-text retrieval.<sup>[1]</sup> Save the query images to investigate why the first one missed.

### A drawing number is searchable. Is the image indexed?

Keep the screenshot that failed. Ask the designer to mark the feature that matters and identify the expected drawing and revision. Search by drawing number, then by full page, then by the crop alone. Use the same account and record the top three results each time.

Start with the document and image indexing template in MatrixOrigin’s MOI AI Studio. Text and images follow separate paths. The text node reports its write count, while the image side shows page rows, visual object rows and file status.<sup>[2]</sup> Check both paths when a drawing number works but a whole-page image fails.

For disabled, check the image indexing switch. For no_indexable_images, inspect the parsed output for usable page or object image references.<sup>[2]</sup> Compare file identifiers in the source list and the actual image index. A file can appear in the former and be absent from the latter.

### Which feature changes the ranking?

Enlarge the region around a mounting hole in stages. Show the hole alone, then a rib, then the edge. The distinguishing feature may be the spacing between rib and edge. Compare when the right drawing first enters the top three to identify how much surrounding structure a useful query needs.

A wider crop might also pick up the part number in the title block. Keep the rib and edge but mask the number in a copy. If rank falls, inspect the contribution of text. If masking the number changes little while removing the rib makes the target disappear, the rib is the clue to keep.

If page reduction obscures the spacing, a larger query cannot recover lost source detail. Open the indexed image at its stored size. If two adjacent holes blur together, extract a clear region from the original file and compare results using the same query.

### Which revision deserves a place in the first three?

Check the revision numbers. If one drawing occupies all three slots with older revisions, group results by drawing number and surface the revision allowed for the job. Keep earlier versions available on demand. Run the original screenshot again and ask the designer which candidate can actually be reused. Save the answer alongside the crop for the next regression test.

Distinguish locating an exact revision from finding a reusable design. Several brackets may suit the required orientation and spacing across machine models. Have designers explain their choice and flag unsuitable dimensions. A later review can then distinguish missing results from an answer key that allowed only one valid drawing. Record the part number the designer used.

For part of its evaluation, ColPali gathered a thousand pages and a hundred questions per topic and measured ranking quality in the first five results.<sup>[3]</sup> For an interface with three slots, count how often the requested revision appears among them. For design reuse, ask the engineer which structure is useful and which dimensions need adjustment.

For the original bracket, the designer now knows to include the rib beside the hole. It is the feature that distinguishes this bracket from similar parts.

### References

[1] [matrixorigin.cn · document intelligence](https://matrixorigin.cn/solution/document-intelligence)

[2] [docs.matrixorigin.cn · document image index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/templates/document-image-index.html)

[3] [arxiv.org · 2407.01449v6](https://arxiv.org/html/2407.01449v6)
