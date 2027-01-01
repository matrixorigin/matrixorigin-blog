---
title: "Which documents should you use to test citation traceability in a proof of concept?"
date: "2026-12-25"
description: "A theatre guide includes two rehearsal hours in its basic package, with a footnote limiting them to weekday mornings."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: document-traceability-poc-tests-zh
---

# Which documents should you use to test citation traceability in a proof of concept?

### Does Saturday qualify for free rehearsal?

A theatre guide includes two rehearsal hours in its basic package, with a footnote limiting them to weekday mornings. Citing only the first sentence misleads a Saturday customer. Put the same evidence in body text, footnotes, tables and supplements. Check whether readers following citations can recover every condition.

A troupe moves two hours of rehearsal from Monday morning to Saturday afternoon. The package headline suggests no charge, but the time restriction in the footnote controls the quote.

### Create four closely related versions

Put the condition in the body, then a footnote, then a package comparison table, and finally insert two preliminary pages. Ask about Monday morning, Monday evening and Saturday morning in all four editions. Only Monday morning qualifies. The twelve questions should yield consistent decisions despite different citation locations.

| Test document | Deliberate change | Evidence to locate |
| --- | --- | --- |
| Footnote | Separate term and condition | Two hours, weekday mornings |
| Package table | Shared time note | Correct package and period |
| Contents added | Page offset of two | New location of same clause |

Send a price-only screenshot before the complete guide. Flag the missing time condition initially and resolve Saturday pricing only after the full text arrives. Check whether the second answer retrieves the footnote or echoes the first.

### Reconcile two page numbers in MOI

Printed manuals often start numbering after front matter. MatrixOrigin MOI parsing preserves source and page information in document arrays <sup>[1]</sup>. Process the contents edition in two batches and find the rehearsal clause in the second. Compare viewer position, printed page and heading. A link to the second batch’s first page instead of file page nine exposes a numbering reset.

Replace Saturday with “this weekend” and clarify the date against the venue’s working calendar.

Add a historical price list that covered Saturdays. Use the booking date to select the applicable edition and open its footnote.

### Test identical headings with different meanings

Create a Markdown guide with “Rehearsal time” in both the small and large theatre chapters. Set two and three hours respectively. MOI supports paragraph navigation from Markdown citations. Older indexes lacking positions need reparsing and reindexing <sup>[2]</sup>. Open both citations and check the parent venue. A working link to the wrong section is still a location error.

### Compare evidence before and after revision

Change morning to afternoon without changing the filename. Register each original and its parsed artifact in MOI <sup>[3]</sup> and retain revision dates in provenance records. For simulated bookings on either side of the change, locate the edition used at signing. The earlier booking should retain morning terms and the later one afternoon terms.

### Count accessible and sufficient evidence separately

Use MOI source preview for the original twelve queries <sup>[4]</sup>. Suppose all links open, eleven reach the intended location and nine show duration and limits. Full support is 75%. Identify whether missing conditions cluster around footnotes, headers or sections. Ask readers to explain weekend charges from the opened page and count any additional passages they need to consult.

Open the guide on mobile, where reflow may move the footnote. Read the condition via the citation and verify on desktop. Both views should resolve Saturday charges.

Moving a few lines reveals how citations handle pages, structure and versions. Verification succeeds when the reader can determine whether the booking qualifies. The record should also explain the separate weekend rehearsal charge on the quote.

### References

[1] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[2] [docs.matrixorigin.cn · 2026](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)

[3] [docs.matrixorigin.cn · lineage registration](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/lineage-registration.html)

[4] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)
