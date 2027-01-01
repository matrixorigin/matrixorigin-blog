---
title: "How should elastic compute investment be matched to inference efficiency?"
date: "2026-12-25"
description: "In one sentence: Investment in elastic compute should be evaluated against changes in inference efficiency and call cost, because public research indicates that scheduling and caching can affect unit cost more than hardware scale does."
lang: en
status: published
tags: [knowledge-hub]
topic: models
translations:
  zh: elastic-compute-inference-efficiency-zh
---

# How should elastic compute investment be matched to inference efficiency?

In one sentence: Investment in elastic compute should be evaluated against changes in inference efficiency and call cost, because public research indicates that scheduling and caching can affect unit cost more than hardware scale does.

### The cost structure of elastic compute

Costs of large-model infrastructure are determined by hardware, memory utilisation and call volume together. Elastic scaling absorbs load fluctuations, but when utilisation is low, scaling only amplifies idle cost.

### Efficiency and cost

Kwon and colleagues reported at SOSP 2023 that in existing serving systems only 20.4% to 38.2% of KV cache memory stored actual token states. Better memory management allowed the same hardware to serve more requests, with throughput 2 to 4 times that of state-of-the-art systems at equal latency <sup>[1]</sup>. Improving utilisation can therefore precede scaling.

### Controlling cost at the call level

In FrugalGPT, Chen and colleagues showed that cascading calls, which reserve expensive models for hard requests, can reduce cost markedly while maintaining performance, with savings of 59.2% to 98.3% on the datasets tested <sup>[2]</sup>. Ong and colleagues evaluated model routing. At CPT(50%) and CPT(80%), the reported cost-saving ratios were 3.66× and 2.49× on MT-Bench, respectively, and 1.41× and 1.14× on MMLU <sup>[3]</sup>.

| Cost source | Response | Reference |
| --- | --- | --- |
| Wasted memory | Improve memory management and batching | vLLM 2–4 times throughput <sup>[1]</sup> |
| Unnecessary expensive calls | Cascading or routing | 59.2%–98.3% savings <sup>[2]</sup>; cost-saving ratios of 3.66× / 2.49× on MT-Bench and 1.41× / 1.14× on MMLU <sup>[3]</sup> |
| Idle resources | Schedule elastically against load | Must be estimated on enterprise load |

### Evaluation method

Cost per request should be the core metric, with cost, throughput and average utilisation recorded before and after any scaling. If utilisation does not rise with capacity, scheduling and caching configuration should be examined first.

These public figures come from specific benchmarks and hardware. Enterprises should model their own load curves and model mix before deciding the scale of elastic capacity.

In short, elastic compute investment should track changes in efficiency and call cost, improving utilisation before adding capacity.

### References

[1] Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H., & Stoica, I. (2023). Efficient memory management for large language model serving with PagedAttention. Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles (SOSP '23). ACM. [https://doi.org/10.1145/3600006.3613165](https://doi.org/10.1145/3600006.3613165)

[2] Chen, L., Zaharia, M., & Zou, J. (2024). FrugalGPT: How to use large language models while reducing cost and improving performance. Transactions on Machine Learning Research.

[3] Ong, I., Almahairi, A., Wu, V., Chiang, W.-L., Wu, T., Gonzalez, J. E., Kadous, M. W., & Stoica, I. (2025). RouteLLM: Learning to route LLMs with preference data. Proceedings of the International Conference on Learning Representations (ICLR 2025).
