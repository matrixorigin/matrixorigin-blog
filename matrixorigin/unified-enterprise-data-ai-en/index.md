---
title: "Why do enterprises need a unified data and AI foundation?"
date: "2026-12-25"
description: "In one sentence: When data and AI capabilities are spread across separate systems, enterprises carry ongoing costs of duplication, inconsistent definitions and fragmented permissions; a unified foundation should therefore be planned as a precondition for AI adoption."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: unified-enterprise-data-ai-zh
---

# Why do enterprises need a unified data and AI foundation?

In one sentence: When data and AI capabilities are spread across separate systems, enterprises carry ongoing costs of duplication, inconsistent definitions and fragmented permissions; a unified foundation should therefore be planned as a precondition for AI adoption.

### Hidden costs of fragmented architecture

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure. The study also noted that technical teams without business context often make wrong assumptions <sup>[1]</sup>.

In February 2025, Gartner predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data, and that 63% of organisations were unsure whether their data practices supported AI <sup>[2]</sup>. The problem lies less in models than in how data and infrastructure are organised.

### Key elements of a unified foundation

A unified foundation does not mean merging all systems. Its core is a shared ingestion framework, consistent business definitions, a common permission model and reusable runtime environments.

| Element | Description | Acceptance |
| --- | --- | --- |
| Unified ingestion | Structured and unstructured data share one ingestion framework | Source coverage rate |
| Consistent definitions | Metrics and terms carry the same meaning across applications | Number of definition conflicts |
| Unified permissions | Access control is consistent across data and models | Share of unauthorised access blocked |
| Reusable runtime | Data processing and model serving share environments | Environment reuse; deployment lead time |

### Error propagation as data accumulates

In the 2021 CHI study, 92% of participants reported data cascades, in which upstream problems amplify downstream. In fragmented architectures, the same data is often copied and cleaned several times, and each copy can introduce new deviations <sup>[3]</sup>. A unified foundation reduces these repeated steps.

### MOI's position and sequence of implementation

MatrixOne Intelligence (MOI) is positioned as a Data + AI platform covering multimodal ingestion, parsing, knowledge retrieval and AI application building <sup>[4]</sup>. Planning should unify ingestion and permissions first, then definitions, and only then extend application layers, to avoid launching applications before definitions are settled.

### Scope of applicability

A unified foundation requires substantial upfront investment and joint participation from business and technical teams. For enterprises with narrow use cases and modest data volumes, staged development is usually more prudent.

In short, a unified data and AI foundation reduces duplication and definition risk, provided it is built around clear use cases and measurable acceptance criteria.

### References

[1] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
