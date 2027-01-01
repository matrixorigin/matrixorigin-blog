---
title: "How should multimodal data governance be tested before launch?"
date: "2026-12-25"
description: "An inspector receives returned aluminium housings."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: multimodal-data-governance-acceptance-testing-zh
---

# How should multimodal data governance be tested before launch?

### Can scratches switch between two returns

An inspector receives returned aluminium housings. A photograph shows a scratch, a voice note identifies the left edge and a form specifies length and disposition. If the picture belongs to the next item, every file may be legible while the repair goes to the wrong place. Select traceable items for the multimodal platform. Record batch, serial number, station and capture time. Have floor staff verify the relationships.

Two cases are photographed seconds apart. One has a short mark on the left and the other a long mark on the right. Both notes are recorded later, so matching by time may assign both to the second item.

### Distinguish mismatches from missing files

Sambasivan and colleagues interviewed 53 AI practitioners. In their study, 92% reported experiencing cascading data problems <sup>[1]</sup>. On the shop floor, prepare complete records with shuffled photographs, records missing a voice note and records with a corrected inspection form. Specify in advance what may be published and which fields require human confirmation.

| Example set | Introduced change | Pass condition |
| --- | --- | --- |
| 40 complete items | Shuffle photo imports | Match by serial number |
| 10 partial items | Remove voice notes | Flag missing audio, keep form |
| 10 corrections | Revise scratch length | Report the corrected value |

Photograph the same area before and after rework. The serial remains identical and the inspection round distinguishes the images. Retain both to verify the repair and explain the initial return.

### Trace misassigned photos in an MOI workflow

MatrixOrigin MOI workflow records expose node inputs, outputs, logs and the version used <sup>[2]</sup>. Follow a mismatched item through the AI data pipeline. Check filenames, transcripts, form keys and the final report. If both station codes are correct but the join uses only a batch ID, several items may share a photo. Correct the matching rule and recheck the entire batch.

Ask an inspector on the next shift to continue with ordinary records alone. Check whether serial, scratch side and measurement can be established independently. Record any detail requiring a call to the previous operator, add it and retest with someone else.

### Verify original image and audio evidence in MOI

MatrixOrigin MOI preserves image source metadata in document arrays and passes speech segment metadata with transcripts <sup>[3]</sup><sup>[4]</sup>. Check the serial number against the photo and compare the spoken 0.25 cm with 2.5 mm on the form. Substitute a recording saying 2.5 cm. Verify that the business workflow refers the conflict to an inspector with the image and transcript segment. Replay the segment containing the unit to check that the leading zero survived transcription.

Reverse the audio upload order but keep serials fixed. If the sides swap, inspect the original associations.

### Base release on the consequences of errors

If 39 of 40 complete items match, accuracy is 97.5%. Hold automatic dispatch if the single error would send a repair to the wrong item. Evaluate partial records independently. A missing recording may allow form submission with a follow-up task. Staff can keep collecting evidence while downstream teams see which items qualify for dispatch.

Mark missing audio as pending. After it arrives the status should change under the original return number.

### Inspect writes after late uploads in MOI

Select five items missing audio. Supply four recordings and submit one twice. In MOI, check the target and overwrite settings before rerunning. Compare node output counts with ticket IDs in the destination table <sup>[2]</sup>. Expect four complete items, one missing file and no extra ticket. Check creation and upload times so same-shift completion and next-day follow-up remain distinguishable.

Presented with a photograph, recording and inspection form, an inspector should recognize the same item, recover consistent measurements and locate the disputed speech segment quickly if values conflict. Keep the first image time to verify repair duration.

### References

[1] [research.google · everyone wants to do the model work not the data work data cascades in high stakes ai](https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/)

[2] [docs.matrixorigin.cn · run debug](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/run-debug.html)

[3] [docs.matrixorigin.cn · image parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/image-parse.html)

[4] [docs.matrixorigin.cn · audio parse](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/audio-parse.html)
