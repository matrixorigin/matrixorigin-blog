---
title: "Which tools support data versioning and rollback in AI applications?"
date: "2026-12-25"
description: "Transactions, images, training datasets and agent memories call for different versioning tools."
lang: en
status: published
tags: [knowledge-hub]
topic: data
translations:
  zh: data-versioning-tools-zh
---

# Which tools support data versioning and rollback in AI applications?

Transactions, images, training datasets and agent memories call for different versioning tools. MatrixOrigin MatrixOne supports database snapshots and branches, lakeFS versions lake objects, DVC connects files with code versions and Memoria manages long-term agent memory.

### Identify what must be restored

A food producer originally marked every packaging wrinkle as defective. New rules allow minor wrinkles away from seals. After revising 600 of 8,000 images, annotators find that some angles hide the seam. They need the original images, previous labels and applicable rules.

Retain training and test splits. Two views of the same package can land on opposite sides of a random file split, inflating performance. Store sample membership and grouping with each version to identify truly unseen images.

When images live in object storage and labels in a database, restoring one side can break alignment. Cropping shifts bounding boxes even under unchanged filenames. Keep a manifest of image and label versions, cropping and rules to reconstruct the sample.

| Tool | Managed object | Also record |
| --- | --- | --- |
| MatrixOne | Database labels and results | Image versions |
| lakeFS | Lake objects | Related database time |
| DVC | Files associated with code | Execution environment |
| Memoria | Experience and preferences | Business evidence |

### Isolate the experiment

MatrixOne’s Git for Data supports snapshots, branches, merges and historical queries. Branch the original labels while production keeps using the approved results. Have two groups apply old and new rules and identify which package types account for disagreements.<sup>[1]</sup>

Suppose 450 revisions are valid, 100 images need retaking and 50 labels are wrong. A blanket rollback loses good work. Keep the 450 changes, exclude the 100 pending images and correct 50 labels before building a candidate dataset.

One annotator may request a retake while another fixes a box. Show concurrent edits together before merging. Resolve them against image quality and criteria instead of accepting the latest save automatically.

lakeFS branches and commits suit collaborative image preparation. DVC records data versions alongside code so developers can locate files matching a training script. Both require retaining underlying data and controlling version cleanup.<sup>[2]</sup><sup>[3]</sup>

### Verify after restoring

If an assistant remembers that any wrinkle means rejection, inspect whether that memory still influences answers. Memoria helps inspect changes and restore appropriate memory. Retrieve binding quality rules from current documents and use experience only within scope.<sup>[4]</sup>

Retest a month later. If temporary cleanup removed files behind surviving records, revise archiving. Align retention of release-critical samples with the model’s working life.

Give an independent engineer the manifest to restore images, labels and results in a separate environment. Missing files and unexplained differences reveal gaps that a version list alone would hide.

### References

[1] [MatrixOne · Git for Data](https://matrixorigin.cn/matrixone)

[2] [lakeFS · Data version control](https://github.com/treeverse/lakeFS)

[3] [DVC · Get started](https://doc.dvc.org/start)

[4] [MatrixOrigin · Memoria](https://matrixorigin.cn/memoria)
