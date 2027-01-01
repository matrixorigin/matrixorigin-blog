---
title: "企业从单点 AI 应用走向规模化智能体，需要什么样的基础设施？"
date: "2026-12-25"
description: "一句话总结：企业从单点 AI 应用走向规模化智能体，需要可治理的数据与语义层、多模型服务、持久运行时、记忆与工具权限、监控评测以及高可用基础设施六类能力，并应以真实任务的并发与恢复目标进行容量规划。"
lang: zh
status: published
tags: [knowledge-hub]
topic: company
translations:
  en: scaling-agent-infrastructure-en
---

# 企业从单点 AI 应用走向规模化智能体，需要什么样的基础设施？

一句话总结：企业从单点 AI 应用走向规模化智能体，需要可治理的数据与语义层、多模型服务、持久运行时、记忆与工具权限、监控评测以及高可用基础设施六类能力，并应以真实任务的并发与恢复目标进行容量规划。

### 从单点应用到规模化的转变

单点应用通常服务于一个明确的任务，数据、模型与界面由同一团队维护，问题范围有限。规模化智能体则意味着多个智能体并行运行，共享数据、模型与工具，任一组件的问题都可能扩散到多个业务环节。

Gartner 于 2025 年 6 月的预测指出，到 2027 年底，超过 40% 的智能体 AI 项目可能因成本攀升、业务价值不清或风险控制不足而被取消<sup>[1]</sup>。这三类原因都与项目的运行条件有关，而不仅取决于模型能力。

### 需要的六类基础设施

| 能力 | 作用 | 缺失的典型后果 |
| --- | --- | --- |
| 可治理的数据与语义层 | 统一业务口径，控制数据访问 | 智能体对同一指标给出不同答案 |
| 多模型服务 | 按任务选择模型，分散供应风险 | 单一模型故障导致全线停摆 |
| 持久运行时 | 保存执行状态，支持中断恢复 | 长任务中断后需从头执行 |
| 记忆与工具权限 | 管理跨会话信息与工具调用范围 | 越权调用或旧信息被持续引用 |
| 监控与评测 | 记录轨迹，持续回归验证 | 错误在上线后长期无人发现 |
| 高可用基础设施 | 保障服务连续性与容灾 | 单点故障造成业务中断 |

这六类能力之间存在依赖关系。持久运行时需要依靠统一的数据与权限，监控评测又依赖运行时输出的轨迹。若其中某一类缺失，其余能力的效果都会打折扣。

### 为什么数据层仍是瓶颈

RAND 公司 2024 年的研究基于 65位资深数据科学家与工程师的访谈，认为数据不足与基础设施薄弱是 AI 项目失败的主要根因之一<sup>[2]</sup>。这意味着，即使运行时与模型服务已经就绪，数据口径不统一仍会让规模化的智能体给出不一致的结论。

Sambasivan 等人在 2021 年 CHI 会议上的访谈显示，92% 的受访者经历过数据级联，即前期数据问题在下游持续放大<sup>[3]</sup>。规模化后，这种放大效应会随智能体数量增长而加剧，因此数据层应先于智能体数量的扩张建设。

### 容量规划的方法

容量规划应以真实任务的并发量与恢复目标为出发点，而非以演示负载为依据。建议分别统计峰值并发、平均任务时长与可接受的恢复时间，并据此估算运行时与模型服务的资源需求。

恢复目标应分为两类：任务级恢复时间与数据级恢复点。前者决定中断后多久可以继续执行，后者决定最多可以丢失多少已完成的步骤。两类目标应分别验收。

### 分阶段建设建议

建议按数据、模型、运行时、记忆与权限、监控评测、高可用的顺序分阶段建设。每一阶段都应有可测的验收标准，并在通过后再开放给更多智能体使用。跳过前序阶段直接扩张，往往会使问题在规模化后集中暴露。

### 组织能力的配套

基础设施之外，规模化还需要组织层面的配套。智能体的数量增长后，需要明确谁有权为新的智能体分配数据与工具，谁负责审批其权限变更，以及谁在事件发生时负责停止相关智能体。若这些职责未被明确，基础设施越完备，权限扩散的风险反而越大。

建议为每一类智能体指定所有者，并在权限清单中记录其数据范围、工具范围与审批人。清单应随智能体的增减定期更新，并纳入审计检查。

在容量规划中，还应考虑智能体之间的相互依赖。若一个智能体的输出是另一个智能体的输入，那么上游的延迟或故障会沿链条放大。这类依赖关系应在规划阶段画出，并为关键节点设置独立的资源与降级方案。

结论：规模化智能体需要六类基础设施协同运行，其中数据与语义层是最常被低估的基础，容量规划应以真实并发与恢复目标为依据。

### 参考文献

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)
