---
title: "What samples are useful in a multimodal data governance proof of concept?"
date: "2026-12-25"
description: "A traveling exhibit generates loan emails, packing photographs, voice notes and shipping lists."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: multimodal-data-governance-poc-tests-zh
---

# What samples are useful in a multimodal data governance proof of concept?

### A new crate and an old photo

A traveling exhibit generates loan emails, packing photographs, voice notes and shipping lists. The email gives a tentative gallery, the voice note changes it and the photograph retains an old crate number. Simulate this material with fictional works and stable accession IDs. Ask what moved, which crate carried it and where it ultimately belongs.

One work moves to a smaller crate just before departure. An email records the move, but yesterday’s photo arrives late. Choosing by upload time could restore the old crate number.

### Mix identical and similar records

Prepare ten works with four records each. Give two the same title but different artists, pack another two together and archive one email twice. The 41 files still describe ten works. Check file and object counts separately. A shared crate must retain two distinct works. Treating crate numbers as unique object IDs causes an undercount.

| Deliberate variation | Change | Expected invariant |
| --- | --- | --- |
| Shared title | Artist and ID differ | Two distinct works |
| One crate, two works | Shared crate code | Two accession IDs |
| Duplicate archive | One extra email | Ten works remain |

Add an unpacking photo to verify that the original packing and arrival location both survive.

### Identify the current decision in a thread

MatrixOrigin MOI’s mail archive parser structures headers, bodies, recipients and quoted messages, with configurable original-message markers <sup>[1]</sup>. Write “move to Gallery Two” above a quoted “Gallery One”. Reverse both gallery numbers in a second example. If both yield the same location, inspect whether quoted material was treated as the latest message.

Give each version an identifier and keep accession number, packing time and crate with the expected result separately. Have a second registrar start a new session the next day, paraphrase the request and repeat the original. A changed outcome isolates sensitivity to wording.

### Read labels from images and changes from speech

Use MOI image recognition to read crate numbers and retain the source. Audio parsing produces documents with segment information <sup>[2]</sup><sup>[3]</sup>. Record “crate twelve stays the same, move it to Gallery Three” with a pause. Query both fields and check the photograph and recording. Correct numbers assigned to the wrong fields still misdirect installation.

Look up the current crate by work and the remaining works by old crate. This catches an item added to one list without being removed from the other.

### Check the origins of cropped labels

Give label crops from different photographs identical names in separate directories. MOI lineage registration maps derived images by source <sup>[4]</sup>. After running the AI data pipeline, follow both crops to their originals and check crate and accession numbers. This exposes links created solely from filename matches.

### Change the crate number alone

Move one individually packed work from crate 12 to 15. Keep artist, gallery and accession ID unchanged. Ask for current and original crate numbers. If the latest list and historical photograph differ, the dates should explain why. Include a photograph showing only half a label. Preserve the legible characters and flag the missing information. Wait for a complete image before matching the work.

A correction email changes the display position but keeps the gallery. With both messages present, the work’s history should still show one outbound movement.

Shared names, shared crates, duplicates and corrections test identity, linkage, deduplication and timing. Ten objects suffice to observe whether the evidence remains attached to the right work. The receiving party can verify the destination before signing.

### References

[1] [docs.matrixorigin.cn · email archive parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/email-archive-parse.html)

[2] [docs.matrixorigin.cn · image parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/image-parse.html)

[3] [docs.matrixorigin.cn · audio parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/audio-parse.html)

[4] [docs.matrixorigin.cn · lineage registration](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/other/lineage-registration.html)
