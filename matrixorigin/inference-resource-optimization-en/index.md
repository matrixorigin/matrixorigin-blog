---
title: "How can enterprises improve inference performance and compute utilization?"
date: "2026-12-25"
description: "Start by finding where users wait. A delayed meeting summary may mean transcription is still running or a model is processing a long transcript."
lang: en
status: published
tags: [knowledge-hub]
topic: models
translations:
  zh: inference-resource-optimization-zh
---

# How can enterprises improve inference performance and compute utilization?

Start by finding where users wait. A delayed meeting summary may mean transcription is still running or a model is processing a long transcript. Treating the whole delay as a compute shortage can leave deadlines unmet even after expansion.

### Identify the result people need first

Chairs often need owners and deadlines before participants need full minutes. Time delivery of the first action list and full minutes separately. Extract confirmed decisions from the shared transcript first, then check for revisions when complete. This clarifies which delay to address first. Readers spotting an omission can return to the relevant recording and verify the speaker’s words before making corrections.

### Time one meeting end to end

Suppose transcription takes 90 seconds, speaker cleanup 15, queuing 40 and generation 35. The serial total is 180 seconds. Doubling generation speed saves 17.5 seconds, about 9.7% overall. Cutting the queue to ten seconds saves 30.

Sort 100 meetings by completion time and inspect the 95th observation. A two-minute median and eight-minute 95th observation mean trimming a few seconds from routine meetings will do little for those waiting longest. Check whether slow cases involve many speakers or long recordings.

Separate routine morning demand from meetings ending on the hour. A few submissions per minute can turn into dozens at once. If users need action items immediately after meetings, reproduce the arrival pattern and measure delivery for the slowest group.

| Symptom | Inspect first | Experiment |
| --- | --- | --- |
| Queue spike | Arrival bursts | Stagger low-priority work |
| Late first output | Transcript size and repetition | Select relevant sections |
| Slow generation | Concurrency and memory | Tune batching and concurrency |

### Quantify repeated work

MatrixOrigin Genesis examines application inputs and inference resources within a task. Sending a 40,000-token transcript separately for a summary, decisions, risks and actions uses 160,000 input tokens. One full indexing pass plus four 6,000-token selections uses 64,000, a 60% reduction.<sup>[1]</sup>

Use confirmed actions as a reference. If shorter inputs miss eight of 200 actions across 50 meetings, trace each omission. If final remarks account for most misses, include closing passages with topic excerpts and remeasure omissions and input volume.

That estimate covers inputs only. Indexing produces output and adds delay. Test meetings with revisions, such as a Wednesday deadline moved to Friday in the final minutes. Missing the last correction creates rework despite faster generation.

### Use spare capacity selectively

With self-hosted vLLM, continuous batching lets new requests join active work. Raise concurrency in steps and monitor useful output per second, memory headroom and peak waits. If throughput flattens while delays surge, retest the preceding configuration on meetings of different lengths.<sup>[2]</sup>

Hold meetings, model version and output requirements constant and warm up before timing. Queue unusually long recordings separately. If short meetings finish faster, check that long meetings are not perpetually overtaken and raise priority with waiting time if needed.

Reprocess archived recordings at night and prioritize current decisions and actions during the day. Count on-time minutes requiring no corrections per hour to give utilization a business meaning.

### References

[1] [MatrixOrigin · Genesis](https://matrixorigin.cn/genesis)

[2] [vLLM · Documentation](https://docs.vllm.ai/en/latest/)
