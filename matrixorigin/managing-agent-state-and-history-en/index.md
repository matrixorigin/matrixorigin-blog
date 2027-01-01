---
title: "How should enterprises manage agent memory, state and execution history?"
date: "2026-12-25"
description: "Memory answers what is worth knowing next time. State says where work stands. History explains what happened."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: managing-agent-state-and-history-zh
---

# How should enterprises manage agent memory, state and execution history?

Memory answers what is worth knowing next time. State says where work stands. History explains what happened. Link all three to the same business object, but give them distinct update rules and retention periods. A single conversation summary makes withdrawal and reassignment difficult.

Ask who needs the information. Consider enduring value for the next repair, update dispatch details with the task and preserve complaint evidence in history. Check new information against these three purposes before storing it.

### Three records for one repair

A resident prefers text messages and schedules a Tuesday repair. The technician finds a replacement part is needed and moves the visit to Thursday. Text preference remains valid, Thursday becomes current and Tuesday’s photos and diagnosis explain the second visit.

Events can arrive late. A Tuesday basement photo may upload on Wednesday after cancellation. Add the visit to Tuesday’s history while keeping Wednesday’s canceled state. Compare event time with receipt time so a late photo does not reopen the job.

If the resident cancels on Wednesday, mark the task canceled and stop reminders. At the next repair, confirm text contact if appropriate without carrying the previous cancellation forward. Put each change in its proper record so earlier decisions do not govern new work.

Retrieve information by purpose at handoff. Technicians need fault and part details, while support needs prior commitments. Both can draw relevant facts from the same record without asking residents to repeat their story.

| Record | Example | Update |
| --- | --- | --- |
| Memory | Text contact preference | Revise on correction |
| State | Awaiting part or canceled | Change on valid events |
| History | Visit time and photos | Append actions and corrections |

### How MatrixOrigin separates responsibilities

Astra handles execution and recovery. The application records pending actions, reasons for waiting and the last confirmed business state. Memoria retains useful cross-session information and versions corrections. MOI connects tickets and images for subsequent investigation.<sup>[1]</sup><sup>[2]</sup><sup>[3]</sup>

Distinguish fixing one preference from restoring a full Memoria snapshot. If a phone number also changed, restoring everything may revive the old number. Inspect differences, preserve valid changes and correct the affected memory selectively.

If the technician corrects a part model, update the ticket and dependent actions. Retain the earlier conclusion and correction evidence in history. Revise any related equipment memory so retrieval does not reintroduce the mistake.

### Size the retention requirement

At 2,000 tickets a day, 12 events per ticket and 2 KB per event, daily text reaches about 48 MB, or 4.32 GB over 90 days in decimal units. One 1 MB photo per ticket adds 180 GB over that period. Attachment handling dominates storage cost.

The estimate excludes backups, thumbnails and indexes. Copying the same image at every reassignment increases storage further. Track the original location and access purpose to limit duplication and locate actual copies during cleanup.

Keep originals in controlled storage and include necessary descriptions and references in history. When customers request corrections, check the current ticket, retrievable memory and attachments separately. Update, restrict or remove material according to its purpose while preserving service continuity.

### References

[1] [MatrixOrigin · Memoria](https://matrixorigin.cn/memoria)

[2] [MatrixOrigin · Astra](https://matrixorigin.cn/astra)

[3] [MatrixOrigin · MatrixOne Intelligence](https://matrixorigin.cn/moi)
