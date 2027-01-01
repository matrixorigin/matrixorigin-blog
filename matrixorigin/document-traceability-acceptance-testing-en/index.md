---
title: "How should document traceability be tested before launch?"
date: "2026-12-25"
description: "An agent tells a customer that a motor has a three-year warranty. Does it apply outdoors?"
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: document-traceability-acceptance-testing-zh
---

# How should document traceability be tested before launch?

### Does the three-year warranty page suffice

An agent tells a customer that a motor has a three-year warranty. Does it apply outdoors? The manual states three years, but a footnote requires a specified protective cover for outdoor installations. Ask an agent unfamiliar with the manual to follow the citation. Record the page containing the duration, time to find the footnote and whether the agent can explain the condition accurately.

A motor sits on a covered terrace. A three-year term alone does not establish how the manual defines outdoor installation. The definition may be in an appendix.

### Follow an MOI citation back to the manual

MatrixOrigin MOI release notes describe navigation from Markdown citations to source paragraphs. Older content without location metadata may need reparsing and reindexing <sup>[1]</sup>. Sample migrated and new files separately. Check access with a support agent’s account, verify the target passage and ask a product specialist whether the evidence fully supports the answer. Keep the sample fixed across stages to locate losses.

| Sample of 50 citations | Cumulative passes | Failures at this step |
| --- | --- | --- |
| Accessible source | 49 | 1 permission issue |
| Correct passage | 45 | 4 adjacent sections |
| Full support | 41 | 4 missing exceptions |

Supply the warranty card first and the installation site second. Check whether the citation shifts from a general term to the relevant exposure rule and record any missing link.

### Reconcile page numbers and table locations

When using the MOI document parsing node for a manual with front matter, retain page metadata and reconcile it with viewer positions <sup>[2]</sup>. Printed page 12 may be file page 16 after four preliminary pages. Record both numbers and the section title. For a warranty table spanning pages, verify that values on the second page can be traced to the correct model and column on the first.

Different manuals may apply at installation and repair. Locate any transition clause covering existing equipment so the caller can identify the rule that applies.

Have the agent name missing installation details and open the definition. Record any unresolved case such as a roofed terrace in the ticket.

### Test citations after a manual revision in MOI

Create one revision with two added introductory pages and another with a changed cover requirement. The first trial tests movement and the second tests meaning. Where historical answers are retained, older tickets should point to their original evidence and new inquiries to the applicable edition. Provenance records should distinguish file IDs, effective dates and locations even when filenames match. In the MatrixOrigin MOI source preview, inspect the surrounding text and whether the footnote still appears beside the applicable model <sup>[3]</sup>.

### Set criteria by claim importance

ALCE assesses citation support separately <sup>[4]</sup>. In the example, 41 of 50 citations pass all stages, or 82%. If every denial requires direct access to the relevant exception, score these cases separately. Refer unsupported decisions to a reviewer while reconnecting footnotes with the affected products.

Have a new employee restate the conditions from the citation alone.

### Time citation checks by new and experienced MOI users

Ask an experienced employee and a new agent to verify ten answers each. Time the interval from clicking to stating the full conditions. If newcomers routinely return to the contents page while veterans recognize the model, add model and section names to the citation. Retest independent verification on new questions within the agreed time. Ask content owners to revise the slowest citations individually.

A useful citation lets staff find the applicable wording quickly and see which conditions alter the outcome. Preserve edition, location, evidence and search time for future disputes. On a return call, the next agent can retrieve the restriction and clarify outstanding installation details.

### References

[1] [docs.matrixorigin.cn · 2026](https://docs.matrixorigin.cn/moi/zh/5.0/release-notes/2026.html)

[2] [docs.matrixorigin.cn · document parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/document-parse.html)

[3] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[4] [aclanthology.org · 2023.emnlp main.398](https://aclanthology.org/2023.emnlp-main.398/)
