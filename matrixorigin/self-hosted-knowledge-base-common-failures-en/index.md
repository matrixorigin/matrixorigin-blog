---
title: "Common causes of failure in self-hosted knowledge bases"
date: "2026-12-25"
description: "Answers still arrive, but a new notice is missing. Synchronisation stopped three days ago while existing search traffic continued normally."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-common-failures-zh
---

# Common causes of failure in self-hosted knowledge bases

Answers still arrive, but a new notice is missing. Synchronisation stopped three days ago while existing search traffic continued normally.

### Yesterday’s files are visible but today’s are missing

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified weak infrastructure as a leading root cause of AI project failure <sup>[1]</sup>. Self-hosting means the enterprise carries index updates, upgrades and recovery. Without operating capability, a knowledge base may slow down or go stale as it grows.

If a personal account reads a shared folder, disabling it can stop updates while older results still look healthy. Add a file with a unique phrase, wait one scheduled cycle and search as a normal user. Check the last successful read, service permissions and folder scope on failure.

### Weak data management

In February 2025 Gartner reported that 63% of organisations lacked data management practices supporting AI or were unsure whether they had them. It predicted that through 2026 organisations would abandon 60% of AI projects lacking AI-ready data <sup>[2]</sup>. Without an owner, superseded documents can linger in the knowledge base after a policy changes.

| Failure type | Typical symptom | Check |
| --- | --- | --- |
| Insufficient operations | Delayed index updates and upgrades | Recorded upgrade and recovery drills |
| Weak data management | Mixed versions and stale content | Owner and update-cycle review |
| Unverified retrieval quality | Recall and citations fall short after launch | Recall and citation tests on an enterprise question set |

### Verifying retrieval quality

Lewis and colleagues showed at NeurIPS 2020 that retrieval augmentation substantially improves knowledge question answering, with RAG-Sequence reaching 44.5 exact match against 28.9 for the generation-only baseline <sup>[3]</sup>. That result comes from a public benchmark, so retrieval quality should be verified separately on enterprise questions before launch.

### Checks before the decision

Before choosing self-hosting, confirm that the team can carry index updates, upgrades and recovery in daily operation, and complete at least one recovery drill. If these conditions are not met, a managed service may be used first and migration considered once operating capability matures.

### Rehearsing a vector index change in MOI

Self-hosting teams changing embedding models can overlook what users see while the index is rebuilt. MatrixOrigin’s MatrixOne Intelligence (MOI) lets administrators change the embedding model and vector dimensions for a knowledge base’s text or image index. The rebuild uses existing chunks to calculate new vectors. Retrieval and question answering continue to use the original index until the job completes. If it fails, the previous model binding and index table remain in place <sup>[4]</sup>.

Start with an illustrated repair manual. Record the part numbers and illustrations retrieved with the old index. Initiate an update in a test environment, then repeat the queries during the rebuild and after completion. Record job status, response time, manual version and figure numbers. If text retrieval remains stable but many illustrations go missing, check the image index configuration and rebuild progress separately before extending the change.

Begin a self-hosted trial with a small set of actual files. Record environment version, storage use, daily document additions and recovery time. If two hundred files averaging ten pages arrive each day, use a seven-day observation to estimate a monthly increase, then allow temporary capacity for rebuilding the index. MOI deployment calls for permissions and resources configured for the delivered version. Keep a record of connectors, parsing and indexing settings. Before an upgrade, save questions with their expected source text; replay them afterward and investigate changed citations against document, permission and parsing changes.

### Document recovery drills in the runbook

For self-hosting, start with a smaller document set and expand gradually after a stable operating period, so that operations and retrieval problems surface before growth and are cheaper to fix. Index rebuilds, version rollback and data cleanup should be written into the runbook and drilled regularly, with drill records covering duration, problems and fixes. Explicit service-level objectives for query response time and maximum index-update delay should be set as operating criteria, and security patches and dependency updates should be validated in a test environment before production.

Check the last successful read of a new file.

Track the first successful lookup of a fact unique to the latest file each day to detect stale ingestion before a user reports it.

### References

[1] [www.rand.org · RRA2680 1](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] [www.gartner.com · 2025 02 26 lack of ai ready data puts ai projects at risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] [arxiv.org · 2005.11401](https://arxiv.org/abs/2005.11401)

[4] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)
