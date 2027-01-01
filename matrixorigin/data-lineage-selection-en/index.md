---
title: "How do you choose a data provenance solution?"
date: "2026-12-25"
description: "A publisher’s monthly sales fall from 12,000 copies to 11,800."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-lineage-selection-zh
---

# How do you choose a data provenance solution?

### Two hundred fewer sales or two hundred more returns?

A publisher’s monthly sales fall from 12,000 copies to 11,800. The editor wants the source statement, distribution wants return records and an analyst suspects a changed cut-off date. Each needs different evidence. Start with frequent investigations and distinguish source identification, changed records and calculation rules.

A bookshop could cancel a bulk order for 200 copies, or confirmation might arrive today for last week’s returns. One changes order status, the other changes the posting date.

### Identify upstream tables through lineage

Cleaned channel transactions feed a sales table and then a monthly report by book identifier. After data is written, MatrixOrigin MOI’s table lineage node registers a derivation between existing source and result tables and returns both asset identifiers <sup>[1]</sup>. Follow these links to identify intermediate tables. Replace one with a new edition and check whether the report points to its actual source.

| Question | First evidence | Check |
| --- | --- | --- |
| Which table fed the report? | Table derivations | Upstream asset IDs |
| Which orders changed? | Branch differences | Order IDs and fields |
| Why this month? | Return dates and rules | Cut-off date |

Two editions may share a title but use different stock identifiers. Grouping by title in sales and by identifier in stock can change the reported count with unchanged orders.

### Find changed records in MatrixOne

After locating the table, explain the missing 200 copies. Git for Data in MatrixOrigin MatrixOne supports branch comparison. For tables sharing an ancestor, DATA BRANCH DIFF identifies inserts, deletes and updates <sup>[2]</sup>. If one return increases from 50 to 250 copies, one changed record reduces net sales by 200. Preserve the key, both quantities and the direction of the calculation.

Trace a bookseller’s correction forward to author statements, print planning and inventory alerts. Include a report independent of the source to check for false impact warnings.

### Handle independent exports differently

Some channels send independent daily exports. MatrixOne treats unrelated snapshots as insertions on their respective sides <sup>[2]</sup>. Define a business key from channel, order and line number, then compare quantities under matching keys. Try real channel exports to estimate the matching work each solution requires.

Keep the report sent to the author yesterday and trace the changed ISBN in today’s version. Identify the transaction that explains the difference between the two readable reports.

### Keep the original statement connected

For scanned statements, trace beyond the table. The MOI lineage node connects originals, parsed artifacts and optional index information, with separate source mappings for multiple files <sup>[3]</sup>. Locate the monthly statement by ID and inspect its returns column to distinguish a channel correction from a transcription error.

Compare the reports by asking an editor to find and attach the return slip showing date, shop and copy count in a reply to the author.

### Measure the effort to explain one discrepancy

Start with the monthly report and withhold the order number. Count systems opened, rows matched manually and time to reconstruct net sales. If finding one return requires reading a month of files, prioritize links from orders to originals. Separate displayed relationships from clues supplied by the investigator to estimate reliance on individual experience.

Lineage identifies inputs, versions reveal changes and rules explain their effect. Together they account for the missing 200 copies. The author can then identify the settlement period affected.

### References

[1] [docs.matrixorigin.cn · table lineage registration](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/table-lineage-registration.html)

[2] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.4/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)

[3] [docs.matrixorigin.cn · data branch diff cn](https://docs.matrixorigin.cn/mo/zh/v26.4.2.4/MatrixOne/Reference/SQL-Reference/Data-Definition-Language/data-branch-diff-cn.html)
