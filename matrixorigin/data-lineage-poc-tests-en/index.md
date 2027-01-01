---
title: "What test data should a data provenance proof of concept include?"
date: "2026-12-25"
description: "A theatre’s daily box office total is unchanged, yet income by seating class is wrong. Adjust one order up RMB 100 and another down RMB 100."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-lineage-poc-tests-zh
---

# What test data should a data provenance proof of concept include?

### An unchanged total hides a seating error

A theatre’s daily box office total is unchanged, yet income by seating class is wrong. Adjust one order up RMB 100 and another down RMB 100. Keep ten untouched orders as controls. The reports agree in total but differ in two records. Explaining this cancellation is a useful initial test of provenance depth.

Understate an ordinary seat by fifty yuan and overstate a premium seat by fifty. Receipts balance, but settlement by section exposes both errors.

### Give every order a stable identity

Assign order ID, performance, seating class and payment to twelve orders. Give each ticket its own line ID in one two-ticket order. A full refund now differs from returning one ticket. Preserve the original, revised table and expected changes separately. Shuffle physical rows and check that business identifiers still locate each ticket.

| Independent case | Change to baseline | Expected difference |
| --- | --- | --- |
| Offsetting changes | Add and subtract RMB 100 | Two updates, same total |
| Partial refund | Delete one of two ticket lines | Other ticket remains |
| Reordering | Shuffle rows only | No business change |

Exchange a seat under the same order. Explain the section change and whether an additional payment was made.

### Compare summary and detail in MatrixOne

Git for Data in MatrixOrigin MatrixOne compares related branches. Start each independent case from the original orders. Use the summary output of DATA BRANCH DIFF to inspect insert, delete and update counts, then examine details <sup>[1]</sup>. Expect two payment updates in the first case and only the returned ticket affected in the second. Keep the comparison direction explicit.

Reprint a refund receipt with a different receipt number but the same refund transaction. Reverse the order of both receipts and withdraw the reprint. Revenue should reflect one refund while the accountant can explain both documents.

### Trace a daily report to its detail table

Build performance revenue from order lines and a seating report from that result. MOI registers derivation between existing source and result tables <sup>[2]</sup>. Register both transformations and trace the report back through the performance table to order lines. Add a similarly named decoy and verify that asset IDs still identify the actual inputs.

Rename a section without changing prices. Report the changed label while preserving the buyer’s total so the rename creates no revenue.

### Include original refund slips

Some refunds have scanned counter slips. Give slips from two performances identical filenames in separate folders. MOI lineage registration supports source-specific parsed artifacts <sup>[3]</sup>. Store the original ID in each refund record and compare the seat on the slip with the order. This reveals filename-only mismatches.

### Change the reporting rule alone

Leave orders unchanged but move the cut-off from 22:00 to 23:00 with a RMB 200 sale at 22:30. Reports should differ by RMB 200 despite identical inputs. Inspect calculation conditions and run times to explain the change. Return the cut-off to 22:00 and expect the RMB 200 difference to disappear. Retain the order ID in both runs to confirm that the same sale explains the change.

Process a refund before the performance ends but post it after midnight. Search by performance and accounting date. Reports may differ in date but must agree on order and refund.

Offsets test detailed comparisons, partial refunds test identity and cut-offs test rules. Together they explain both changed figures and deceptively stable totals. Reconcile both days under the original ticket number.

### References

[1] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.4/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)

[2] [docs.matrixorigin.cn · table lineage registration](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/table-lineage-registration.html)

[3] [docs.matrixorigin.cn · lineage registration](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/lineage-registration.html)
