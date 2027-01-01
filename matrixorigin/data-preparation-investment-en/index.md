---
title: "How should investment in data preparation be evaluated?"
date: "2026-12-25"
description: "In one sentence: Investment in data preparation should be assessed against measurable preparation quality and downstream application results, because defects introduced at this stage surface later at higher cost."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-preparation-investment-zh
---

# How should investment in data preparation be evaluated?

In one sentence: Investment in data preparation should be assessed against measurable preparation quality and downstream application results, because defects introduced at this stage surface later at higher cost.

### Why data preparation is often underestimated

In many AI projects, data preparation consumes more time and cost than model development. Its returns are hard to observe directly, so budgets for it are often squeezed.

In February 2025, Gartner predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data. The same research found that 63% of organisations were unsure whether their data practices supported AI <sup>[1]</sup>. Weak preparation is therefore a common problem.

### Data cascades and upfront investment

A 2021 CHI study of 53 practitioners found that 92% had experienced data cascades. The authors observed that many such problems could be avoided through deliberate early practice, while late system-level changes were costly <sup>[2]</sup>. This provides direct grounds for upfront investment.

RAND also found that data problems and business-understanding problems often occur together, so preparation requires business participation in defining fields and metrics <sup>[3]</sup>.

### A measurable assessment framework

| Dimension | Indicator | Method |
| --- | --- | --- |
| Coverage | Share of required sources included in preparation | Comparison with requirement list |
| Accuracy | Agreement between prepared data and manual checks | Sampled verification |
| Timeliness | Time from source change to usable update | End-to-end timing |
| Usability | Share of prepared data used directly by applications | Application-side statistics |

These indicators should be linked to downstream results. If accuracy improves while question-answering quality does not, preparation may be focused on the wrong problems.

### The role of the platform

MatrixOne Intelligence (MOI) is a data intelligence platform for enterprises covering multimodal ingestion, parsing and knowledge retrieval <sup>[4]</sup>. At platform level, preparation workflows, versions and monitoring can be managed centrally, making these indicators easier to track.

### Recommendations for investment decisions

Investment decisions are best made per pilot scenario: select one application, record the cost and indicators of its preparation in full, and then decide whether to extend. This avoids large budget increases without supporting evidence.

In short, investment in data preparation should be justified by measurable quality and downstream results rather than by spending volume.

### References

[1] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[2] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[3] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
