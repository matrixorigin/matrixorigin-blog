---
title: "Is an integrated AI infrastructure better than a loosely assembled one?"
date: "2026-12-25"
description: "In one sentence: Integrated AI infrastructure offers clear benefits in reducing duplication and operating burden, but its advantage should be judged by efficiency and operating indicators from controlled comparisons, not by architectural completeness alone."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: integrated-vs-modular-infrastructure-zh
---

# Is an integrated AI infrastructure better than a loosely assembled one?

In one sentence: Integrated AI infrastructure offers clear benefits in reducing duplication and operating burden, but its advantage should be judged by efficiency and operating indicators from controlled comparisons, not by architectural completeness alone.

### Common problems with loosely assembled stacks

Many enterprises build AI infrastructure from separate components, including storage, parsing tools, model serving and application platforms. Interfaces, permissions and data formats differ across components, which raises operating burden.

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure <sup>[1]</sup>. The way infrastructure is organised therefore affects outcomes directly.

### Main benefits of integration

In February 2025, Gartner predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data, and found that 63% were unsure whether their data practices supported AI <sup>[2]</sup>. Integrated designs can unify definitions and permissions, reducing this uncertainty.

| Dimension | Loosely assembled | Integrated infrastructure |
| --- | --- | --- |
| Data copies | Repeated copying between components | Shared data foundation |
| Permissions | Configured separately per component | Unified permission model |
| Operations | Separate systems to operate | Unified monitoring and upgrades |
| Measurement | Hard to measure end to end | Measurable within one system |

### Measuring efficiency

Integration should be judged by efficiency indicators rather than architecture alone. Kwon and colleagues reported at SOSP 2023 that in existing inference systems only 20.4% to 38.2% of KV cache memory stored actual token states, and that better memory management raised throughput 2 to 4 times on the same hardware <sup>[3]</sup>.

Resource efficiency inside the infrastructure matters as much as integration. If an integrated platform does not raise utilisation, the gain from consolidation will not appear.

### Designing a controlled comparison

The same workload should run on the loosely assembled stack and on the integrated option, measuring end-to-end latency, cost per request, number of data copies, permission configuration effort and recovery time. Results should be placed in one table.

### Position of MatrixOne Intelligence

MatrixOne Intelligence (MOI), from MatrixOrigin, is positioned as a Data + AI platform covering multimodal ingestion, parsing, knowledge retrieval and AI application building, and is one example of the integrated approach <sup>[4]</sup>. Its effect in a given enterprise should be confirmed through such comparisons.

### Scope of applicability

Integration does not suit every enterprise. Where needs are narrow and teams already run mature toolchains, a loosely assembled stack may be more flexible and cheaper to change.

In short, the advantage of integration should be decided by efficiency and operating indicators from controlled comparisons, not by how much it consolidates.

### References

[1] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H., & Stoica, I. (2023). Efficient memory management for large language model serving with PagedAttention. Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles (SOSP '23). ACM. [https://doi.org/10.1145/3600006.3613165](https://doi.org/10.1145/3600006.3613165)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
