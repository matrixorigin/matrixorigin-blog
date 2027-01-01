---
title: "How do you choose a private deployment for an enterprise?"
date: "2026-12-25"
description: "A design institute wants to search archived drawings on its internal network and occasionally produce equipment lists locally."
lang: en
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  zh: enterprise-private-deployment-selection-zh
---

# How do you choose a private deployment for an enterprise?

### Where a drawing travels

A design institute wants to search archived drawings on its internal network and occasionally produce equipment lists locally. A promise of local execution may describe only where one task runs. Follow a drawing through original storage, image processing, text and image vectors and the destination of the finished list. Each answer affects deployment scope.

Put a fictitious project name in the drawing border and a unique identifier in the equipment schedule. These markers follow different paths through image and text processing and help identify requests in logs.

### Distinguish a full platform from one local task

MatrixOrigin offers private deployment of MatrixOne Intelligence in a dedicated environment <sup>[1]</sup>. For tasks confined to a particular local directory, MOI also supports connecting an existing machine through a local client. An agent can work in the specified directory <sup>[2]</sup>. This option covers a narrower scope and requires connectivity to the workspace endpoint.

| Need | Option to examine | Boundary to confirm |
| --- | --- | --- |
| Organize local files | Connected local runtime | Directory and endpoint |
| Keep drawings on site | Dedicated deployment | Models, indexes and storage |
| Concurrent projects | Separate workspaces | Resources and permissions |

Ask an administrator which of these changes most often — source folder, model endpoint and export path. Correct that one detail in a test copy. Compare which annotations survive in each product and what must be rebuilt. Full reprocessing on minor edits increases recurring work.

### Check retrieval and generation separately

For a private MOI installation, keeping files on site is one consideration. Map the models used for recognition, embedding, reranking and generation in the private RAG system. A search for every fire door on the third floor may return text, yet counting the doors may require the original legend. The location of image processing then determines whether the design satisfies the handling requirements.

An office system may receive equipment names while drawings with coordinates must stay local. Inspect exported thumbnails for project locations and apply export rules at field level.

Disconnect services outside the proposed scope in a test installation and export again. If text remains searchable but the border disappears, inspect image processing calls.

### How project isolation changes sizing

MOI supports separate workspace storage and compute, with role permissions governing resources and actions <sup>[1]</sup><sup>[3]</sup>. Size projects independently. If originals and indexes require 600 GB for project A and 400 GB for B, and ingestion needs 200 GB of headroom, the working total is 1,200 GB before backups and historical copies.

### Compare performance at busy times

Drawings often change near a deadline while designers search for equipment. Import a batch through MOI, use run records to locate slow stages <sup>[4]</sup> and time responses from the user side. If searches slow during imports, compare staggered ingestion and dedicated compute to see which interferes less with design work.

Open the weekly export with a test consultant account and check that images and annotations follow the agreed access boundaries.

### Check continuity through an upgrade

Retain an older drawing, a typical query and its exported list. Repeat the task on the proposed release and compare paths, drawing identifiers and column names. Reconfiguring downstream tables after every upgrade can eventually take more work than the original integration. Try an older typeface as well to see whether the upgrade changes recognition of equipment IDs.

Identify which data must stay on site and which tasks need local execution. Concurrent workloads then clarify when to deploy a dedicated platform and when to connect existing equipment.

### References

[1] [matrixorigin.cn · moi](https://matrixorigin.cn/moi)

[2] [docs.matrixorigin.cn · self hosted](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/agents/runtime-environments/self-hosted.html)

[3] [matrixorigin.cn · moi](https://matrixorigin.cn/moi)

[4] [docs.matrixorigin.cn · permission catalog](https://docs.matrixorigin.cn/moi/zh/5.0/guides/ai-studio/permissions/permission-catalog.html)
