---
title: "How can enterprises move an AI agent from proof of concept to production?"
date: "2026-12-25"
description: "Move an agent into production by limiting its initial authority."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: agent-poc-to-production-zh
---

# How can enterprises move an AI agent from proof of concept to production?

Move an agent into production by limiting its initial authority. For invoices, progress from extraction to draft entries and then submission of eligible records. At each expansion, weigh real errors and reversal costs before granting more authority.

Keep a week of manual timings, returns and posting dates. They give a baseline for time saved per invoice and backlog at month end. This baseline also identifies invoices that simple rules could already automate.

### Build a sample that exposes difficult invoices

Demonstrations favor clear single pages. Production includes credit notes, duplicate uploads, renamed vendors and several invoices for one order. Sample 500 historical records, comprising 300 routine invoices, 100 poor scans and 100 exceptions. Label each with its original outcome and rationale.

Hold out unfamiliar layouts by vendor. Randomly mixing adjacent months from the same template can conceal a system that performs well on familiar layouts but swaps tax and gross amounts for new vendors. Test newly added suppliers separately.

If the groups yield 297, 90 and 70 correct results, overall accuracy is 91.4%. Exception accuracy is only 70% and duplicate entries may remain. Start by drafting routine invoices, requesting corrections for bad scans and retaining current handling for exceptions.

Correct handling includes stopping. Asking for a new photo when the amount is obscured counts as correct routing. Guessing the right amount without evidence is a risky approval. Label examples according to posting evidence requirements.

| Stage | Permitted action | On error |
| --- | --- | --- |
| Historical replay | Read sanitized copies | Revise extraction and matching |
| Shadow operation | Generate separate advice | Compare posted entries |
| Limited submission | Handle selected types | Disable writes and reconcile |

### Keep the original behind every edit

MatrixOrigin MOI can ingest invoices and purchasing records. Link amounts, tax rates and vendor names to the source page and compare them with orders and receipts. For split shipments, deduct earlier postings before determining the available amount so the total stays within the contract.<sup>[1]</sup>

During shadow operation, compare completed human entries with independent suggestions. Check discrepancies against the invoice and order because human entries can be wrong too. Store the confirmed rationale for comparisons after parser or model changes.

Astra supports tasks awaiting documents and records calls and resumptions. When a receipt arrives, recheck the missing evidence and save the differences. If the order has closed, return the draft for review instead of posting against outdated state.<sup>[2]</sup>

### Plan how to stop

Suppose the first week permits 30 automatic submissions a day. If duplicates appear for a vendor, disable that submission path while keeping reads and drafts. Match requests to financial receipts and separate posted, failed and unresolved entries.

Measure editing time. At four minutes for manual entry and 90 seconds to review a draft, 30 daily invoices free 75 minutes. Subtract 40 minutes of exception handling and net savings are 35 minutes. This better reflects the production workload.

Expand according to error patterns. If renamed vendors dominate, check historical aliases and effective dates and rerun failed invoices. Confirm the fix on both previous failures and fresh samples before widening access.

### References

[1] [MatrixOrigin · MatrixOne Intelligence](https://matrixorigin.cn/moi)

[2] [MatrixOrigin · Astra](https://matrixorigin.cn/astra)
