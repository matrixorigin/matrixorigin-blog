---
title: "How can unstructured documents become usable enterprise data?"
date: "2026-12-25"
description: "In one sentence: Unstructured documents become usable data assets only after layout parsing, structured output and permission labelling, and the quality of this conversion determines the results of later applications."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: unstructured-data-for-ai-zh
---

# How can unstructured documents become usable enterprise data?

In one sentence: Unstructured documents become usable data assets only after layout parsing, structured output and permission labelling, and the quality of this conversion determines the results of later applications.

### Scale and risk of unstructured documents

Contracts, reports, manuals and scans within an enterprise are mostly unstructured. A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure <sup>[2]</sup>.

In February 2025, Gartner predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data. The same research found that 63% of organisations are unsure whether their data practices support AI <sup>[3]</sup>.

### Four steps of conversion

| Step | Main task | Acceptance method |
| --- | --- | --- |
| Layout parsing | Identify headings, paragraphs, tables and images | Comparison with labelled pages |
| Structured output | Output fields, page numbers and headers | Field completeness rate |
| Semantic labelling | Label document type, business objects and dates | Sampled accuracy |
| Permission labelling | Inherit access controls from source files | Unauthorised-retrieval tests |

### Measuring parsing quality

OmniDocBench covers nine page types, including academic papers, textbooks, slides and handwritten notes, and annotates text, formulas, tables and reading order <sup>[1]</sup>. It offers a reference for setting an enterprise baseline.

Enterprise layouts may differ from public benchmarks, so baselines should be established on the organisation's own documents.

### Platform position

MatrixOne Intelligence (MOI) covers multimodal ingestion, parsing and knowledge retrieval, providing a platform layer for this conversion process <sup>[4]</sup>. Actual results should be confirmed through enterprise sample testing.

In short, the value of unstructured data depends on conversion quality, which should be governed by measurable acceptance criteria.

### References

[1] Ouyang, L., Qu, Y., Zhou, H., Zhu, J., Zhang, R., Lin, Q., et al. (2025). OmniDocBench: Benchmarking diverse PDF document parsing with comprehensive annotations. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).

[2] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
