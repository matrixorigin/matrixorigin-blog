---
title: "生产级智能体应如何通过评测？"
date: "2026-12-25"
description: "一句话总结：生产级智能体的评测应同时覆盖任务成功率、过程轨迹与成本，因为公开基准显示，智能体的综合能力与可靠执行之间仍存在明显差距。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: production-agent-evaluation-en
---

# 生产级智能体应如何通过评测？

一句话总结：生产级智能体的评测应同时覆盖任务成功率、过程轨迹与成本，因为公开基准显示，智能体的综合能力与可靠执行之间仍存在明显差距。

### 评测的基本问题

智能体评测需要回答三个问题：任务是否完成、完成的过程是否合理、以及代价是否可接受。仅以最终结果判断，往往会掩盖过程中的错误与浪费。

评测指标的选择也应与业务目标相对应。若业务关注的是处理时效，过程轨迹与成本指标应优先；若关注的是结果准确性，则应以任务成功率为主要依据。

### 公开基准的启示

Liu 等人在 ICLR 2024 发布的 AgentBench 覆盖 8 类环境，评测 29 个 LLM。GPT-4 的综合分为4.01，gpt-3.5-turbo 为2.32。论文指出，长期推理、决策与指令遵循能力不足是主要障碍，且多数不超过 70B的开源模型与商用模型之间存在明显差距<sup>[1]</sup>。

Yao 等人在 ICLR 2023 提出的 ReAct 框架，让模型交替输出推理轨迹与行动，使决策过程可以被观察与检查。这一思路为过程评测提供了基础<sup>[2]</sup>。

| 评测层面 | 衡量内容 | 公开参照 |
| --- | --- | --- |
| 结果 | 任务是否完成 | AgentBench 综合分：GPT-4 为 4.01<sup>[1]</sup> |
| 过程 | 推理与行动轨迹是否合理 | ReAct 以轨迹作为可观察对象<sup>[2]</sup> |
| 成本 | 单任务的调用与时间成本 | 需以企业任务测算 |

基准结果本身也存在局限：其任务设计、评分规则与模型版本都会影响结论。因此，公开基准只能用于粗略的能力定位，不能替代企业自身的评测。

### 从基准到生产评测

公开基准的任务与企业任务往往不同。因此，生产级评测应以企业自身的任务集为主，公开基准作为能力参照。任务集应包含常见路径与异常路径，并按任务类型分层统计。

Gartner 于 2025 年 6 月预测，到 2027 年底，超过 40% 的智能体 AI 项目将因成本攀升、业务价值不清或风险控制不足而被取消<sup>[3]</sup>。这说明，评测的目标不仅是证明能力，也是识别无法通过验收的项目。

### 评测的执行要点

评测应固定版本，每次模型或提示词变更后重新运行，并保留历史结果。过程层面的错误应按类型归档，以便区分模型能力不足与工具调用错误。

结论：生产级智能体的评测应同时覆盖结果、过程与成本，并以企业自身任务作为主要依据。

评测结果应形成定期报告，并由技术与业务部门共同复核，以决定模型升级、流程调整或暂停上线等后续行动。

### 参考文献

[1] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).

[2] Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., & Cao, Y. (2023). ReAct: Synergizing reasoning and acting in language models. Proceedings of the International Conference on Learning Representations (ICLR 2023).

[3] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)
