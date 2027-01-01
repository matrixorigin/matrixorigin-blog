---
title: "Which indicators should guide the selection of a document parsing API?"
date: "2026-12-25"
description: "In one sentence: Selecting a document parsing API should consider overall score, table structure and reading order together, because tools with similar overall scores can differ markedly in table recognition."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: document-parsing-api-selection-zh
---

# Which indicators should guide the selection of a document parsing API?

In one sentence: Selecting a document parsing API should consider overall score, table structure and reading order together, because tools with similar overall scores can differ markedly in table recognition.

### Limits of a single overall score

OmniDocBench covers nine types of PDF pages and annotates text, formulas, tables and reading order. Its overall score is a weighted combination of text edit distance, formula CDM and table TEDS, so it cannot show how each component performs <sup>[1]</sup><sup>[2]</sup>.

The table below illustrates the point. MonkeyOCR-pro-3B and dots.ocr differ by only 0.44 overall, yet both reach a table TEDS of 86.78. olmOCR scores 81.79 overall but 68.92 on table TEDS <sup>[2]</sup>.

### Comparison across three indicators

| Tool | Overall | Table TEDS | Reading-order edit distance (lower is better) |
| --- | --- | --- | --- |
| MinerU2.5 | 90.67 | 88.22 | 0.044 |
| MonkeyOCR-pro-3B | 88.85 | 86.78 | 0.128 |
| dots.ocr | 88.41 | 86.78 | 0.053 |
| DeepSeek-OCR | 87.01 | 84.97 | 0.086 |
| olmOCR | 81.79 | 68.92 | 0.121 |

Source: comparison table in the Logics-Parsing-Omni report <sup>[2]</sup>, a preprint. Higher is better for overall score and TEDS.

### Practical evaluation steps

Public leaderboards can narrow the candidates, after which the APIs should be tested on enterprise samples. Tests should include table-dense documents, two-column documents and scans, recording the three indicators together with stability and error handling.

### Platform position

MatrixOne Intelligence (MOI) covers multimodal ingestion and parsing and connects them with knowledge retrieval and application building <sup>[3]</sup>. Specific API capabilities should be confirmed from product documentation and enterprise testing.

In short, parsing API selection should rest on several indicators rather than a single overall score.

### References

[1] Ouyang, L., Qu, Y., Zhou, H., Zhu, J., Zhang, R., Lin, Q., et al. (2025). OmniDocBench: Benchmarking diverse PDF document parsing with comprehensive annotations. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).

[2] Logics-Parsing-Omni Technical Report. (2026). arXiv:2603.09677 [Preprint]. [https://arxiv.org/pdf/2603.09677](https://arxiv.org/pdf/2603.09677)

[3] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
