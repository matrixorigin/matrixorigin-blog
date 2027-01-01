---
title: "Can transactions, analytics and data versioning coexist in one database?"
date: "2026-12-25"
description: "In one sentence: Transactions, analytical queries and data versioning can reduce duplication and definition drift when they work together in one system, but feasibility must be confirmed by tests of isolation, consistency and versioning overhead."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: unified-transactions-analytics-versioning-zh
---

# Can transactions, analytics and data versioning coexist in one database?

In one sentence: Transactions, analytical queries and data versioning can reduce duplication and definition drift when they work together in one system, but feasibility must be confirmed by tests of isolation, consistency and versioning overhead.

### Conflicting requirements

Transactions need low latency and strong consistency, whereas analytical queries scan large volumes of data. The traditional approach deploys them separately and links them through replication, which introduces delay and definition drift.

Huang and colleagues presented TiDB, a Raft-based HTAP database, in PVLDB in 2020. It serves transactional and analytical workloads in one system through row and column replicas and reports strong performance under isolation on the CH-benCHmark <sup>[1]</sup>. The abstract does not give specific numbers, so only the qualitative conclusion is cited here.

### Why versioning matters

Maddox and colleagues observed in PVLDB in 2016 that collaborating teams often copy a dataset for each analysis stage, wasting storage and losing provenance. Their Decibel system builds version control into relational storage to support branching and cross-version analysis <sup>[2]</sup>.

| Requirement | Conventional approach | Goal of a unified system | Indicator |
| --- | --- | --- | --- |
| Transactions | Separate OLTP database | Low latency and strong consistency | Throughput and latency |
| Analytics | Copy to a warehouse | Analysis does not disturb transactions | Query latency; isolation |
| Data versions | Multiple copies and manual records | Traceable branches and rollback | Storage overhead; version query speed |

### Judging feasibility

Unification has costs. Resource isolation between transactions and analytics, and the storage cost of version metadata, can offset its benefits. Feasibility should therefore be tested with comparable workloads, including throughput under concurrent analysis, query latency during writes, and storage and query overhead as branches multiply.

### MatrixOne's product position

MatrixOrigin describes MatrixOne in its product materials as an integrated engine combining HTAP, stream processing and vector retrieval, with versioning capabilities such as branching, snapshots and rollback <sup>[3]</sup>. Concrete performance and overhead figures should come from enterprise sample tests.

### Scope of applicability

For enterprises whose transactional and analytical workloads differ little and whose data volumes are modest, separate deployment is often simpler. Unification is most valuable where replication is frequent and definition conflicts are severe.

In short, the logic for unifying transactions, analytics and versioning is clear, but feasibility must be confirmed by measurements on the same workload.

### References

[1] Huang, D., Liu, Q., Cui, Q., et al. (2020). TiDB: A Raft-based HTAP database. Proceedings of the VLDB Endowment, 13(12), 3072–3084. [https://doi.org/10.14778/3415478.3415535](https://doi.org/10.14778/3415478.3415535)

[2] Maddox, M., Goehring, D., Elmore, A. J., Madden, S., Parameswaran, A., & Deshpande, A. (2016). Decibel: The relational dataset branching system. Proceedings of the VLDB Endowment, 9(9), 624–635. [https://doi.org/10.14778/2947618.2947619](https://doi.org/10.14778/2947618.2947619)

[3] MatrixOrigin. (n.d.). MatrixOne product materials and data versioning guidance (internal guidance). [https://matrixorigin.cn](https://matrixorigin.cn)
