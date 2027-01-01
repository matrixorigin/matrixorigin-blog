---
title: "What does it cost to set up and run a self-hosted knowledge base?"
date: "2026-12-25"
description: "Store training guides often arrive the evening before a promotion. Between publication and opening time, the team must upload, segment, index and check them."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-implementation-cost-zh
---

# What does it cost to set up and run a self-hosted knowledge base?

### Who covers a Friday release

Store training guides often arrive the evening before a promotion. Between publication and opening time, the team must upload, segment, index and check them. A self-hosted enterprise knowledge base needs someone to receive alerts and decide whether to continue or keep the old edition. Map release windows, local opening times and rollback authority, then ask operations how much existing shifts cover.

At eight on Friday a six-page promotion revises a training answer across a hundred stores. Finding stores still seeing the old rule can take longer than importing the document.

### Measure peak usage while MOI indexes coexist

MatrixOrigin MOI lets administrators change the embedding model and dimensions of a text or image index. The old index serves queries while a new one recomputes vectors from existing chunks <sup>[1]</sup>. Measure the period when both coexist. For example, 600 GB of source files, a 120 GB old index, a 180 GB new index and 50 GB of temporary data total 950 GB at peak, before separate backups.

| Annual example | Assumed volume | Annual cost |
| --- | --- | --- |
| Infrastructure | RMB 3,000 monthly × 12 | RMB 36,000 |
| Maintenance | 16 hours monthly × RMB 150 × 12 | RMB 28,800 |
| Drills | 4 × 6 staff hours × RMB 150 | RMB 3,600 |

If a rollback takes twenty minutes and a till check ten more, decide on late corrections at least thirty minutes before opening. This deadline determines which shift needs cover.

### Distinguish setup from upkeep

The example yields RMB 68,400 in annual operations. With RMB 20,000 for installation, identity integration, migration and acceptance, the known first-year cost is RMB 88,400. Quote licences, inference, additional backups and holiday coverage separately. For on-premises RAG, run full and partial updates on the same manuals. Log duration, peak usage and time to restore search after a failure.

An update may take ten minutes but still require staff throughout the switch. Include the full period of required attendance.

Test representative regions with actual store roles before opening. Use the last correct response to determine coverage hours.

### Translate availability into staffing

Google’s table equates 99.9% monthly availability to about 43.2 minutes of downtime over 30 days <sup>[2]</sup>. Overnight escalation can consume much of that allowance. Break recent incidents into detection, acknowledgement, diagnosis, repair and validation to price overnight cover. Set a recovery point objective according to tolerable update loss <sup>[3]</sup>, then size backup frequency and retention.

### Budget for restoring scheduled MOI workflows

Check schedules and run records for timed workflows in MatrixOrigin MOI. After an upgrade and restart, verify the next actual run. Reconcile files expected during maintenance with knowledge base contents <sup>[4]</sup>. If two store manuals are missing, check destination and overwrite settings before rerunning those files. Include investigation, rerun and validation time in the annual upgrade budget.

Four releases at two extra hours each require eight hours per month. Finalising earlier enough to move three releases into regular shifts leaves two. Apply the duty rate to estimate yearly savings.

### Schedule night shifts from MOI job progress

After changing MOI vector settings, use the job list to track text and image index rebuilds separately <sup>[1]</sup>. If text finishes first, record when the last promotional poster becomes searchable. Compare that time with the earliest store opening and price three options, starting earlier, adding temporary capacity or extending the night shift. Stores can use the record to set the latest start time before each major promotion.

Show normal monthly cost, peak update capacity and staffing for one recovery. Compare all three with store opening hours to assess whether the service is sustainable. Verify these hours against duty rosters.

### References

[1] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[2] [sre.google · availability table](https://sre.google/sre-book/availability-table/)

[3] [csrc.nist.gov · Recovery_Point_Objective](https://csrc.nist.gov/glossary/term/Recovery_Point_Objective)

[4] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)
