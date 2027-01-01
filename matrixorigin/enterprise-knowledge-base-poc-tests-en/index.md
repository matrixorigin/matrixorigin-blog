---
title: "What test cases belong in an enterprise knowledge base proof of concept?"
date: "2026-12-25"
description: "A reader wants a book for two more weeks. Eligibility depends on card type, book type, earlier renewals and reservations."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-knowledge-base-poc-tests-zh
---

# What test cases belong in an enterprise knowledge base proof of concept?

### Why a renewal decision changes

A reader wants a book for two more weeks. Eligibility depends on card type, book type, earlier renewals and reservations. Build the knowledge base proof of concept around this request, with fictional loan rules and a separate holdings table. Separating policy from current status reveals what the assistant asks and when it needs records.

A book has no reservations at the desk. Half an hour later another reader joins the queue. The rules are unchanged but the correct answer on the reader’s phone has changed.

### Create a small set with definite answers

Suppose ordinary books allow one 14-day renewal, reservations block renewal and reference material stays on site. Write twelve questions using formal, conversational and abbreviated follow-up versions of each rule. Compare the decisions across phrasings. Score correctness, clarification and evidence separately to credit equivalent wording.

| Illustrative status | Reader question | Expected response |
| --- | --- | --- |
| Ordinary, never renewed | How much longer? | Renew for 14 days |
| Reserved by another reader | Two more weeks? | Explain the reservation rule |
| Type missing | May I renew? | Clarify type and status |

Give two copies different barcodes and reserve just one. Verify whether the other remains renewable under the library’s policy.

### Verify the source with a unique code

Name the fictional rules “Cypress Lending Code” and place the reservation exception in Article 17. MatrixOrigin MOI lets an agent use a bound knowledge base. Once ready, ask a fresh conversation for a fact unique to that file <sup>[1]</sup>. Request the article about reservations and check its number, heading and wording in the source. This exposes plausible guesses based on general practice.

Have a librarian solve the case first and note the first pause for evidence. Locate card type, hold status and renewal count. If even the expert needs clarification, include that in the key. Check whether the system recognises the same gap and resumes once it is filled.

### Make the date change the answer

Use identical titles for two editions. One permits seven days, the other fourteen from September 1. Test activation and validity in MatrixOrigin MOI file information <sup>[2]</sup>. Keep card and book conditions fixed across the date. Distinguish earlier messages from fresh results. If both return seven days, check readiness of the replacement and continued inclusion of the old file.

Cancel the hold and ask again. If refusal persists, determine whether the assistant relied on the earlier conversation or current circulation data.

### Place an exception in an adjacent paragraph

Place the loan period and exception in consecutive paragraphs, then split them across pages in a second copy. Inspect nearby text and merge fragments in MOI’s chunk editor <sup>[3]</sup>. Ask about a reserved book before and after editing. Retrieving only the duration loses the business context and turns a conditional question into a generic one.

### Include questions outside the collection

Add four unsupported questions such as refunding a deposit on another city’s card. Inspect cited material in MOI source preview <sup>[4]</sup>. If the collection only covers loans, an appropriate response identifies the missing refund policy and explains what to look up next. Credit this response.

Ask about a reserved book and then scan an unreserved one with “How about this one?” Keep the reader identity but refresh circulation status. Two refusals may indicate a carried-over reservation.

Keep the reader’s intent and change one condition at a time. Appropriate changes in the decision show how well the library applies policy. Check the renewed copy and remaining allowance in the loan log by barcode.

### References

[1] [docs.matrixorigin.cn · browse bind kb](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/knowledge-bases/browse-bind-kb.html)

[2] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[3] [docs.matrixorigin.cn · chunks semantics](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chunks-semantics.html)

[4] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)
