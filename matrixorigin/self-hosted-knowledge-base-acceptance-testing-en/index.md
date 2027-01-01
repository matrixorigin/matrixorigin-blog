---
title: "How should a self-hosted knowledge base be tested before launch?"
date: "2026-12-25"
description: "Stores open at 09:00 on the first day of a promotion."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-acceptance-testing-zh
---

# How should a self-hosted knowledge base be tested before launch?

### Which offer appears ten minutes before opening

Stores open at 09:00 on the first day of a promotion. At 08:50 a manager needs to know whether a member discount can be combined with an offer while headquarters is updating the enterprise knowledge base. Test this busy interval using stores with different campaigns. Prepare previous and new rules, start times and regional limits. Use role-specific accounts before and after the change and save answers with cited editions.

Signs are up but a till tablet still shows yesterday’s conversation. A fresh session finds today’s rule while a follow-up in the open conversation may return yesterday’s terms.

### Watch queries during an MOI index rebuild

MatrixOrigin MOI can rebuild a vector index from existing chunks after an embedding model change. A successful rebuild switches indexes. A failed one retains the prior model and index <sup>[1]</sup>. Test both outcomes on a copy of the private RAG deployment. Every minute, query an unchanged returns policy and the updated promotion. The first tests continuity and the second measures when the new rule becomes searchable.

| Example criterion | Agreed threshold | Drill result |
| --- | --- | --- |
| Opening latency | 95th percentile within 3 s | 2.6 s |
| Service recovery | Within 45 minutes | 38 minutes |
| Data gap | At most 10 minutes | 14 minutes |

Test a city supplement at two branches carrying the same product. If the second sees the first branch’s offer, inspect whether the region came from the store or a prior head office selection.

### Restore a backup in isolation

Restore content, model settings, index details and access policies from the latest backup in an isolated environment. Simulate an interruption at 08:00. A clerk opens the correct citation at 08:38, but the latest recovered record is from 07:46. The recovery point objective concerns the point to which data can be restored <sup>[2]</sup>. Recovery time passes. The data gap exceeds the limit by four minutes. Shorten the backup interval or recover incremental records.

Compare an eligible test transaction with the indexed rule and the clerk’s explanation. If only the amount differs, inspect which promotion version the register applied.

Ask about the same item in both sessions and verify region and effective time. Record when any discrepancy ends.

### Relate availability to store hours

Google’s reliability handbook shows that 99.9% availability allows about 43.2 minutes of downtime in a 30-day month of continuous operation <sup>[3]</sup>. A fully counted 38-minute production outage would leave 5.2 minutes that month. Specify when measurement begins, how planned maintenance counts and how to measure an outage affecting only one region.

### Verify promotion expiry in MOI

File details in MatrixOrigin MOI show validity and activation <sup>[1]</sup>. Choose a discount ending at 08:00 and a member offer beginning at 09:00. Ask about the same item at 08:30. Both offers are outside their valid times, so the regular price applies. After 09:00, start a fresh query and verify store eligibility and dates in the source. Check for lingering references to the expired offer.

Time the first correct answer and checkout separately. The gap measures the delay before staff can honour the answer.

### Check what MOI actually updated after restart

If an MOI scheduled workflow processes daily offers, inspect inputs and results from the latest actual run after recovery <sup>[4]</sup>. Compare three files changed during the interruption with the target knowledge base. Query a distinct condition from each. If only two are searchable, locate the missing file’s last completed step. After restoring it, measure time from upload to searchability.

The example meets the response and recovery targets but exceeds the data loss allowance by four minutes. Shorten the incremental backup interval and recheck the latest promotion to establish which price staff see at opening. Use the last stale read to plan the next promotion update.

### References

[1] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[2] [csrc.nist.gov · Recovery_Point_Objective](https://csrc.nist.gov/glossary/term/Recovery_Point_Objective)

[3] [sre.google · availability table](https://sre.google/sre-book/availability-table/)

[4] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)
