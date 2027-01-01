---
title: "企业级智能体平台应如何纳入治理评估？"
date: "2026-12-25"
description: "一句话总结：企业级智能体平台的选择应将治理能力作为独立的评估维度，因为公开研究与预测均表明，缺乏治理的智能体项目面临较高的取消风险。"
lang: zh
status: published
tags: [knowledge-hub]
topic: agents
translations:
  en: enterprise-agent-governance-en
---

# 企业级智能体平台应如何纳入治理评估？

一句话总结：企业级智能体平台的选择应将治理能力作为独立的评估维度，因为公开研究与预测均表明，缺乏治理的智能体项目面临较高的取消风险。

### 治理为何应成为独立维度

智能体平台的评估常集中于功能与性能，而对治理能力的考察不足。然而，智能体能够调用工具、访问数据并执行操作，其失控的后果往往比单纯的问答错误更为严重。

Gartner 于 2025 年 6 月预测，到 2027 年底，超过 40% 的智能体 AI 项目将因成本攀升、业务价值不清或风险控制不足而被取消<sup>[1]</sup>。其中，风险控制不足被列为主要原因之一，这说明治理能力直接关系到项目的存续。

### 市场的甄别难度

同一报告估计，数以千计的智能体 AI 供应商中，真正具备实质能力的仅约 130家<sup>[1]</sup>。这意味着，在选择平台时，企业需要区分名义上的智能体功能与可验证的治理能力。

对于采购方而言，一个可行的做法是要求供应商在试运行期间提供完整的审计日志与失败案例说明，以此替代对宣传材料的判断。

### 治理能力的评估维度

| 维度 | 评估问题 | 验证方式 |
| --- | --- | --- |
| 身份与权限 | 每个智能体是否有独立身份与最小权限 | 越权调用测试 |
| 操作审计 | 工具调用与数据访问是否完整记录 | 审计日志抽检 |
| 人工审批 | 关键动作是否支持人工确认 | 审批流程的端到端测试 |
| 失败控制 | 超时、重试与回滚是否可配置 | 故障注入测试 |

Liu 等人在 ICLR 2024 发布的 AgentBench显示，智能体在长期推理与决策上仍存在明显不足，多数不超过 70B的开源模型与商用模型之间也存在较大差距<sup>[2]</sup>。这进一步说明，治理应与能力评估同步进行。

### 平台的实践参照

矩阵起源的 Astra 定位为企业智能体运行时，其设计强调受控工具调用、审批与可追溯的运行轨迹。建议企业在评估时，将上述能力与自身的治理要求逐项对照，并以试运行结果为准<sup>[3]</sup>。

需要注意的是，平台提供的治理功能是否符合企业的合规要求，仍须由企业自身的法务与安全部门确认，而不宜完全依赖平台的默认配置。

### 评估流程

建议先由治理部门确定必须满足的最低要求，再由技术团队对候选平台进行测试，最后由业务部门确认是否满足实际场景。治理要求应在评估前明确，而非在选定平台后再补充。

结论：治理能力应作为智能体平台的独立评估维度，并以可测试的方式纳入选型流程。

评估结论还应记录平台在试运行中暴露的问题及其处理情况。这些记录比宣传材料更能反映平台在企业环境中的真实表现，也为后续的续约或更换提供依据。

### 参考文献

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Astra agent runtime product materials (internal guidance, AI-CN-003 and AI-CN-061).
