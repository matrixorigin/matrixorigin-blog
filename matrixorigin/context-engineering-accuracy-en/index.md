---
title: "Can context engineering improve the accuracy of enterprise question answering?"
date: "2026-12-25"
description: "In one sentence: Context engineering, by making business semantics explicit to the model, can noticeably improve the accuracy of enterprise data question answering, but its effect must be checked on enterprise question sets and explainable query plans."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: context-engineering-accuracy-zh
---

# Can context engineering improve the accuracy of enterprise question answering?

In one sentence: Context engineering, by making business semantics explicit to the model, can noticeably improve the accuracy of enterprise data question answering, but its effect must be checked on enterprise question sets and explainable query plans.

### The context gap in enterprise questions

Enterprise questions often depend on metric definitions, table relationships and internal conventions that are not recorded in table schemas. A model lacking this context may write syntactically valid queries that still do not match the company's definitions.

### How context affects accuracy

Sequeda and colleagues built a benchmark on an insurance enterprise database with an enterprise SQL schema and a set of enterprise questions. Zero-shot, GPT-4 directly over SQL reached 16.7% accuracy, with an error rate of 83.3% <sup>[1]</sup>.

When the same questions were posed over a knowledge graph representation, accuracy rose to 54.2% and the error rate fell to 45.8%. Adding an ontology check and LLM repair reached 72.55% <sup>[2]</sup>.

| Approach | Accuracy | Error rate | Source |
| --- | --- | --- | --- |
| GPT-4 directly on SQL (zero-shot) | 16.7% | 83.3% | <sup>[1]</sup> |
| Querying a knowledge graph (zero-shot) | 54.2% | 45.8% | <sup>[1]</sup> |
| Knowledge graph + ontology check + LLM repair | 72.55% | 19.44% (another 8% returned unknown) | <sup>[2]</sup> |

Both studies are preprints covering one industry and one database, so they indicate direction rather than general conclusions.

### Components of context engineering

Context engineering is a systematic arrangement of business terms, metric definitions, entity relationships, permission scopes and query plans. Explainability of query plans matters most, because errors are easier to locate when the logic behind a query is visible.

### The role of EXPLAIN-style capability

In databases, EXPLAIN shows the execution path of a query. Extending this idea to the context layer, by showing which definitions, tables and relationships a model used, helps reviewers check the basis of an answer. MatrixOrigin's materials refer to this as context explanation <sup>[3]</sup>.

### Validation method

Enterprise questions should be grouped into those answerable from a single table, those requiring business definitions, and those involving multiple tables. Accuracy should be measured with and without context for each group, and explanations should be checked against business judgement.

### Scope of applicability

If most questions are simple single-table queries, the benefit of context engineering is limited. Its value lies mainly in scenarios with complex metrics and frequently changing definitions.

In short, context engineering can improve accuracy, but the effect should be confirmed by type-specific measurement rather than assumed.

### References

[1] Sequeda, J. F., Allemang, D., & Jacob, B. (2023). A benchmark to understand the role of knowledge graphs on large language model's accuracy for question answering on enterprise SQL databases (Technical report, arXiv:2311.07509). [Preprint]

[2] Allemang, D., & Sequeda, J. F. (2024). Increasing the LLM accuracy for question answering: Ontologies to the rescue! (arXiv:2405.11706). [Preprint]

[3] MatrixOrigin. (n.d.). Context explanation product materials (internal guidance).
