---
title: "What criteria should guide the choice of a self-hosted knowledge base?"
date: "2026-12-25"
description: "In one sentence: Choosing a self-hosted knowledge base should focus on three criteria, data control, retrieval quality and operating capacity, because public research and forecasts suggest that infrastructure and data management determine whether a knowledge base keeps running."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-criteria-zh
---

# What criteria should guide the choice of a self-hosted knowledge base?

In one sentence: Choosing a self-hosted knowledge base should focus on three criteria, data control, retrieval quality and operating capacity, because public research and forecasts suggest that infrastructure and data management determine whether a knowledge base keeps running.

### Why organisations choose self-hosting

Enterprises choose self-hosted knowledge bases for data control, compliance and customisation. Self-hosting, however, means taking full responsibility for deployment, upgrades and security, so the decision should depend on the organisation's operating capacity.

### Three selection criteria

| Criterion | Question | Verification |
| --- | --- | --- |
| Data control | Whether documents and indexes stay inside the enterprise boundary | Network egress check; data-flow map |
| Retrieval quality | Whether recall and citations meet business requirements | Tests on a real question set |
| Operating capacity | Whether upgrades, backup and recovery are sustainable | Recovery drill records |

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure <sup>[2]</sup>. The finding bears directly on operating decisions for self-hosted systems.

### A baseline for retrieval quality

The retrieval-augmented framework proposed by Lewis and colleagues at NeurIPS 2020 shows that external retrieval can substantially improve knowledge question answering. On Natural Questions, RAG-Sequence reached an exact-match score of 44.5, against 28.9 for T5-large <sup>[1]</sup>. Retrieval quality should therefore be a core criterion.

These figures come from public benchmarks and do not represent performance on enterprise documents. Retrieval quality should be measured on the enterprise's own question set, recording recall and citation accuracy separately.

### Knowledge management as a prerequisite

A knowledge base depends on supporting processes such as document owners, update cycles and retirement rules. Gartner's February 2025 research found that 63% of organisations were unsure whether they had data management practices suited to AI <sup>[3]</sup>. Many organisations need these foundations before selecting a system.

### Selection process

Business units should first define the core knowledge domains, technical teams should then assess deployment options, and a pilot should test the operating burden. If retrieval quality meets the target but operations exceed the team's capacity, a simpler deployment should be preferred.

### A note on the decision

Self-hosting is not always the best choice. For organisations with lower data sensitivity and limited operating resources, a managed service may be more practical. The choice should balance data boundary, retrieval quality and operating capacity.

In short, the choice should rest on data control, retrieval quality and operating capacity, and be validated through a pilot.

### References

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)
