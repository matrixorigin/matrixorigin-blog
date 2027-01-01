---
title: "How should an enterprise knowledge base be tested before launch?"
date: "2026-12-25"
description: "When an employee asks whether a Friday evening departure qualifies for lodging reimbursement, an approver may need the city, travel grade and check-in time."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-knowledge-base-acceptance-testing-zh
---

# How should an enterprise knowledge base be tested before launch?

### Friday departure and Saturday arrival

When an employee asks whether a Friday evening departure qualifies for lodging reimbursement, an approver may need the city, travel grade and check-in time. These details form the business context. De-identify resolved help-desk questions. Ask policy owners to mark applicable clauses, facts requiring clarification and acceptable phrasing. Keep colloquial terms, abbreviations and typos to test how employees actually use the knowledge base.

A late Friday train and a Saturday hotel bill illustrate how a departure date can slip into a check-in field. Even a coincidentally correct amount needs the right date.

### Score the answer and its evidence separately

In the ALCE evaluation by Gao and colleagues, even the best models lacked complete citation support about half the time on ELI5 <sup>[1]</sup>. Have one reviewer judge the answer against policy and another open the evidence to verify amount, location and date. Resolve disagreements against the original document. Distinguish a lucky answer from a misplaced citation or an ambiguous policy.

| Example results | Pass condition | Passed |
| --- | --- | --- |
| Complete requests | Correct decision and evidence | 55 of 60 |
| Missing details | Ask for missing facts first | 18 of 20 |
| Outside coverage | Explain limits and refer | 19 of 20 |

With no hotel invoice, an early arrival needs a question about an actual stay. Promising one night on the strength of a correct city limit still misses a required condition.

### Verify retirement of old policies in MOI

MatrixOrigin MOI exposes file status, previews, validity, activation and chunk version history <sup>[2]</sup>. Save an answer under the old policy. Once the replacement is ready, retire the earlier edition as planned and repeat the question in a fresh session. Then ask about a trip before the change. Check for appropriate historical evidence or a clear referral when the archive is unavailable.

Remove a crucial detail from a copy. A traveller checks check-in, city and allowance against the complete original and identifies what must remain unknown in the copy. Investigate carryover from previous answers and restore the missing detail to verify recovery.

### Reconstruct two incorrect replies in MOI

Suppose 92 of 100 questions pass, including 18 of 20 incomplete requests. Investigate the two premature amounts in the developer view of MatrixOrigin MOI and verify regions in the source preview <sup>[3]</sup>. If an exception is in an adjacent chunk, restore context in the chunk editor <sup>[4]</sup>. If the citation already includes every restriction, retest whether the assistant asks for the destination first.

Send the same ticket and bill in both orders. If the answer changes, identify which input overwrote the date.

### Which questions are ready for direct answers?

Suppose the target is 90% for complete requests and zero incorrect direct amounts. The first group passes, but two amounts still need attention. Test required documents separately from reimbursement limits. The evidence checklist answers the first question directly. The second needs the city, dates and travel grade before showing a limit. Repeat the question for two travel grades in the same city to verify that the allowance changes with the conditions.

Paraphrase the hotel stay while keeping Friday departure fixed. Required follow-ups should survive both phrasings.

### Verify an expense claim in a fresh MOI conversation

Earlier messages retain their original content <sup>[2]</sup>. Ask a new employee to open a fresh MOI conversation, select the travel knowledge base and complete a claim from the latest answer. Have an approver check categories and travel documents. Export the exchange as a report <sup>[3]</sup> and send it to the policy owner with any requests for missing evidence. Trace omissions to the policy, the retrieved passage or the answer.

A reimbursement question is resolved when employees can find the current policy, obtain the applicable amount after supplying missing details and gather the necessary evidence. The reviewer can also recover the dates supplied by the employee.

### References

[1] [aclanthology.org · 2023.emnlp main.398](https://aclanthology.org/2023.emnlp-main.398/)

[2] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[3] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[4] [docs.matrixorigin.cn · chunks semantics](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chunks-semantics.html)
