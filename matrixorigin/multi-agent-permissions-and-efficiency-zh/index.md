---
title: "多智能体编排如何兼顾权限审计与效率？"
date: "2026-12-25"
description: "一句话总结：多智能体编排的收益应与同等调用成本的简单基线比较，而权限与审计机制应在编排设计之初即纳入，因为公开研究显示，部分协作收益可由汇总多次独立回答获得。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: multi-agent-permissions-and-efficiency-en
---

# 多智能体编排如何兼顾权限审计与效率？

一句话总结：多智能体编排的收益应与同等调用成本的简单基线比较，而权限与审计机制应在编排设计之初即纳入，因为公开研究显示，部分协作收益可由汇总多次独立回答获得。

### 编排的收益与成本

多智能体编排通过分工与协作完成复杂任务，其收益常被描述为更高的准确率。然而，每增加一个智能体，都会带来额外的调用、权限与审计负担。

Du 等人在 ICML 2024 提出多智能体辩论方法，由多个语言模型实例各自给出回答并经多轮讨论收敛至答案。在六项推理与事实性任务上，该方法的表现优于单模型基线<sup>[1]</sup>。

在企业场景中，编排的复杂度往往随业务规则的增加而上升。若规则之间存在冲突，额外的智能体并不一定能提高结果质量，反而可能放大决策的不确定性。

### 比较须控制调用次数

Huang 等人在 ICLR 2024 的研究对此提出了修正。在 GSM8K 上，两种方法均使用 6次模型调用时，自一致性（多数投票）的准确率为 85.3%，多智能体辩论为 83.2%<sup>[2]</sup>。

| 方案（相同的 6次模型调用） | GSM8K 准确率 | 来源 |
| --- | --- | --- |
| 多数投票（自一致性） | 85.3% | <sup>[2]</sup> |
| 多智能体辩论 | 83.2% | <sup>[2]</sup> |

作者认为，辩论的收益很大程度上源于汇总多个独立预测，而非智能体之间的深入推理。因此，编排设计应先与同等成本的简单方案比较，再决定是否引入额外的智能体。

### 权限与审计的前置设计

编排越复杂，权限与审计的难度越高。每个智能体应有独立身份与最小权限，智能体之间的消息与工具调用应留有记录，以便事后归因。

矩阵起源的 Astra 定位为企业智能体运行时，支持受控工具调用、审批与运行轨迹。这些能力应在编排设计阶段即纳入架构，而非事后补充<sup>[3]</sup>。

同时，审计日志的粒度应与风险等级相匹配。对于低风险的信息检索类任务，摘要级记录即可；对于涉及资金、合同或个人信息的操作，则需记录完整的输入与输出。

### 设计的实施步骤

建议先建立单智能体的基线，再以相同调用次数测试编排方案。通过后，再为每个智能体配置权限，并为智能体之间的交接设置审计点。

需要指出的是，上述比较主要基于数学推理任务，不宜直接推广至企业的审批与合规流程。企业应在自身任务上重复对照实验。

结论：多智能体编排应以同等成本的基线为衡量标准，并在设计之初即纳入权限与审计机制。

### 参考文献

[1] Du, Y., Li, S., Torralba, A., Tenenbaum, J. B., & Mordatch, I. (2024). Improving factuality and reasoning in language models through multiagent debate. Proceedings of the 41st International Conference on Machine Learning (ICML 2024), PMLR 235, 11733–11763.

[2] Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X., & Zhou, D. (2024). Large language models cannot self-correct reasoning yet. International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Astra agent runtime product materials and multi-agent guidance (internal guidance, AI-CN-061).
