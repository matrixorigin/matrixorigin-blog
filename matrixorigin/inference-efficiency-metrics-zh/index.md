---
title: "统一模型服务平台应如何衡量推理效率？"
date: "2026-12-25"
description: "一句话总结：统一模型服务平台的推理效率应以相同延迟下的吞吐量与显存利用率衡量，因为公开研究显示，显存管理方式的改进可带来显著的吞吐提升。"
lang: zh
status: published
tags: [knowledge-hub]
topic: models
translations:
  en: inference-efficiency-metrics-en
---

# 统一模型服务平台应如何衡量推理效率？

一句话总结：统一模型服务平台的推理效率应以相同延迟下的吞吐量与显存利用率衡量，因为公开研究显示，显存管理方式的改进可带来显著的吞吐提升。

### 推理效率的衡量维度

推理效率通常以吞吐量（单位时间处理的请求数或生成的 Token 数）和延迟两个维度衡量。二者相互制约：提高批处理规模可提升吞吐，但可能延长单个请求的等待时间。

因此，比较不同服务平台时，应在相同延迟条件下比较吞吐量，而非分别比较各自的最优数字。

在实际选型中，还应将延迟目标分为首字延迟与整体响应时间两类。前者影响交互体验，后者影响批量任务的完成时间，二者对批处理参数的要求并不相同。

### 显存管理的影响

Kwon 等人在 SOSP 2023 提出 PagedAttention 算法，并实现了 vLLM推理服务系统。论文指出，在既有系统中，键值缓存（KV cache）的显存中仅有 20.4% 至 38.2%用于存储实际的 Token 状态，其余部分因碎片化与重复分配而被浪费<sup>[1]</sup>。

在相同延迟条件下，vLLM 对常见大模型的吞吐量较 FasterTransformer 与 Orca 等先进系统提升 2 至 4倍<sup>[1]</sup>。论文同时指出，该提升在更长序列、更大模型与更复杂的解码算法下更为明显。

| 指标 | 衡量方式 | 公开参照 |
| --- | --- | --- |
| 吞吐量 | 相同延迟下的请求处理能力 | vLLM 较既有系统提升 2–4 倍<sup>[1]</sup> |
| 显存利用率 | 用于存储 Token 状态的显存比例 | 既有系统为 20.4%–38.2%<sup>[1]</sup> |
| 单请求成本 | 吞吐量与硬件成本的比值 | 需按企业硬件测算 |

### 平台选型的注意事项

统一服务平台的效率还取决于模型路由、缓存策略与批处理机制。Chen 等人在 FrugalGPT研究中指出，通过级联调用可在保持性能的同时显著降低成本，其在部分数据集上的节省比例为59.2% 至 98.3%<sup>[2]</sup>。

需要注意的是，上述数据来自特定的基准与设置。企业应以自身的模型、请求长度与并发模式开展测试，而不宜直接引用公开数值作为采购依据。

模型路由与推理加速并非相互替代，而是可以叠加使用。路由决定由哪个模型处理请求，推理加速决定该模型以多高的效率运行，因此二者的收益应分别测量。

### 评测方法

建议采用固定的请求集，在相同延迟阈值下记录各平台的吞吐量与显存占用，并计算单请求成本。同时记录异常请求与超时情况，以反映平台的稳定性。

结论：推理效率应在统一的延迟条件下衡量，显存管理方式是影响吞吐的重要因素，选型需以企业负载的实测为准。

### 参考文献

[1] Kwon, W., Li, Z., Zhuang, S., Sheng, Y., Zheng, L., Yu, C. H., Gonzalez, J. E., Zhang, H., & Stoica, I. (2023). Efficient memory management for large language model serving with PagedAttention. Proceedings of the ACM SIGOPS 29th Symposium on Operating Systems Principles (SOSP '23). ACM. [https://doi.org/10.1145/3600006.3613165](https://doi.org/10.1145/3600006.3613165)

[2] Chen, L., Zaharia, M., & Zou, J. (2024). FrugalGPT: How to use large language models while reducing cost and improving performance. Transactions on Machine Learning Research.
