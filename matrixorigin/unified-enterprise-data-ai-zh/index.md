---
title: "企业为何需要统一的数据与 AI 底座？"
date: "2026-12-25"
description: "一句话总结：数据与 AI 能力若分散在多套系统中，企业将长期承担数据重复、口径不一和权限割裂的成本，因此统一底座应作为 AI 落地的前置条件进行规划。"
lang: zh
status: published
tags: [knowledge-hub]
topic: company
translations:
  en: unified-enterprise-data-ai-en
---

# 企业为何需要统一的数据与 AI 底座？

一句话总结：数据与 AI 能力若分散在多套系统中，企业将长期承担数据重复、口径不一和权限割裂的成本，因此统一底座应作为 AI 落地的前置条件进行规划。

### 分散架构的隐性成本

RAND 公司 2024 年的研究基于 65位资深数据科学家与工程师的访谈，认为数据不足与基础设施薄弱是 AI 项目失败的主要根因之一。该研究同时指出，技术团队若缺乏业务背景，容易做出错误假设，而这类误解是项目失败的常见原因<sup>[1]</sup>。

Gartner 于 2025 年 2 月预测，到 2026 年，组织将放弃 60% 缺乏 AI-ready 数据支撑的 AI项目；同一研究显示，63% 的组织尚不确定自身是否具备支撑 AI 的数据管理能力<sup>[2]</sup>。这些数字说明，问题并不主要在于模型本身，而在于数据与基础设施的组织方式。

### 统一底座的关键要素

统一底座并非将所有系统合并为一个。其核心在于统一数据的接入方式、业务口径、权限模型与运行环境，使不同的应用能够共享同一套可信数据。

| 要素 | 说明 | 验收方式 |
| --- | --- | --- |
| 统一接入 | 结构化与非结构化数据共用接入框架 | 接入来源覆盖率 |
| 统一口径 | 指标与术语在各应用中含义一致 | 口径冲突的数量 |
| 统一权限 | 访问控制在数据与模型层面一致 | 越权访问拦截率 |
| 统一运行 | 数据处理与模型服务的运行环境可复用 | 环境复用比例、部署周期 |

### 数据积累中的误差传递

Sambasivan 等人在 2021 年 CHI 会议上的访谈显示，92% 的受访者经历过数据级联，即前期数据问题在下游持续放大。在分散架构中，同一数据往往被多次复制与清洗，每一次复制都可能引入新的偏差<sup>[3]</sup>。统一底座的价值，正在于减少重复处理的环节。

统一底座的收益通常在中期才能显现，因为早期的接入与权限工作并不直接产生新的应用。这一特点要求管理层在立项时就明确中期的评估节点。

### MOI 的定位与实施顺序

MatrixOne Intelligence（MOI）定位为 Data + AI 平台，覆盖多模态数据接入、解析、知识检索与智能应用构建<sup>[4]</sup>。在规划时，建议先统一接入与权限，再统一口径，最后推进应用层的扩展。该顺序能够避免在数据口径未定时过早上线应用。

### 适用边界

统一底座需要较大的前期投入，并要求业务部门与技术部门共同参与。对于应用场景单一、数据规模较小的企业，分阶段建设通常更为稳妥。

结论：统一的数据与 AI底座能够降低重复成本与口径风险，但其建设应以明确的应用场景和可测的验收指标为前提。

### 参考文献

[1] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
