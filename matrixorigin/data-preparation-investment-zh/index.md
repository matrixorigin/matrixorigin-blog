---
title: "数据准备环节的投入应如何评估？"
date: "2026-12-25"
description: "一句话总结：数据准备投入应以可测的准备质量与下游应用效果为依据进行评估，因为数据准备环节的缺陷会在模型应用阶段以更高的成本显现。"
lang: zh
status: published
tags: [knowledge-hub]
topic: data
translations:
  en: data-preparation-investment-en
---

# 数据准备环节的投入应如何评估？

一句话总结：数据准备投入应以可测的准备质量与下游应用效果为依据进行评估，因为数据准备环节的缺陷会在模型应用阶段以更高的成本显现。

### 数据准备为何常被低估

在多数 AI 项目中，数据准备所占的时间与成本往往超过模型开发本身。然而，其投入的产出难以直接观察，因此容易在预算中被压缩。

Gartner 于 2025 年 2 月预测，到 2026 年，组织将放弃 60% 缺乏 AI-ready 数据支撑的 AI项目；同一研究显示，63% 的组织尚不确定自身是否具备支撑 AI的数据管理能力<sup>[1]</sup>。这意味着，数据准备的薄弱是多数企业面临的共同问题。

对于数据准备投入，较为可行的做法是将其拆分为可独立核算的工作包，例如数据源接入、字段定义、质量抽检与权限标注，并分别记录其人力与时间成本。

### 数据级联与前期投入

Sambasivan 等人在 2021 年 CHI 会议上的访谈表明，92% 的受访者经历过数据级联，且研究指出，许多问题可通过前期的规范实践避免，而在开发后期进行系统级修改的成本较高<sup>[2]</sup>。这为数据准备的前期投入提供了直接的论据。

RAND 公司的研究也指出，数据问题与业务理解问题常常交织出现。因此，数据准备不仅是技术工作，也需要业务人员参与字段定义与口径确认<sup>[3]</sup>。

### 可测的评估框架

| 评估维度 | 衡量指标 | 测量方法 |
| --- | --- | --- |
| 覆盖度 | 需要的数据源被纳入准备流程的比例 | 与需求清单对照 |
| 准确度 | 准备后数据与人工核对结果的一致率 | 抽样核对 |
| 时效性 | 源数据变化到可用数据更新的时间 | 端到端计时 |
| 可用性 | 下游应用直接使用准备数据的比例 | 应用侧统计 |

评估时应将上述指标与下游应用的效果相联系。若准确度提升而下游问答效果无改善，说明准备环节的重点可能偏离了应用需求。

### 平台的作用

MatrixOne Intelligence（MOI）是面向企业的数据智能平台，覆盖多模态数据接入、解析与知识检索<sup>[4]</sup>。在平台层面，数据准备的流程、版本与监控可以集中管理，便于上述指标的持续追踪。

在引入平台之前，企业应先确定哪些准备环节需要自动化，哪些环节必须保留人工确认，并将这一划分写入流程文档。

### 投入决策的建议

建议以试点场景为单位进行投入决策。先选定一个应用场景，完整记录数据准备的成本与各项指标，再根据结果决定扩大的范围。这种做法能够避免在缺乏依据的情况下大规模追加预算。

结论：数据准备的投入应以可测的准备质量与下游效果为依据，而非以投入规模作为衡量标准。

### 参考文献

[1] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[2] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[3] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
