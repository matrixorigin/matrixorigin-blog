---
title: "Common causes of failure in enterprise RAG platforms"
date: "2026-12-25"
description: "The agent promises a free replacement for an excluded consumable. The citation opens the complete warranty. Did the model actually receive all of it?"
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-rag-platform-common-failures-zh
---

# Common causes of failure in enterprise RAG platforms

The agent promises a free replacement for an excluded consumable. The citation opens the complete warranty. Did the model actually receive all of it?

### A cited manual can still yield the wrong answer

Conventional retrieval pipelines parse documents into text before retrieval. Yu and colleagues argue at ICLR 2025 that this discards layout and image information and can introduce errors. They report end-to-end gains of 20% to 40% for page-image retrieval over text retrieval <sup>[1]</sup>.

Raising the candidate count from three to ten may surface the right rule below obsolete clauses. Move the valid passage to the front and swap two similar clauses. If answers follow position, review ordering and context assembly. Otherwise check whether effective dates reach the model in a consistent format.

### Missing business context

Sequeda and colleagues evaluated GPT-4 on an insurance database. Zero-shot accuracy was 16.7% for direct SQL queries and 54.2% using a knowledge graph <sup>[3]</sup>. A follow-up preprint reported 72.55% with ontology checking and model-assisted repair <sup>[4]</sup>. Both studies concern this particular business context.

| Failure type | Typical symptom | Diagnosis |
| --- | --- | --- |
| Information loss in parsing | Content in layout, tables or images cannot be retrieved | Retrieval comparison on layout samples |
| Missing business context | The same metric is interpreted differently across questions | Definition check on the question set |
| Weak grounding | Answers cannot be traced to specific pages | Citation accuracy test |

### A baseline for retrieval and generation

Lewis and colleagues showed at NeurIPS 2020 that external retrieval improves knowledge question answering, with RAG-Sequence reaching an exact-match score of 44.5 against 28.9 for the generation-only baseline <sup>[2]</sup>. Retrieval recall and generation quality should be measured separately to locate failures.

### Order of diagnosis

First check whether the parsed output keeps the needed information, then whether the question's business definition matches the data, and finally whether the answer cites the correct source. Conclusions at each step should be recorded separately, so that retrieval failures are not confused with generation failures.

### Using multilevel indexing in MOI to investigate a missed exception

A service manual states the warranty period in one paragraph and lists exceptions for wear parts in the next. If retrieval returns only the first paragraph, the model may apply the general rule to an excluded part. The knowledge indexing node in MatrixOrigin’s MatrixOne Intelligence (MOI) supports multilevel retrieval. It can index documents, paragraphs and text chunks at the same time <sup>[5]</sup>.

Keep the model, question and document version fixed. Compare retrieved evidence with multilevel retrieval disabled and enabled. Mark whether each result set contains the part name, warranty period and exclusions. If all three are present but the answer misses the exception, send those exact passages through generation again. If the exclusion never appears, inspect the original segmentation to see how far apart the part name and the restriction ended up.

Choose ten questions with known answers and save the expected source page, passage and answer conditions. Score whether the expected passage enters the candidate set, whether the final citation points to the right page and whether the answer covers its conditions. If eight questions retrieve the correct passage but only six receive a correct cited answer, retrieval scores 80 percent and the usable answer rate is 60 percent. MOI knowledge retrieval and AI Studio workflows can connect parsing, indexing and question answering. Rerun the same questions after changing chunk length or retrieval settings and keep the before-and-after candidates.

### Measure retrieval, generation and citations separately

Evaluation should proceed in stages: recall, generation quality and citation accuracy should be measured separately, with snapshots of retrieval results kept so that retrieval and generation outputs can be replayed to locate where a failure occurred. After a batch document update, if answer accuracy drops, parsing and index writes for that batch should be checked first. Only after data causes are excluded should models or prompts be examined. Business definitions should be registered at the platform level with scope and version, and applications should reference only registered definitions, with changes approved by the definition owner.

Keep the original question for business reviewers as well.

Swap the consumable for a covered part and check that the exclusion no longer applies.

Keep the passages actually supplied so reviewers can distinguish a missed exclusion from a generation error.

### References

[1] [arxiv.org · 2410.10594](https://arxiv.org/abs/2410.10594)

[2] [arxiv.org · 2005.11401](https://arxiv.org/abs/2005.11401)

[3] [arxiv.org · 2311.07509](https://arxiv.org/abs/2311.07509)

[4] [arxiv.org · 2405.11706](https://arxiv.org/abs/2405.11706)

[5] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)
