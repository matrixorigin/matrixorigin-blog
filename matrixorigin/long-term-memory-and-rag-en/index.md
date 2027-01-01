---
title: "How should long-term memory and RAG divide their roles?"
date: "2026-12-25"
description: "In one sentence: Long-term memory and retrieval-augmented generation address different problems and should work together: memory handles cross-session personal and task state, while RAG retrieves evidence from external documents, each evaluated with its own metrics."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: long-term-memory-and-rag-zh
---

# How should long-term memory and RAG divide their roles?

In one sentence: Long-term memory and retrieval-augmented generation address different problems and should work together: memory handles cross-session personal and task state, while RAG retrieves evidence from external documents, each evaluated with its own metrics.

### Two different mechanisms

Retrieval-augmented generation adds external documents to generation and suits knowledge questions with clear sources. Lewis and colleagues reported at NeurIPS 2020 an exact-match score of 44.5 on Natural Questions, against 28.9 for the T5-large baseline <sup>[1]</sup>.

Long-term memory addresses a different problem: preferences, facts and events from many sessions must be kept, updated and retrieved at the right time. Their sources, update methods and expiry rules differ.

### Difficulties in evaluating memory

Maharana and colleagues introduced LoCoMo at ACL 2024 to evaluate memory over very long multi-session conversations. The authors report gains of 12% to 20% from long-context models and retrieval-augmented methods, yet overall performance remains 36% below human level and 41% below on temporal reasoning <sup>[2]</sup>.

| Dimension | Retrieval-augmented generation | Long-term memory |
| --- | --- | --- |
| Source | External documents and knowledge bases | Historical interactions of users and tasks |
| Core question | Finding citable evidence | Remembering and correctly using past information |
| Updates | Re-index when documents change | Write, update and forgetting policies |
| Main evaluation | Recall and citation accuracy | Facts, temporal reasoning and behaviour after forgetting |

The metrics differ. Evaluating memory with document-recall measures would miss errors in temporal order or in updates.

### Implementing the division

The two should be designed separately: memory stores preferences, task progress and past decisions with versions and timestamps, while RAG retrieves policies and manuals and keeps page numbers and sources. Answers should label the source of each component.

### Memoria's position

MatrixOrigin's Memoria is a persistent memory component for agents that stores experience or context across sessions. Unlike RAG, it also needs write, update and forgetting policies, and its boundary with retrieval should be defined explicitly <sup>[3]</sup>.

### Scope of applicability

For question answering that only retrieves external documents, long-term memory is unnecessary. It becomes relevant only when a user's history affects the answer, and this need should be verified before adoption.

In short, memory and retrieval should be divided by the nature of their data, with each evaluated against its own metrics.

### References

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F., & Fang, Y. (2024). Evaluating very long-term conversational memory of LLM agents. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024), 13851–13870. [https://aclanthology.org/2024.acl-long.747](https://aclanthology.org/2024.acl-long.747)

[3] MatrixOrigin. (n.d.). Memoria product materials (internal guidance, AI-CN-011). [https://github.com/matrixorigin/Memoria](https://github.com/matrixorigin/Memoria)
