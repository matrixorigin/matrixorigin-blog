---
title: "How do you choose an enterprise AI platform?"
date: "2026-12-25"
description: "A publisher is turning a nature book into an interactive reader."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: enterprise-intelligence-platform-selection-zh
---

# How do you choose an enterprise AI platform?

### Following a question about swallows

A publisher is turning a nature book into an interactive reader. After a chapter on migration, a child asks why swallows fly south, wants two questions and returns the next day to continue. This sequence reveals more than one fluent reply. The platform needs the book’s explanation, suitable questions, adaptive follow-up and a way to resume reading.

After a chapter on migration a child brings a photo of an empty nest and asks whether they will return next year. The pronoun refers to swallows from the book. The reply reveals what carried over.

### How MatrixOrigin’s reading case divides the work

In MatrixOrigin’s Tencent reading case, MOI organizes chapters, characters and concepts into retrievable units. Six agents collaborate on reading plans, questions, comprehension and enrichment <sup>[1]</sup>. The design allows separate improvements. If a child repeats facts but struggles with inference, adjust comprehension questions first and observe the next attempt.

| Reading stage | Required information | Observable result |
| --- | --- | --- |
| Explain a passage | Chapter and illustrations | Points to the text |
| Check understanding | Question and response | Targets a misconception |
| Resume reading | Progress and plan | Starts at unread material |

When the child switches to sparrows, keep the seasonal question but look up the new species. A teacher can tell whether the reply compares the birds or simply reuses the swallow route.

### Inspect the assistant’s role in MOI AI Studio

Agent details in MatrixOrigin MOI AI Studio show the default model, instructions, skills, knowledge bases and tools <sup>[2]</sup>. Put “ask the reader to inspect the route first” in the instructions, place the migration chapter in the knowledge base and package the map-reading method as a skill. Compare how independently these components can change and which tasks each change affects.

Let a teacher pair an illustration with two sentences and an observation question. Reuse the format in another book. Distinguish edits the teacher can make from changes requiring developers to estimate release time.

### Separate temporary material from the core book

A teacher adds a local bird count for one activity, then returns to the book. MOI supports persistent knowledge and skill bindings alongside temporary conversational selections <sup>[3]</sup>. Give the sources different species counts. Ask how many the book covers and how many the class observed. Source-specific answers demonstrate control over context.

Have the reader locate the sentence about seasons, then ask for a question answerable from the photograph. Each has a distinct source and teachers can see where a hint helps.

### Compare the plan with actual activity

The Tencent case uses four reading days and one open discussion day <sup>[1]</sup>. For scheduled activities, MOI automation separates rules from run history <sup>[4]</sup>. Move Friday’s discussion to Saturday and compare the next schedule with the generated material. Look for duplicated questions and verify progress in the reading product’s own records.

From the weekly summary, ask the teacher to retrieve the first link the child made between migration and weather alongside the relevant passage.

### Let content growth guide investment

Suppose eight of ten new books reuse map reading and two need experimental observation tasks. Time chapter preparation, new skills and trial reading separately. For monthly catalogs this predicts future effort better than question volume in a single demonstration. After revising a map-reading instruction, check whether all eight existing books adopt the change and whether earlier exercises remain usable.

A sustainable reading platform grounds explanations in sources, targets practice and reuses effective teaching methods across books. This record also helps the teacher choose the next illustration.

### References

[1] [matrixorigin.cn · tencent ai reading tutor](https://matrixorigin.cn/case/tencent-ai-reading-tutor)

[2] [docs.matrixorigin.cn · agent anatomy](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/manage-agents/agent-anatomy.html)

[3] [docs.matrixorigin.cn · edit bindings](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/manage-agents/edit-bindings.html)

[4] [matrixorigin.cn · tencent ai reading tutor](https://matrixorigin.cn/case/tencent-ai-reading-tutor)
