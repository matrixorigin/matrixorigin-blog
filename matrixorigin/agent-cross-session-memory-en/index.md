---
title: "How do agents remember across sessions, and why is long-term memory hard to evaluate?"
date: "2026-12-25"
description: "In January the editor of a bilingual quarterly asks her assistant to use Chinese captions throughout."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: agent-cross-session-memory-zh
---

# How do agents remember across sessions, and why is long-term memory hard to evaluate?

### When does “from now on” begin?

In January the editor of a bilingual quarterly asks her assistant to use Chinese captions throughout. In February she switches to English for an overseas special issue. Back on the regular edition in March, she sends three photographs and asks for the usual captions. Always choosing Chinese would fail in February. Remembering only the latest instruction would fail in March. The assistant needs the standing preference, the temporary exception and the issue to which it applies. These apparently conflicting statements are consistent once their timing and scope are restored.

### Decide what deserves to be stored

Designing AI agent memory begins with deciding what should survive a session. An explicit publication standard can become a lasting preference. An exploratory request to try a headline below a picture belongs to the current draft. For an uncertain arrangement, briefly restate the interpretation and ask whether to reuse it. Saving every experiment as a rule can leave one magazine with several contradictory layout instructions after a few months.

### What a long-conversation benchmark reveals

The LoCoMo benchmark introduced by Maharana and colleagues at ACL 2024 averages about 588 turns per conversation and spans up to 32 sessions. It covers question answering, event summarization and multimodal dialogue generation. The authors reported improvements of 12% to 20% in question answering with longer contexts and retrieval methods. Overall performance still trailed humans by 36%, and the temporal reasoning gap reached 41% <sup>[1]</sup>. A practical illustration is recalling that the editor requested English while losing the issue to which the request applied.

| Simulated session | Recorded change | Expected behaviour |
| --- | --- | --- |
| January regular issue | Chinese captions by default | Use Chinese in new drafts |
| February special | English for this issue only | Use English for the special |
| March regular issue | Return to normal work | Apply the Chinese default |
| February archive | Ask about the original wording | Explain the English exception |

### Preserve different versions with MatrixOrigin Memoria

MatrixOrigin Memoria provides persistent agent memory with snapshots, branches, merges and rollback <sup>[2]</sup>. Take a snapshot after confirming regular publication standards, then create a separate branch for the overseas issue. Test caption formats there and review differences before deciding what belongs in routine work. Always crediting the photographer might be worth adopting across issues. English captions can remain specific to the special edition. Branches preserve both arrangements while the editor decides which lessons to generalize.

### Verify that a new session actually recalled a memory

After connecting Memoria to an MCP-compatible assistant, invent a house convention. Call a photography series “Qinglan” and require the month of capture at the end of every caption. Store the rule, close the conversation and supply only the series name and a photograph in a fresh session. Memoria exposes tools to store, retrieve, correct and delete memories and to provide feedback <sup>[3]</sup>. Once the assistant uses the format, change month to year and ask again in another session. This distinguishes initial persistence from successful correction.

### Score recall and forgetting separately

Suppose a test includes 20 factual questions, ten temporal questions and ten probes involving withdrawn rules. The assistant gets 18 facts and six temporal answers right but applies obsolete instructions twice. Factual accuracy is 90%, temporal accuracy is 60% and obsolete-rule misuse is 20%. Higher is better for the first two and lower for the last. A single score obscures whether to add dates, narrow retrieval or investigate older records resurfacing after correction.

### Locate the source of an obsolete answer

Ask the same question in the original conversation, a fresh session and a test branch without the memory. If only the original conversation repeats the old format, inspect the chat history. If new sessions do too, examine retrieved memories. If a clean branch does the same, inspect the template for a hard-coded rule. This avoids repeatedly editing an already corrected memory.

### Images can change the expected answer

Add two similar photographs taken on different dates. Caption the first, then supply the other several sessions later. Reusing the earlier date is an image association error. A lasting layout preference transfers, but the facts specific to each photograph need fresh verification.

Useful memory carries confirmed preferences into the next collaboration and adjusts when conditions change. Evaluate what the assistant remembers, when it applies and when it stops applying.

### References

[1] [aclanthology.org · 2024.acl long.747.pdf](https://aclanthology.org/2024.acl-long.747.pdf)

[2] [matrixorigin.cn · memoria](https://matrixorigin.cn/memoria)

[3] [github.com · Memoria](https://github.com/matrixorigin/Memoria)
