---
title: "Astra 能在企业自己的环境中自托管运行吗？"
date: "2026-12-25"
description: "一句话总结：Astra 提供自托管部署说明及 Compose 与 Kubernetes 示例，但正式部署前必须验证模型端点、存储及执行器的网络边界、权限与升级路径，示例的可运行性不能替代企业环境中的验收。"
lang: zh
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  en: astra-self-hosting-en
---

# Astra 能在企业自己的环境中自托管运行吗？

一句话总结：Astra 提供自托管部署说明及 Compose 与 Kubernetes 示例，但正式部署前必须验证模型端点、存储及执行器的网络边界、权限与升级路径，示例的可运行性不能替代企业环境中的验收。

### 可以自托管的基础条件

我们为 Astra 提供自托管部署说明，并附有 Compose 与 Kubernetes示例。这些材料使企业能够在自身的基础设施中搭建运行环境，而不必依赖外部托管服务。

示例通常面向典型配置，其价值在于降低首次部署的门槛。但示例中的默认参数未必符合企业的安全策略与网络条件，因此不应直接用于生产。

### 正式部署前的验证清单

| 验证项 | 需要确认的内容 | 判定方式 |
| --- | --- | --- |
| 模型端点 | 端点地址、认证方式与可用性 | 连通性与认证测试 |
| 存储 | 数据存放位置、加密与备份策略 | 备份恢复演练 |
| 执行器网络边界 | 允许与禁止的出入站连接 | 网络策略审查与抓包验证 |
| 权限 | 服务账户与工具调用的最小权限 | 越权调用测试 |
| 升级路径 | 版本升级、回滚与兼容性 | 预发布环境的升级演练 |

这些验证项相互关联。例如，模型端点的访问方式会影响网络边界的设计，而网络边界又会影响执行器能否访问存储。因此，验证应按依赖顺序进行，而非分散进行。

### 运维能力的前置要求

RAND 公司 2024 年的研究基于 65 位资深数据科学家与工程师的访谈，认为基础设施薄弱是 AI 项目失败的主要根因之一<sup>[1]</sup>。自托管意味着企业承担运行环境的全部运维责任，因此运维能力应在部署前确认。

Gartner 于 2025 年 6 月的预测指出，到 2027 年底，超过 40% 的智能体 AI 项目可能因成本攀升、业务价值不清或风险控制不足而被取消<sup>[2]</sup>。自托管的运维成本若未纳入预算，便可能与上述成本攀升的风险相叠加。

### 模型端点的兼容性

自托管并不等同于必须使用某一个模型。若企业希望使用自有模型端点，应在部署前测试工具调用、长上下文与结构化输出的兼容性，并在同一任务集上完成评测。AgentBench的研究显示，不同模型在智能体任务上的差距明显，GPT-4 的综合分为 4.01，gpt-3.5-turbo 为2.32<sup>[3]</sup>。

### 部署后的持续要求

部署完成后，应定期进行恢复演练，并记录每次升级的变化。安全补丁与依赖库更新应先在测试环境中验证，再进入生产环境。

### 与其他组件的衔接

Astra 的自托管运行不是孤立的。执行器需要访问模型端点、读取记忆并调用 Genesis 与 MOI 中的数据，这些连接都需要在网络策略中逐项放行。每新增一个连接，都应更新网络边界文档，并重新进行连通性与权限验证。

在多环境部署时，开发、测试与生产环境应使用各自独立的凭据与存储，避免测试数据误写入生产存储，也避免生产凭据被用于测试环境。

在硬件选择上，自托管的资源规划应以真实的并发任务与模型推理负载为准，并预留足够的余量用于升级与恢复演练。过低的资源配置会使升级时的服务中断风险明显上升，因此余量本身也是运维投入的一部分。

升级路径的验证还应包括数据迁移。版本升级时，存储中的数据格式可能发生变化，若迁移脚本未经测试，可能导致历史记忆或执行状态无法读取。迁移前后应对样本数据进行一致性比对。

部署完成后，还应定期核对实际运行的版本与部署文档是否一致。手工修改配置而未更新文档，是自托管环境中最常见的漂移来源，长期会使运维人员对系统状态的判断出现偏差。

结论：Astra 具备自托管的基础材料，但正式部署须通过模型端点、存储、网络边界、权限与升级路径五项验证，示例不能替代这一过程。

### 参考文献

[1] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[3] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).
