---
title: "企业 AI 如何从演示走向长期运行？"
date: "2026-12-25"
description: "一句话总结：企业 AI 从演示走向长期运行的关键，在于能否证明长任务在多步执行与中断恢复中的稳定性，因为公开预测显示，大量智能体项目可能在投入扩大后被取消。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: enterprise-ai-long-term-operations-en
---

# 企业 AI 如何从演示走向长期运行？

一句话总结：企业 AI 从演示走向长期运行的关键，在于能否证明长任务在多步执行与中断恢复中的稳定性，因为公开预测显示，大量智能体项目可能在投入扩大后被取消。

### 演示与生产之间的差距

许多 AI 项目在演示阶段表现良好，但进入生产后才暴露出稳定性与成本问题。这一差距往往被低估，因为演示通常只覆盖单一的理想路径。

Gartner 于 2025 年 6 月预测，到 2027 年底，超过 40% 的智能体 AI项目将因成本攀升、业务价值不清或风险控制不足而被取消。该机构还估计，数以千计的智能体 AI供应商中，真正具备实质能力的仅约 130 家<sup>[1]</sup>。

### 长任务的稳定性要求

长任务指需要多步执行、跨越较长时间的智能体任务。其风险在于，任一步骤的错误都会沿执行链条传递，而中断后的恢复若设计不当，可能导致重复操作或数据不一致。

Liu 等人在 ICLR 2024 发布的 AgentBench 覆盖 8 类环境，评测 29 个 LLM。GPT-4 的综合分为4.01，gpt-3.5-turbo 为2.32。论文指出，长期推理、决策与指令遵循能力不足是智能体的主要障碍<sup>[2]</sup>。

| 阶段 | 典型问题 | 验收方式 |
| --- | --- | --- |
| 演示 | 单一理想路径下表现良好 | 覆盖异常路径的测试集 |
| 试运行 | 多步任务的错误累积 | 端到端成功率与错误归因 |
| 长期运行 | 中断恢复与重复操作 | 恢复演练与幂等检查 |
| 规模化 | 成本与权限随规模扩大 | 单任务成本与越权拦截率 |

对企业而言，长任务的风险还在于责任归属。当多步任务中出现错误时，若无法还原执行轨迹，就难以判断错误发生在模型、工具还是人工环节。

### 从演示到生产的路径

建议在演示阶段即设计异常路径与恢复机制，而非留待生产阶段补充。每个阶段均应设定可测的验收标准，并在通过后才进入下一阶段。

矩阵起源的 Astra 定位为企业智能体运行时，提供受控工具调用、任务图与检查点等能力。这些能力为长任务的中断恢复提供了基础，具体效果应以企业任务的实测为准<sup>[3]</sup>。

### 决策的注意事项

企业在判断项目是否应扩大投入时，应同时考虑成本与业务价值。若单任务成本未能下降，或业务价值无法量化，扩大投入的风险会明显上升。

结论：长任务的稳定性与成本可控性，决定了 AI能否从演示走向长期运行，企业应以阶段性验收替代一次性的投入判断。

同样，若收益无法在短期内兑现，项目团队应事先约定继续投入的条件，避免因阶段性成果不足而陷入反复追加预算的状态。

### 参考文献

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Astra agent runtime product materials (internal guidance, AI-CN-003 and AI-CN-020).
