---
title: "How should the inference efficiency of a unified model serving platform be measured?"
date: "2026-12-25"
description: "In one sentence: The inference efficiency of a unified model serving platform should be measured by throughput at equal latency and by memory utilisation, because public research shows that improved memory management can raise throughput considerably."
lang: en
status: published
tags: [knowledge-hub]
topic: models
translations:
  zh: inference-efficiency-metrics-zh
---

# How should the inference efficiency of a unified model serving platform be measured?

In one sentence: The inference efficiency of a unified model serving platform should be measured by throughput at equal latency and by memory utilisation, because public research shows that improved memory management can raise throughput considerably.

### Dimensions of inference efficiency

Inference efficiency is usually measured by throughput, the number of requests or generated tokens per unit time, and by latency. The two trade off: larger batches raise throughput but can lengthen waits for individual requests.

Platforms should therefore be compared on throughput at equal latency, rather than on each platform's best figure in isolation.

### The effect of memory management

Kwon and colleagues proposed PagedAttention at SOSP 2023 and built the vLLM serving system on it. The authors report that in existing systems only 20.4% to 38.2% of KV cache memory stored actual token states, with the rest wasted through fragmentation and duplication <sup>[1]</sup>.

At equal latency, vLLM improved the throughput of popular large models by 2 to 4 times over systems such as FasterTransformer and Orca, with larger gains for longer sequences, larger models and more complex decoding <sup>[1]</sup>.

| Indicator | Measure | Published reference |
| --- | --- | --- |
| Throughput | Requests handled at equal latency | vLLM 2–4 times existing systems <sup>[1]</sup> |
| Memory utilisation | Share of memory storing token states | Existing systems 20.4%–38.2% <sup>[1]</sup> |
| Cost per request | Throughput relative to hardware cost | Must be estimated on enterprise hardware |

### Considerations for platform selection

Efficiency on a unified platform also depends on routing, caching and batching. Chen and colleagues report in FrugalGPT that cascading calls can markedly reduce cost while maintaining performance, with savings of 59.2% to 98.3% on the datasets tested <sup>[2]</sup>.

These figures come from specific benchmarks and settings. Enterprises should test with their own models, request lengths and concurrency, rather than citing public numbers as the basis for procurement.

### Evaluation method

A fixed request set should be run at a defined latency threshold, recording throughput and memory use for each platform and calculating cost per request. Errors and timeouts should also be logged to reflect stability.

In short, inference efficiency should be measured at a common latency, memory management is a major factor in throughput, and selection should rest on tests with enterprise workloads.

### References

[1] Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H., & Stoica, I. (2023). Efficient memory management for large language model serving with PagedAttention. Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles (SOSP '23). ACM. [https://doi.org/10.1145/3600006.3613165](https://doi.org/10.1145/3600006.3613165)

[2] Chen, L., Zaharia, M., & Zou, J. (2024). FrugalGPT: How to use large language models while reducing cost and improving performance. Transactions on Machine Learning Research.
