---
title: "What should you test in a private deployment proof of concept?"
date: "2026-12-25"
description: "A furniture maker wants internal access to finish catalogs. Which cabinets accept a finish, is it available in matte and which edging matches?"
lang: en
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  zh: enterprise-private-deployment-poc-tests-zh
---

# What should you test in a private deployment proof of concept?

### Two swatches differ by one letter

A furniture maker wants internal access to finish catalogs. Which cabinets accept a finish, is it available in matte and which edging matches? Test uploads, parsing, search and original viewing in one workspace. Invent finish codes and compatibility mappings so earlier content cannot obscure the source of an answer.

Place glossy and matte finishes on facing pages. Their codes differ only in the last letter and the thumbnails look alike, but they require different edge strips.

### Prepare three file sizes

Prepare twelve one-page cards with one finish and edging code each, three 20-page illustrated catalogs and a 100-page archive with rotated scans. These total 172 pages. Ask comparable product questions in each group. Measure short-file time to first retrieval and whether a long import slows concurrent searches.

| Sample | Action | Expected observation |
| --- | --- | --- |
| 12 single cards | Upload and query each | Correct edging per finish |
| 3 illustrated catalogs | Search during import | Old items remain available |
| 100-page archive | Check first, middle and last pages | Images and pages match |

Add a near match. Have a store adviser mark finish code, surface and edge strip and circle the critical difference. Test separately and then together. If only the mixed run fails, save the leading candidates and identify which shared feature obscured that difference.

### Check each stage in the deployed environment

MatrixOrigin supports private MOI deployment <sup>[1]</sup>. Use the proposed internal environment, models and storage. Inspect input, workflow version and node outputs in MOI run records <sup>[2]</sup>. If a visible card cannot be retrieved by code, check the recognized identifier and the index destination. This separates a readable file from successful retrieval.

Place the strip code on the back only and check that the images stay paired.

Mask the final letter in a phone photo. Ask for a clearer label before choosing the strip and include the reshoot in elapsed time.

### Use near-identical product codes

Give light and dark oak codes differing only in their last digit and assign separate edgings. Test the private RAG installation by exact code and by asking for the darker finish. MOI’s indexing node returns actual rows written, destination table and embedding model <sup>[3]</sup>. Retain these details and repeat with a different test model to compare exact and conversational lookup.

### Observe concurrent searches

Run 20 searches for one user, then 20 each for five users during archive import. Measure time to first result and completion. Add five users without import to separate concurrency from ingestion. Compare all three runs to see whether extra capacity or rescheduling addresses the delay.

### Make occasional failures reproducible

For a failed preview, filter the current account’s workspace requests by time and status in MOI AI Studio operation logs. Note request ID and duration <sup>[4]</sup>. Reopen the same page and a known good card. Failures limited to large images suggest investigating image processing and transfer first. Compare the same image at quiet and busy times to isolate the difference.

Query old and new finish codes during upload. Repeat after processing to distinguish ingestion delay from misreading a code.

Small cards expose waiting time, long catalogs test sustained processing and near matches reveal precision. Run all three in the proposed environment to compare deployment options.

### References

[1] [matrixorigin.cn · moi](https://matrixorigin.cn/moi)

[2] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)

[3] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)

[4] [docs.matrixorigin.cn · logs](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/monitoring/logs.html)
