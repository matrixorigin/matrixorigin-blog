---
title: "Common causes of failure in enterprise knowledge bases"
date: "2026-12-25"
description: "HR and a traveller receive different limits on the same day. Retain the earlier policy because expenses from last month may still depend on it."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-knowledge-base-common-failures-zh
---

# Common causes of failure in enterprise knowledge bases

HR and a traveller receive different limits on the same day. Retain the earlier policy because expenses from last month may still depend on it.

### Why the old allowance survives an update

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers found that misunderstanding the intent and purpose of a project is among the most common causes of AI project failure <sup>[1]</sup>. If business units and technical teams define an answerable question differently, a system that runs correctly may still not meet real needs.

A July change to travel allowances affects a June trip claimed in August. Check whether the transition clause uses departure, return or submission date. Add a trip spanning two months to see whether the assistant asks for missing dates. Showing the effective period and exceptions explains why two claims filed together can have different limits.

### Weak data foundations

RAND also identified inadequate data as a major cause. In February 2025, Gartner predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data. It found that 63% of organisations lacked data management practices that supported AI or were unsure whether they had them <sup>[2]</sup>.

| Root cause | Symptom in a knowledge base | Check |
| --- | --- | --- |
| Inconsistent definitions | Different answers to the same question across departments | Business sign-off on core question list |
| Weak data foundation | Mixed document versions; stale content | Owner and update-cycle review |
| Insufficient infrastructure | Slow index updates and retrieval | Load and latency tests |

### A retrieval baseline

Lewis and colleagues showed at NeurIPS 2020 that retrieval augmentation substantially improves knowledge question answering, reaching an exact-match score of 44.5 on Natural Questions against 28.9 for the T5-large baseline <sup>[3]</sup>. When a knowledge base fails, the first question is whether retrieval missed the evidence or the answer did not use it.

### Checks before build-out

Before work begins, the business should approve the core questions, assign document owners and agree an update schedule. The technical team should verify capacity for the expected concurrency and frequency of index updates.

### Finding out why MOI still cites a superseded policy

An employee asks about a lodging allowance and receives the old amount even though a new policy has been uploaded. MatrixOrigin’s MatrixOne Intelligence (MOI) shows the processing status of each knowledge base file. File details include the validity period, whether the file is enabled, a preview of parsed content and a history of changes to the chunks <sup>[4]</sup>. Open both policies. Confirm that the new one is ready and check whether the old one is still eligible for retrieval.

Start a new conversation and ask about an exception unique to the new policy in the language employees normally use. If it appears, ask which cities and job grades qualify. Check that the allowance and its conditions come from the same edition. If the file is ready but the clause remains elusive, inspect the preview and chunk boundaries to confirm that both the main text and attachments were included before reprocessing the file.

Ask three real questions about an effective policy, an upcoming revision and a superseded version. A business owner prepares the expected answer, effective date and source page for each. If the same policy changes twice in a year, the index may hold three versions at once. The answer should identify which one applies. The MOI AI Studio knowledge indexing node can retain source metadata while adding document fragments to the index. Store document identifiers, revision numbers and update dates with each item. Users can then check the quoted text and administrators can find fragments that need to be rebuilt when the next version is published.

### Maintain a question set and an update process

The initial acceptance baseline should start from the core question list. Rank questions by frequency and business impact, and build standard answers and source documents first for the highest-ranked ones. These form the first acceptance set. Acceptance tests should cover three cases: consistent answers across paraphrases, correct refusal for out-of-scope questions, and explainable answer changes after document updates. All three cases must pass acceptance. After launch, weekly failure cases should be classified into definition, data and infrastructure causes and tracked in an improvement log with owners and closure criteria.

Record effective dates as well.

Compare searches by trip date and filing date.

Use trips on either side of the effective date and explain each amount. The old policy is valuable when it accounts for the earlier claim.

### References

[1] [www.rand.org · RRA2680 1](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] [www.gartner.com · 2025 02 26 lack of ai ready data puts ai projects at risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] [arxiv.org · 2005.11401](https://arxiv.org/abs/2005.11401)

[4] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)
