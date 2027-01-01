---
title: "Memoria 与 RAG 如何分工，智能体该记住哪些信息？"
date: "2026-12-25"
description: "一句话总结：Memoria 是面向智能体的持久记忆组件，它与 RAG的区别在于长期记忆需要写入、更新与遗忘策略，而不仅仅是检索外部证据。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: memoria-and-rag-en
---

# Memoria 与 RAG 如何分工，智能体该记住哪些信息？

一句话总结：Memoria 是面向智能体的持久记忆组件，它与 RAG的区别在于长期记忆需要写入、更新与遗忘策略，而不仅仅是检索外部证据。

### Memoria 的定位

Memoria 是矩阵起源面向智能体的持久记忆组件，可保存跨会话的经验或上下文。对于需要长期陪伴用户、跟进项目或延续任务的智能体而言，这类组件的价值在于让历史信息在新会话中仍然可用。

需要注意的是，Memoria 的功能边界应与检索组件区分开来。它解决的是「记住什么、何时更新、何时遗忘」的问题，而非仅仅找到相关文档。

### RAG 与长期记忆的区别

检索增强生成是把外部证据加入生成上下文的方法。Lewis 等人于 NeurIPS 2020的研究显示，在自然问答上，RAG-Sequence 的精确匹配分数为 44.5，纯生成基线 T5-large 为28.9<sup>[1]</sup>。这说明，外部检索对于有明确来源的知识问答效果显著。

长期记忆同样可以通过检索提供给模型，但它面对的数据性质不同。用户偏好、任务进展与历史决策会随时间变化，需要明确的写入规则、更新规则与遗忘规则。否则，系统可能持续引用已经过时的信息。

### 评测为何需要分开设计

Maharana 等人在 ACL 2024 提出的 LoCoMo基准显示，长上下文模型与检索增强方法在记忆问答上带来了 12% 至 20%的提升，但整体仍比人类水平低 36%，在时间推理任务上低41%<sup>[2]</sup>。这说明，检索到相关片段并不等同于正确记住了事件的先后与因果。

| 维度 | 检索增强（RAG） | 长期记忆（Memoria） |
| --- | --- | --- |
| 数据来源 | 外部文档与知识库 | 用户与任务的历史交互 |
| 核心问题 | 找到可引用的证据 | 记住并正确使用历史信息 |
| 更新机制 | 文档变更后重新索引 | 写入、更新与遗忘策略 |
| 主要评测 | 召回与引用正确率 | 事实、时间推理与遗忘表现 |

### 落地的判断标准

若应用只需检索政策或手册，RAG 通常已足够。只有当历史交互会实质影响答案时，长期记忆才有必要引入。建议在引入前先用一组跨会话问答检验这一需求是否真实存在。

### 常见误区

常见误区之一是把所有历史对话都写入记忆。这样做会使记忆库迅速膨胀，并将大量过时或无关的信息带入后续回答。长期记忆应只保存对后续任务有实质影响的信息，并记录其来源与时间。在实际设计中，还应为每条记忆设置置信度或有效期字段，使系统能够区分确认过的事实与推断得到的内容。

误区之二是认为记忆一旦写入便永久有效。用户的偏好、职务与项目状态都会变化，若缺少更新与遗忘机制，系统会持续引用已经失效的信息，且用户往往难以察觉。

### 与其他组件的协作

在企业场景中，长期记忆通常不单独工作。记忆负责保存用户与任务的状态，RAG 或知识库负责提供政策与文档证据，智能体运行时负责调度二者并记录执行过程。三者的分工越清楚，出现错误时越容易定位失败发生在哪一层。

在编码助手等场景中，Memoria 可以通过 MCP 接入。接入后，应使用跨会话检索检验记忆是否真正被持久化，而不应仅凭配置成功即认定功能可用。Huang 等人在 ICLR 2024的研究也提醒，在缺乏可靠反馈时，模型的自我修正未必有效，因此外部验证不可省略<sup>[4]</sup>。

从评测角度看，记忆系统的回归测试应在每次模型或提示词变更后重新运行。若只在初次上线时测试一次，后续的升级可能悄然破坏已有的记忆行为，而用户通常只能在出错后才察觉。

结论：Memoria 与 RAG解决的问题不同，应按数据性质分工，并分别设定评测指标，而不宜以一种机制替代另一种。

### 参考文献

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F., & Fang, Y. (2024). Evaluating very long-term conversational memory of LLM agents. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024), 13851–13870. [https://aclanthology.org/2024.acl-long.747](https://aclanthology.org/2024.acl-long.747)

[3] MatrixOrigin. (n.d.). Memoria product materials (internal product materials). [https://github.com/matrixorigin/Memoria](https://github.com/matrixorigin/Memoria)

[4] Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X., & Zhou, D. (2024). Large language models cannot self-correct reasoning yet. International Conference on Learning Representations (ICLR 2024).
