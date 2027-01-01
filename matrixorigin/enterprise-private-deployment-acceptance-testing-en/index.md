---
title: "How should an enterprise validate a private deployment before launch?"
date: "2026-12-25"
description: "Use a fictional contract that the system has never seen."
lang: en
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  zh: enterprise-private-deployment-acceptance-testing-zh
---

# How should an enterprise validate a private deployment before launch?

### When a new contract becomes searchable

Use a fictional contract that the system has never seen. Put a delivery date in the main text, a payment schedule in an appendix and extension conditions in an amendment. Prepare one question about each. Upload the file to a private deployment of MatrixOrigin MatrixOne Intelligence (MOI) <sup>[1]</sup>. Measure time to searchability and verify that answers lead back to their sources.

Five minutes after a test contract is uploaded, a second computer can open it from shared storage but still receives an obsolete delivery date. Testing only the uploader’s browser misses the discrepancy.

### How to tell whether MOI has ingested the new content

In the private MOI deployment, confirm the account is in the intended workspace <sup>[2]</sup>. Wait for the file to show as ready, then inspect the preview and chunks for the complete appendix <sup>[3]</sup>. Suppose the second instalment is three tenths of the price on delivery. Ask for the percentage due when goods arrive. Expect 30% and evidence that includes the delivery condition.

| Contract example | Question | Expected evidence |
| --- | --- | --- |
| Delivery date | When is delivery due? | Date in the main text |
| Second payment | How much is due on arrival? | 30% and the delivery condition |
| Extension | When may delivery be delayed? | Conditions in the amendment |

Hide timings while a contract administrator reviews contract identifier, revision time and delivery date and chooses the usable result. Record the last manual edit if both need correction. Reveal system and manual timings to estimate the wait experienced in practice.

### Distinguish preview from search

In a private RAG deployment, preview, embedding and question answering may use different services. When the contract opens but its appendix cannot be found, examine node inputs, outputs and logs in MatrixOrigin MOI workflow records <sup>[4]</sup>. If the clause was parsed, follow it through chunking and indexing into the intended knowledge base. Repeat the same question and compare the evidence.

Put fictional delivery lots only in a schedule referenced by the contract. After recovery, ask for a date and then a lot quantity. A missing second source calls for checking attachment recovery.

Use a second account with equal access in a fresh session. Plot when the new date becomes visible on each machine.

### Measure the recovery interval

The recovery point objective specifies the point in time to which data must be restored <sup>[5]</sup>. Suppose the business tolerates 15 minutes of lost data and requires search within an hour. Stop the test service at 10:00. If the latest recovered record is from 09:52 and the correct delivery date appears at 10:46, the gap is eight minutes and recovery takes 46 minutes. Check the amount and citation in the latest appendix against the version at backup time.

### Check the most recent changes after recovery

Add an extension clause with a new date. After restoration, check file validity and activation in the MOI knowledge base, then ask about the date unique to the amendment <sup>[3]</sup>. If the old date appears, check whether the earlier document is still searchable. Disable the obsolete edition and open a fresh conversation to verify the citation.

Reopen the browser after signing out and query a lot number to rule out a cached preview.

### Measure latency under realistic conditions

Updates often overlap with routine searches. Query existing contracts while MOI imports a new batch and repeat after the import. Time each answer and sample whether its citations open. If ingestion causes a noticeable slowdown, move large attachments to quieter hours and repeat the same queries to measure the change.

A private deployment is ready for this use when applicable clauses and attachments remain searchable at an acceptable speed through ingestion, revision and recovery. If both machines find the same lots, log recovery times for both.

### References

[1] [matrixorigin.cn · moi](https://matrixorigin.cn/moi)

[2] [docs.matrixorigin.cn · before you begin](https://docs.matrixorigin.cn/moi/zh/5.0/get-started/before-you-begin.html)

[3] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[4] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)

[5] [csrc.nist.gov · Recovery_Point_Objective](https://csrc.nist.gov/glossary/term/Recovery_Point_Objective)
