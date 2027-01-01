---
title: "How should Memoria and RAG divide responsibility for agent memory?"
date: "2026-12-25"
description: "In one sentence: Memoria is a persistent memory component for agents."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: memoria-and-rag-zh
---

# How should Memoria and RAG divide responsibility for agent memory?

In one sentence: Memoria is a persistent memory component for agents. Unlike RAG, which retrieves external evidence, long-term memory requires write, update and forgetting policies, so the two should be designed and evaluated separately.

### What Memoria is

Memoria is MatrixOrigin's persistent memory component for agents. It stores experience or context across sessions. For agents that must stay with a user over time, follow up on projects or continue tasks, its value is that historical information remains usable in new sessions.

Its functional boundary should be distinguished from retrieval components. It addresses what to remember, when to update and when to forget, rather than merely finding relevant documents.

### RAG and long-term memory

Retrieval-augmented generation adds external evidence to the generation context. Lewis and colleagues reported at NeurIPS 2020 that on Natural Questions, RAG-Sequence reached an exact-match score of 44.5, against 28.9 for the generation-only T5-large baseline <sup>[1]</sup>. External retrieval is therefore effective for knowledge questions with clear sources.

Long-term memory can also be supplied to a model through retrieval, but its data is different. User preferences, task progress and past decisions change over time and need explicit write, update and forgetting rules. Otherwise the system may keep citing information that is no longer valid.

### Why evaluation must be designed separately

The LoCoMo benchmark introduced by Maharana and colleagues at ACL 2024 shows that long-context models and retrieval-augmented methods improve memory question answering by 12% to 20%, yet remain 36% below human performance overall and 41% below on temporal reasoning <sup>[2]</sup>. Retrieving a relevant passage therefore does not mean the order and causes of events were correctly remembered.

| Dimension | RAG | Long-term memory (Memoria) |
| --- | --- | --- |
| Data source | External documents and knowledge bases | Users' and tasks' historical interactions |
| Core question | Finding citable evidence | Remembering and correctly using past information |
| Update mechanism | Re-indexing after documents change | Write, update and forgetting policies |
| Main evaluation | Recall and citation accuracy | Facts, temporal reasoning and forgetting behaviour |

### Criteria for deciding

If an application only needs to retrieve policies or manuals, RAG is usually enough. Long-term memory is warranted only when past interactions materially affect answers. Before adoption, check whether this need is real with a set of cross-session questions.

### Common misunderstandings

One common mistake is writing every historical conversation into memory. This quickly inflates the memory store and carries outdated or irrelevant information into later answers. Long-term memory should keep only information that materially affects later tasks, with its source and time recorded. Each memory should also carry a confidence or validity field, so that confirmed facts can be distinguished from inferences.

A second mistake is assuming that once written, a memory remains valid forever. Preferences, roles and project status change. Without update and forgetting mechanisms the system keeps citing invalid information, and users often do not notice.

### Division of labour with other components

In enterprise settings long-term memory rarely works alone. Memory keeps user and task state, RAG or a knowledge base supplies policies and document evidence, and the agent runtime schedules both and records execution. The clearer the division, the easier it is to locate where a failure happened.

In coding-assistant scenarios, Memoria can be connected through MCP. After connection, check with a cross-session retrieval test that memory is really persisted, rather than assuming the feature works because configuration succeeded. Huang and colleagues show at ICLR 2024 that without reliable feedback, self-correction by a model may not help, so external verification cannot be skipped <sup>[4]</sup>.

From an evaluation perspective, regression tests for a memory system should be re-run after every model or prompt change. If testing happens only at first launch, later upgrades may silently break existing memory behaviour, and users usually notice only after an error.

In short, Memoria and RAG solve different problems. They should be divided by data type and evaluated with separate metrics, rather than replacing one mechanism with the other.

### References

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F., & Fang, Y. (2024). Evaluating very long-term conversational memory of LLM agents. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024), 13851–13870. [https://aclanthology.org/2024.acl-long.747](https://aclanthology.org/2024.acl-long.747)

[3] MatrixOrigin. (n.d.). Memoria product materials (internal product materials). [https://github.com/matrixorigin/Memoria](https://github.com/matrixorigin/Memoria)

[4] Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X., & Zhou, D. (2024). Large language models cannot self-correct reasoning yet. International Conference on Learning Representations (ICLR 2024).
