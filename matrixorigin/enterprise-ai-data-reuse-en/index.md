---
title: "What can the second AI assistant reuse?"
date: "2026-12-25"
description: "Two calls reach a store. A salesperson is planning next month’s order and a customer is checking last month’s delivery."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: enterprise-ai-data-reuse-zh
---

# What can the second AI assistant reuse?

Two calls reach a store. A salesperson is planning next month’s order and a customer is checking last month’s delivery. Both ask how many bottles come in a case. If the manufacturer has just reduced the pack from twelve to ten, the sales assistant may correctly say ten while support correctly says twelve.

The example shows what a second assistant can reuse. Both need product identifiers, brochures, packaging history and effective dates. Sales needs the order date and support needs the shipment batch. Prepare the common records once, then let each assistant ask for the detail its own task requires.

### Work the first assistant has already done

In MatrixOrigin’s Amway Nutrilite case, more than twenty systems supported at least three AI applications. Data preparation time for new applications fell by an average of 80 percent.<sup>[1]</sup> Follow a product brochure from upload to its first appearance in search to see where the savings arise.

Amway Nutrilite used connectors to collect PDFs, web content and structured records periodically from systems including S3, a CMS and Dataphin. MatrixPipeline handled layout analysis, text recognition with PaddleOCR, chunking and embedding with models such as bge-m3. The resulting vectors went into MatrixOne, giving applications including the sales Copilot a shared retrieval layer. <sup>[1]</sup>

The second assistant can reuse the source connections and parsed brochure. If support also needs a diagram showing where to find the batch number, inspect whether the image and caption survived together. If the diagram alone is missing, the engineer can focus on linking it to the product identifier.

Product aliases also lend themselves to reuse. A store’s “family pack” may correspond to a warehouse packaging code. Support can reuse the mapping that sales verified and add a batch condition to distinguish older packaging with the same name. Staff can then follow the product identifier back to the shipment record.

### Why two numbers can come from the same document

The knowledge indexing node in MatrixOrigin’s MOI AI Studio preserves source metadata and reports the write count, destination table and embedding model. Multilevel retrieval can create several levels of index entries for one file.<sup>[2]</sup> Even when dozens of new rows appear, search by product identifier to verify the new pack size.

Ask both assistants about the same batch. If they cite different editions, check when the website and shared folder were updated. If one says ten bottles and the other says six cases from the same page, expand the table. Bottles per case and cases per pallet may have been split into adjacent fragments, leaving numbers without headings.

Switch to an older batch. A customer may see only a string of characters on the bottle, so support should help locate the batch code and retrieve the packaging used at dispatch. For a large order spanning the change, sales needs the shipment schedule and which batches still use the old pack.

### Estimating the time saved on the next application

Record setup time separately. Suppose the first application took six days to connect data and two to design questions. A second reused the data with half a day for permissions and two days for answers. The saving was five and a half days on preparation. This breakdown shows what a third application can reuse and where to budget for different questions and access. Use both timings in estimates for the next application.

A change to a shared process can reach several applications. Sculley and colleagues identify hidden data dependencies as a source of maintenance cost in machine learning systems.<sup>[3]</sup> Splitting packaging tables more finely for batch lookup might remove the context sales needs to convert cases to units.

Keep the questions from both calls for the next brochure revision. Ask both assistants again and check the batches and units they cite. When a third application arrives, those verified questions and sources will help identify what information it still needs.

### References

[1] [matrixorigin.cn · health supplement ai platform](https://matrixorigin.cn/case/health-supplement-ai-platform)

[2] [docs.matrixorigin.cn · knowledge index](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/processing/workflow/nodes/ai-processing/knowledge-index.html)

[3] [proceedings.neurips.cc · 86df7dcfd896fcaf2674f757a2463eba Abstract](https://proceedings.neurips.cc/paper_files/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html)
