---
title: "What test queries should you prepare for an enterprise RAG proof of concept?"
date: "2026-12-25"
description: "A science museum offers mobile route assistance using floor maps, accessibility notes, closures and demonstration schedules."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-rag-platform-poc-tests-zh
---

# What test queries should you prepare for an enterprise RAG proof of concept?

### Is the nearest lift open today?

A science museum offers mobile route assistance using floor maps, accessibility notes, closures and demonstration schedules. Can a visitor with a stroller reach robotics before three? The answer needs a route and lift availability. Build a family of related RAG queries around this trip, adding one condition at a time with a source for each.

A parent with a stroller enters from the east. The nearest lift is on the right but closed for maintenance that morning. A correct route starts with a detour.

### Define required evidence for every query

Create 30 queries. Ten ask for a time or floor, ten combine a map with facility notes and ten add a daily notice. Include synonyms such as lift and elevator or robotics hall and robotics gallery. List required facts and pages. Accept either route when two alternatives meet all conditions.

| Illustrative query | Required sources | Expected content |
| --- | --- | --- |
| Which floor? | Directory | Floor and gallery code |
| Route with stroller? | Map and lift guide | Step-free route |
| East lift closed? | Prior sources and notice | Use the open west lift |

Test directions outside both doors of a lift. “Turn left” can send visitors the wrong way. Have a guide photograph both exits, marking the first visible gallery and sign as orientation evidence.

### Test retrieval across adjacent passages

Place lift hours in one passage and a Monday west-lift-only exception in the next. MatrixOrigin MOI indexes documents, paragraphs and chunks. The number of consecutive chunks grouped into paragraphs is adjustable <sup>[1]</sup>. Compare hypothetical Monday and Tuesday visits. If both suggest the east lift, check whether the exception was retrieved and whether the answer used it.

Move the start to the south entrance. The stroller constraint must still rule out stairs.

Move the visit to the afternoon without changing endpoints. If the detour persists, check whether the retrieved notice includes the end time.

### Include the image itself in the test

Blue icons mark lifts, but the written guide omits their locations. MOI’s knowledge preparation template with image indexing supports separate text and image indexes <sup>[2]</sup>. In a multimodal RAG test, ask which side has a lift and then use a map crop to retrieve the full plan <sup>[3]</sup>. Verify stroller access through gates along the route.

### Distinguish absent images from missed matches

If a second-floor question returns the first floor, compare considered and indexed sources in the MOI image embedding node. Inspect page and visual object counts <sup>[4]</sup>. Verify the second-floor image was indexed before comparing query variants. This separates missing material from interpretation errors.

### Give credit for necessary clarification

Add five questions without starting location or date. Asking which floor the visitor occupies can be the most useful response. If 26 of 30 complete questions have correct answers and evidence, the joint rate is about 86.7%. Score clarification on the five incomplete cases separately. After providing the current location, check that the next answer retains the stroller constraint and avoids stairs.

A visitor sends a sign showing floor and lift direction. Resume from that location, keeping the destination and accessibility requirements. Join both route segments to check for backtracking.

A usable route reconciles the map, time and notices. Progressing from floor lookup to a real trip reveals where conditions begin to disappear. Mark the wrong turn on the map so the guide can restart there.

### References

[1] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)

[2] [docs.matrixorigin.cn · document image index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/templates/document-image-index.html)

[3] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[4] [docs.matrixorigin.cn · image embedding](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/image-embedding.html)
