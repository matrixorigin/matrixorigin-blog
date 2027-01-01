---
title: "MOI 如何保证智能体的回答可追溯、可审计？"
date: "2026-12-25"
description: "一句话总结：MOI 通过 RBAC 与工作区隔离控制访问，并由 Astra 提供执行轨迹与上下文解释，但可追溯与可审计的实际效果应通过项目实测验证，而非由功能列表直接推断。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: moi-agent-auditability-en
---

# MOI 如何保证智能体的回答可追溯、可审计？

一句话总结：MOI 通过 RBAC 与工作区隔离控制访问，并由 Astra 提供执行轨迹与上下文解释，但可追溯与可审计的实际效果应通过项目实测验证，而非由功能列表直接推断。

### 权限与隔离是可审计的前提

我们的 MOI 提供 RBAC（基于角色的访问控制）与工作区隔离等能力。权限控制决定了哪些人、哪些智能体可以读取哪些数据，这是可审计的前提：没有明确的访问边界，就无法判断一次回答是否越权使用了数据。

Gartner 于 2025 年 6 月的预测指出，到 2027 年底，超过 40% 的智能体 AI 项目可能因成本攀升、业务价值不清或风险控制不足而被取消<sup>[1]</sup>。因此，权限与隔离应在项目设计之初即确定，而非在上线后补充。

### 执行轨迹与上下文解释

Astra 提供执行轨迹及上下文解释。轨迹记录了智能体的每一步操作，上下文解释则说明回答依据了哪些信息。二者结合，才能将一个结论回溯到具体的数据、配置、模型调用与工具结果。

ReAct 的研究表明，智能体的推理与行动交替输出，可以被观察与检查，这一思路是轨迹审计的理论基础<sup>[2]</sup>。但轨迹是否完整，仍取决于每个环节是否都被记录。

### 可追溯需要的最小证据

| 证据类型 | 用途 | 验证方式 |
| --- | --- | --- |
| 数据来源与版本 | 确认回答依据的文档版本 | 与源文件版本比对 |
| 模型调用记录 | 确认由哪个模型生成结论 | 调用日志抽查 |
| 工具调用结果 | 确认外部操作的输入与输出 | 工具返回值核对 |
| 权限记录 | 确认访问是否在授权范围内 | 越权访问测试 |

### 实测的重点

建议项目实测时，抽取若干回答，要求从结论逐层回溯到数据来源、模型调用与工具结果。无法完成回溯的环节，应记为审计缺口，并分析原因。

此外，应验证审计导出的完整性与敏感数据的脱敏效果。审计记录若包含未脱敏的个人信息，本身就可能成为新的风险来源。

### 与数据溯源的关系

Decibel 的研究指出，数据协作中常见的多副本做法会造成存储浪费，并缺乏记录数据来源关系的机制；该研究提出的版本控制思路可用于补充数据溯源<sup>[3]</sup>。在 MOI的实践中，数据溯源与智能体审计应共同设计，使数据来源与执行轨迹能够互相关联。

Lewis 等人于 NeurIPS 2020 的研究也指出，检索增强通过加入外部证据，使答案可以依据可检查的来源生成<sup>[4]</sup>。这为溯源设计提供了基本思路。

### 结论性判断

功能与设计层面，MOI 具备权限隔离、执行轨迹与上下文解释等基础能力。但能否满足企业的审计要求，取决于回溯实测的结果。

### 审计报告应包含的内容

一份可用于审计的报告，至少应包括：被抽查回答的编号、回溯路径、涉及的数据来源与版本、模型调用的时间与参数、工具调用的输入与输出，以及权限校验的结果。报告应能被第三方独立复核，而不依赖开发人员的口头说明。

若回溯过程中发现记录缺失，应区分缺失是由于未配置记录，还是由于记录被覆盖或删除。两类问题的整改方式不同，前者需补充配置，后者则需要修改日志保留策略。

从组织角度看，可审计性还取决于审计责任的分配。谁负责导出审计记录，谁负责解释回溯结果，谁负责在发现问题后启动整改，这些职责应在制度中明确。若只有技术能力而缺少责任分工，审计结果往往无法转化为改进行动。

在汇报审计结果时，应区分「可以回溯」与「已经验证」两种状态。前者指记录存在且理论上可以追溯，后者指经过人工抽查确认回溯结果与实际数据一致。只有后者才能作为合规判断的依据。

结论：MOI 的可追溯与可审计能力应通过从结论到数据、模型与工具的逐层回溯实测加以确认，并检验导出与脱敏效果。

### 参考文献

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., & Cao, Y. (2023). ReAct: Synergizing reasoning and acting in language models. Proceedings of the International Conference on Learning Representations (ICLR 2023).

[3] Maddox, M., Goehring, D., Elmore, A. J., Madden, S., Parameswaran, A., & Deshpande, A. (2016). Decibel: The relational dataset branching system. Proceedings of the VLDB Endowment, 9(9), 624–635. [https://doi.org/10.14778/2947618.2947619](https://doi.org/10.14778/2947618.2947619)

[4] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.
