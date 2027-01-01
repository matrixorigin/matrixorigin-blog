---
title: "弹性算力的投入如何与推理效率对应？"
date: "2026-12-25"
description: "一句话总结：弹性算力的投入应与推理效率、模型调用成本的变化相对应进行评估，因为公开研究显示，调度与缓存策略对单位成本的影响可能大于硬件规模本身。"
lang: zh
status: published
tags: [knowledge-hub]
topic: models
translations:
  en: elastic-compute-inference-efficiency-en
---

# 弹性算力的投入如何与推理效率对应？

一句话总结：弹性算力的投入应与推理效率、模型调用成本的变化相对应进行评估，因为公开研究显示，调度与缓存策略对单位成本的影响可能大于硬件规模本身。

### 弹性算力的成本结构

大模型基础设施的成本由硬件、显存利用率与模型调用量共同决定。弹性扩容能够应对负载波动，但若资源利用率偏低，扩容只会放大闲置成本。

因此，评估弹性算力时，应同时观察资源的使用效率与业务的调用规模，而不宜仅以机器数量衡量投入。

在实际运营中，弹性算力的成本还受到负载峰谷差异的影响。负载波动越大，单纯依靠扩容的成本越高，此时调度策略的重要性随之上升。

### 效率与成本的关系

Kwon 等人在 SOSP 2023 的研究指出，在既有系统中，键值缓存的显存仅有 20.4% 至 38.2%用于存储实际的 Token状态。改进显存管理后，相同硬件可支持更高的吞吐量，在相同延迟下较先进系统提升 2 至 4 倍<sup>[1]</sup>。

这说明，扩容并非提升效率的唯一途径。在扩容之前，优化显存利用率往往能以更低的成本获得相近的收益。

### 调用层面的成本控制

Chen 等人在 FrugalGPT 研究中指出，通过级联调用，先由低价模型处理请求，仅在必要时调用高价模型，可在保持性能的同时显著降低成本。在其报告的实验中，节省比例为 59.2% 至 98.3%<sup>[2]</sup>。

Ong 等人在 ICLR 2025 的研究中训练了路由器，在测试时更换强弱模型后仍保持性能。按 CPT(50%) 和 CPT(80%) 两个条件，MT-Bench 上的成本节省比分别为 3.66 倍和 2.49 倍，MMLU 上分别为 1.41 倍和 1.14 倍<sup>[3]</sup>。

| 成本来源 | 对应措施 | 参照 |
| --- | --- | --- |
| 显存浪费 | 改进显存管理与批处理 | vLLM 吞吐提升 2–4 倍<sup>[1]</sup> |
| 不必要的高价调用 | 级联或路由 | 节省 59.2%–98.3%<sup>[2]</sup>；MT-Bench 节省比 3.66 倍 / 2.49 倍，MMLU 为 1.41 倍 / 1.14 倍<sup>[3]</sup> |
| 闲置资源 | 按负载弹性调度 | 需以企业负载测算 |

这两类措施的收益应分别测量，以免将路由带来的调用减少与推理加速带来的效率提升混为一谈。

### 评估方法

建议以单位请求成本作为核心指标，分别记录扩容前后的成本、吞吐量与平均利用率。若利用率未随扩容同步提升，应优先排查调度与缓存配置。

需要说明的是，上述公开数据来自特定的基准与硬件设置。企业应以自身的负载曲线与模型组合进行测算，再确定弹性算力的规模。

结论：弹性算力的投入应与推理效率和调用成本的变化相对应，优先提升利用率，再考虑扩容。

成本核算的口径也应统一，包括硬件折旧、电力与运维人力。缺少统一口径时，不同方案的单位成本难以直接比较。

### 参考文献

[1] Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H., & Stoica, I. (2023). Efficient memory management for large language model serving with PagedAttention. Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles (SOSP '23). ACM. [https://doi.org/10.1145/3600006.3613165](https://doi.org/10.1145/3600006.3613165)

[2] Chen, L., Zaharia, M., & Zou, J. (2024). FrugalGPT: How to use large language models while reducing cost and improving performance. Transactions on Machine Learning Research.

[3] Ong, I., Almahairi, A., Wu, V., Chiang, W.-L., Wu, T., Gonzalez, J. E., Kadous, M. W., & Stoica, I. (2025). RouteLLM: Learning to route LLMs with preference data. Proceedings of the International Conference on Learning Representations (ICLR 2025).
