---
title: "How do you select an enterprise RAG platform?"
date: "2026-12-25"
description: "A customer sends a photograph of an old connector and asks whether a new model fits. The parts look alike but differ in thread size. An adapter is required."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: enterprise-rag-platform-selection-zh
---

# How do you select an enterprise RAG platform?

### Can the similar fitting go straight in?

A customer sends a photograph of an old connector and asks whether a new model fits. The parts look alike but differ in thread size. An adapter is required. When comparing enterprise RAG platforms, identify the model retrieved, the dimension table found and whether the adapter note beneath it reached the answer. Each step explains a possible success or error.

The lettering has worn away. Two stocked parts share an outer diameter, but one needs an adapter. Asking for the bore measurement could settle the issue faster than five more similar images.

### Retrieval granularity determines context

A short model code may rely on several surrounding paragraphs. MatrixOrigin MOI builds document, paragraph and chunk indexes together, grouping three consecutive chunks per paragraph by default <sup>[1]</sup>. Try the full model code and its abbreviation. Where a short passage matches the code but omits installation conditions, compare how well multilevel retrieval recovers the full explanation.

| Input | Required evidence | Likely confusion |
| --- | --- | --- |
| Full code | Specification table | Similar codes |
| Photograph | Product image and dimensions | Same shape, different thread |
| Follow-up on fit | Installation notes | Adapter conditions |

Ask the engineer to draft a reply beside the photo, giving the adapter code or requesting a bore measurement. The customer can act on that request and the same thread can continue when the measurement arrives.

### When is an image index useful?

Close-ups often lack legible markings. Caption search may group several silver connectors together. MatrixOrigin MOI’s knowledge preparation template with image indexing processes text and images separately and indexes pages and visual objects <sup>[2]</sup>. For multimodal RAG, compare an unlabelled close-up with a written description and identify additional candidates each route recovers.

A bench photo may show the old fitting beside the proposed replacement. Ask which side needs replacing before treating either measurement as a requirement.

Send the photograph first and supply the measurement only when asked. If another upload is requested, check whether the second search kept the original product clues.

### Explain answers through retrieval results

In MOI knowledge base chat, preview the source or inspect the run trace in developer view <sup>[3]</sup>. If the assistant claims a direct fit, verify the model behind the table. A missing installation note suggests a retrieval issue. If both sources are present, investigate interpretation of the exception. Separating these faults makes improvement more practical.

### Measure cost per resolved inquiry

With 100 sample inquiries, one approach costs RMB 90 and resolves 75 correctly. Another costs RMB 100 and resolves 90. Divide total spending by correct replies. The two unit costs are RMB 1.20 and about RMB 1.11. Track staff time for escalations separately to compare extra image retrieval spending with manual search time saved.

Check enquiries needing another photo. One close-up with a scale may settle a quote that day, while repeated requests can cost another working day.

### Locate the model charges

MatrixOrigin Genesis groups external calls by key or model and distinguishes input, output and cache usage. Internal AI Studio workflow usage appears in the AI Services ledger <sup>[4]</sup>. Reconcile both for the same inquiries to investigate long inputs, image processing and repeated follow-ups. Check in particular whether repeated attachments in one message are processed more than once.

For replacement parts, prioritize correct model identification, complete restrictions and accessible evidence. Compare cost per correct resolution to match actual service needs. After measurement, identify which fitting was ruled out.

### References

[1] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)

[2] [docs.matrixorigin.cn · document image index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/templates/document-image-index.html)

[3] [docs.matrixorigin.cn · chat search](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/knowledge-bases/chat-search.html)

[4] [docs.matrixorigin.cn · genesis usage](https://docs.matrixorigin.cn/moi/zh/5.0/guides/billing/genesis-usage.html)
