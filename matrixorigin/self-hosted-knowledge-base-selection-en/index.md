---
title: "How do you choose a self-hosted knowledge base?"
date: "2026-12-25"
description: "Repair shops share a parts manual. Full editions arrive quarterly, yet replacement notices can change three times in a day."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-selection-zh
---

# How do you choose a self-hosted knowledge base?

### Will the replacement notice reach the early shift?

Repair shops share a parts manual. Full editions arrive quarterly, yet replacement notices can change three times in a day. A technician might fit a part after its morning approval was withdrawn that afternoon. Separate these rhythms when selecting a self-hosted knowledge base. Quarterly releases determine bulk throughput. Short notices determine update speed and withdrawal behaviour.

A supplier withdraws a notice at 7:30 and the first mechanic starts at eight using yesterday’s model. Within that half hour the regular search screen needs to make the withdrawal visible.

### Identify what the operator must maintain

MatrixOrigin MOI offers private deployment <sup>[1]</sup>. A private RAG setup needs homes for parsing, knowledge storage, embedding models, indexes and query access as well as original files. Use the same manual to compare what survives initial loading, partial revision and an embedding model change. Regeneration requirements directly affect maintenance windows.

| Example change | Interval to measure | Main concern |
| --- | --- | --- |
| Quarterly edition | Import to full searchability | Batch throughput |
| Urgent replacement | Publication to new answer | Update latency |
| Withdrawal | Deactivation to clean search | Obsolete references |

Have the evening shift withdraw an erroneous notice. If the console shows removal while terminals still display it, compare screen refresh and index completion times.

### Trace how documents enter the library

In the MatrixOrigin MOI data workspace, knowledge bases accept catalog files and tables after external sources enter the catalog <sup>[2]</sup>. Archive manuals and daily notices separately with manufacturer IDs and dates. Choose two revisions with the same filename. Check whether readers can identify the edition and affected models in the preview.

A historical repair must explain why the old part was used, while today’s ticket should point to the replacement. Check both after the notice is withdrawn.

Open an old link on a computer and a service tablet, then search by model. If only fresh searches reflect the change, check whether the old page displays an expiry notice.

### Withdrawal speed matters as much as publication

MOI file information shows activation and validity. Details include chunks and version records <sup>[3]</sup>. Remove a withdrawn notice from retrieval and ask about its unique part number in a new conversation. Existing messages retain earlier answers. Distinguish those historical messages from new retrieval when judging whether retirement worked.

### Check continuity when models change

MOI can reuse existing chunks for a vector rebuild. Queries continue on the previous index until completion, and a failed rebuild retains the old model and index <sup>[3]</sup>. With an 80 GB old index and a 120 GB new one, both occupy 200 GB together. A machine with 100 GB free needs at least 20 GB more plus temporary space.

Keep three versions after two successive corrections. Match each repair date to the notice that was in force.

### Assess everyday maintenance

For nightly updates, inspect MOI workflow state, inputs and outputs and verify the destination library <sup>[4]</sup>. If 14 of 15 notices are searchable, compare time to locate the missing one, ability to reprocess it alone and duplicate behaviour on retries. These checks often happen before work begins. Faster diagnosis means less waiting for the latest material.

Compare publication delay, withdrawal delay and maintenance capacity over the actual update cycle. These determine whether self-hosting fits the repair network.

### References

[1] [matrixorigin.cn · moi](https://matrixorigin.cn/moi)

[2] [docs.matrixorigin.cn · create and sources](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/create-and-sources.html)

[3] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[4] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)
