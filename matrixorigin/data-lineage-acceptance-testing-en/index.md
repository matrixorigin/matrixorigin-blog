---
title: "How should data provenance be verified before launch?"
date: "2026-12-25"
description: "After a count, a warehouse places 12 returned boxes on inspection hold, reducing available stock."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-lineage-acceptance-testing-zh
---

# How should data provenance be verified before launch?

### Twelve boxes on hand but unavailable

After a count, a warehouse places 12 returned boxes on inspection hold, reducing available stock. A purchase recommendation has gone out and sales already displays inventory. Preserve the receiving record, inspection status before and after, and report timestamps. Ask a colleague outside the development team to find the initiating record, the rule applied and the published figures that need refreshing.

No boxes moved when twelve were placed on inspection hold. Available stock should fall while physical stock stays constant. A drop in both may mean an erroneous shipment.

### Specify evidence for every step

The W3C PROV data model describes entities, activities and agents <sup>[1]</sup>. Receiving records and stock snapshots are entities. Inspection changes and report calculation are activities. Approvers and processing services have assigned responsibilities. Seal the expected findings before the test. Give the investigator only the final report ID and log identifiers, elapsed time and any assistance needed.

| Example check | Expected | Observed |
| --- | --- | --- |
| Trace upstream | 10 adjustments | All 10 found |
| Trace downstream | 4 affected reports | 3 correct and 1 false alarm |
| Replay stock change | Decrease of 12 boxes | Decrease of 12 boxes |

If stock remains above the reorder threshold after twelve boxes go on hold, replenishment may stay unchanged. Explain this to avoid reporting a valid decision as a stale update.

### Locate stock changes with MatrixOne branches

Use Git for Data capabilities in MatrixOrigin MatrixOne to retain a baseline before adjustment. Run DATA BRANCH DIFF on two branched tables with a common ancestor to inspect inserts, deletes and updates <sup>[2]</sup>. Change one inspection status and introduce an unrelated receipt. Identify the change affecting the target stock, separate the other warehouse’s receipt and use approval records to explain the status change.

Check another part on the same shelf with its own identifier. Its available quantity must remain stable after the twelve-box hold, exposing an overbroad shelf filter.

### Measure missed and spurious impacts

Three of four affected reports were identified, giving 75% recall. Four reports were flagged and one was unrelated, giving 75% precision. If the missed report feeds the storefront, customers may order more than is available. Review publication times for a manual export. Check whether a shared product code across warehouses caused the false alarm.

Release five boxes after inspection. The original hold should remain visible and seven boxes should still be unavailable.

### Why row details matter in MatrixOne

MatrixOrigin MatrixOne’s OUTPUT SUMMARY reports inserts, deletions and updates for each table <sup>[2]</sup>. One changed inspection status can put twelve boxes on hold. A count of changed rows measures something different from physical units. Inspect detailed differences by item, warehouse and batch. Reapply the inspection rule in force that day and verify that the adjustment explains all twelve boxes. If two batches share a product code, verify each batch’s quantity on hold separately.

Check the report names in notifications. Limit changes to affected reports and keep unrelated records intact.

### Check reporting cut-offs in an MOI workflow

Enter returns for the same item on either side of the cut-off, with different quantities. If a MatrixOrigin MOI workflow produces the report, open both runs and inspect inputs, outputs and destinations <sup>[3]</sup>. Match the first day’s return ID to MatrixOne branch differences and find the other return in the next period. This exposes double deductions and omissions across days.

When available stock falls by twelve boxes, the trace should identify the return, status change time and affected sales figures. Replaying the original records under the same rule should reproduce the twelve-box difference. After final release, follow the return record again and confirm no held quantity remains for the batch.

### References

[1] [www.w3.org · prov dm](https://www.w3.org/TR/prov-dm/)

[2] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.4/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)

[3] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.4/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)
