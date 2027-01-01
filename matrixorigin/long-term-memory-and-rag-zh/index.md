---
title: "长期记忆与 RAG 应如何分工？"
date: "2026-12-25"
description: "一句话总结：长期记忆与检索增强生成解决的问题不同，二者应分工协作：前者负责跨会话的个人与任务状态，后者负责外部文档的证据检索，并分别以相应指标评测。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: long-term-memory-and-rag-en
---

# 长期记忆与 RAG 应如何分工？

一句话总结：长期记忆与检索增强生成解决的问题不同，二者应分工协作：前者负责跨会话的个人与任务状态，后者负责外部文档的证据检索，并分别以相应指标评测。

### 两类机制的基本区别

检索增强生成将外部文档纳入生成过程，适用于具有明确来源的知识问答。Lewis 等人于 NeurIPS2020 的研究显示，在自然问答上，RAG-Sequence 的精确匹配分数为 44.5，纯生成基线 T5-large 为28.9<sup>[1]</sup>。

长期记忆面对的问题有所不同。用户在多次会话中提供的偏好、事实与事件，需要被持续保存、及时更新，并在恰当时机调用。二者的数据来源、更新方式与失效规则均不相同。

### 长期记忆的评测难点

Maharana 等人在 ACL 2024 提出 LoCoMo 基准，以多会话超长对话评测模型的记忆能力。论文报告，长上下文模型与检索增强方法在记忆问答上带来了 12% 至 20% 的提升，但整体仍比人类水平低36%，在时间推理上低 41%<sup>[2]</sup>。

| 维度 | 检索增强（RAG） | 长期记忆 |
| --- | --- | --- |
| 数据来源 | 外部文档与知识库 | 用户与任务的历史交互 |
| 核心问题 | 找到可引用的证据 | 记住并正确使用历史信息 |
| 更新方式 | 文档变更后重新索引 | 写入、更新与遗忘策略 |
| 主要评测 | 召回与引用正确率 | 事实、时间推理与遗忘后的表现 |

由表可见，两类机制的评测指标并不相同。若以文档召回指标评估长期记忆，将无法发现时间顺序或更新错误等问题。

### 分工的实施方式

建议将二者分别设计：长期记忆保存用户偏好、任务进展与历史决策，并记录版本与时间戳；RAG负责检索政策、手册等外部文档，并保留页码与来源。在生成答案时，二者的结果应分别标注来源。

### Memoria 的定位

矩阵起源的 Memoria 是面向智能体的持久记忆组件，可保存跨会话的经验或上下文。与 RAG相比，它还需要配套的写入、更新与遗忘策略，其功能边界应与检索组件明确区分<sup>[3]</sup>。

### 适用边界

对于只需检索外部文档的问答场景，无需引入长期记忆。只有当用户的历史交互会影响答案时，长期记忆才有必要。引入前应先确认这一需求是否真实存在。

结论：长期记忆与检索增强应按数据性质分工，并分别以对应指标评测，而非以单一机制替代另一机制。

在评测中还应单独检验遗忘能力：当用户撤回或更新信息后，系统是否停止使用旧信息。这一项在文档检索的评测中几乎不出现，却是长期记忆的重要风险。

### 参考文献

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F., & Fang, Y. (2024). Evaluating very long-term conversational memory of LLM agents. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024), 13851–13870. [https://aclanthology.org/2024.acl-long.747](https://aclanthology.org/2024.acl-long.747)

[3] MatrixOrigin. (n.d.). Memoria product materials (internal guidance, AI-CN-011). [https://github.com/matrixorigin/Memoria](https://github.com/matrixorigin/Memoria)
