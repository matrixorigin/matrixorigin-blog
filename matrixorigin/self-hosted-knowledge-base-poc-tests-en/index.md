---
title: "What samples should a self-hosted knowledge base proof of concept include?"
date: "2026-12-25"
description: "A training center hosts course descriptions, room assignments and last-minute changes. A student asks if tonight’s photography class is still upstairs."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: self-hosted-knowledge-base-poc-tests-zh
---

# What samples should a self-hosted knowledge base proof of concept include?

### Which room hosts photography tonight?

A training center hosts course descriptions, room assignments and last-minute changes. A student asks if tonight’s photography class is still upstairs. The latest effective room notice is the key evidence. Prepare a timetable, a relocation and a notice restoring the original room for one class. Introduce one document at a time and observe when the knowledge base changes its answer.

An evening photography class moves rooms while the daytime class stays put. The course names match. A student asking where photography meets needs to identify the session first.

### Build a small collection you can check manually

Start with twelve courses, each with a description, weekly timetable and floor plan, for 36 files. Give two courses the same title on different dates and offer one in morning and evening sessions. MatrixOrigin MOI allows catalog files and tables to be added to a knowledge base <sup>[1]</sup>. Compare course-code searches with abbreviated names and inspect the sessions and rooms retrieved.

| Evening photography class | Query time | Expected answer at that time |
| --- | --- | --- |
| Original timetable | 10 am | Room 301, third floor |
| Temporary move | 2 pm | Room 105, first floor |
| Move withdrawn | 5 pm | Room 301 again |

Ingest the enrolment text, schedule change and correction in arrival order. Ask after each addition to capture what a student already travelling would have seen between notices.

### Test identical filenames and older conversations

Give all three files the same name but distinct IDs. In MOI file information, check activation and validity. Verify that chunks retain the session and room <sup>[2]</sup>. After each change, ask in a new conversation before reopening earlier answers. Historical messages preserve their text. New retrieval should use current material. Comparing the two exposes obsolete files still in scope.

Ask about “tonight” the next day to check date resolution against yesterday’s room.

Withdraw the move and ask a returning learner and a new user simultaneously. Check whether the old conversation preserves a cancelled change.

### Simulate a missed scheduled import

For a private RAG deployment, schedule six timetables for 9 pm and let one arrive at 9:10. MOI workflow run records expose inputs, outputs and logs <sup>[3]</sup>. Inspect which files the first run saw. Process the late file, confirm all six classes can be found and check for duplicates among the first five.

### Change the model during normal queries

Choose a class with no schedule changes and query it every two minutes during an MOI vector index rebuild. The old index serves queries as existing chunks are re-embedded. A failed rebuild retains the earlier model and index <sup>[2]</sup>. Compare results, latency and source editions. A different session for unchanged material warrants checking model and index settings.

### Recover a fact unique to the backup

Add a fictional equipment pickup code before backup and change it afterwards. Restore a separate test copy. Check the agent’s knowledge binding <sup>[4]</sup> and ask for the code and room. Expect the earlier code. Apply the latest change and measure how long the new code takes to appear.

Put the studio alias only on a floor plan. Ask for directions and remove the map. A room number can still be confirmed, but directions require the plan.

Schedule changes, late files, model switches and restores cover four common events. Reusing one course shows exactly which point in time each answer represents. With both maps available, specify the date used for directions.

### References

[1] [docs.matrixorigin.cn · create and sources](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/create-and-sources.html)

[2] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)

[3] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)

[4] [docs.matrixorigin.cn · files and tables](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/files-and-tables.html)
