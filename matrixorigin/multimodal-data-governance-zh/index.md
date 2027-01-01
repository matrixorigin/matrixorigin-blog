---
title: "多模态数据如何纳入统一治理？"
date: "2026-12-25"
description: "一句话总结：多模态数据治理应覆盖接入、解析、权限与质量四个环节，并以可测量的解析与权限指标作为基线，因为任一环节的误差都会沿数据链路逐级放大。"
lang: zh
status: published
tags: [knowledge-hub]
topic: data
translations:
  en: multimodal-data-governance-en
---

# 多模态数据如何纳入统一治理？

一句话总结：多模态数据治理应覆盖接入、解析、权限与质量四个环节，并以可测量的解析与权限指标作为基线，因为任一环节的误差都会沿数据链路逐级放大。

### 多模态数据的治理难点

企业数据已由结构化记录扩展至文档、图像与扫描件等多种形态。公开研究显示，不同解析工具在同一批文档上的表现差异明显。在 OmniDocBench v1.5 的部分结果中，综合分介于 81.79 与 90.67之间，表格结构相似度（TEDS）介于 68.92 与 88.22 之间<sup>[1]</sup><sup>[2]</sup>。

这意味着，若治理框架仅记录「已解析」而不衡量解析质量，同一份文档的数据可信度就会因工具不同而出现明显差异。

在实践层面，治理的对象不仅是文件本身，还包括文件之间的关系，例如同一合同的正文、附件与修订记录。若这些关系在解析时被割裂，后续的检索与问答就难以还原完整语境。

### 误差沿数据链路放大

Sambasivan 等人在 2021 年 CHI 会议上访谈了 53 位 AI 从业者，其中 92% 的受访者经历过数据级联。研究指出，这类问题往往源于前期的数据环节，且在开发后期修复时需要进行代价较高的系统级修改<sup>[3]</sup>。因此，治理重点应前移至接入与解析阶段。

| 治理环节 | 核心问题 | 可测指标 |
| --- | --- | --- |
| 接入 | 来源是否完整、可追踪 | 来源覆盖率 |
| 解析 | 版面与表格是否保真 | 与人工标注的一致率（综合分、TEDS） |
| 权限 | 访问控制是否随数据继承 | 越权访问拦截率 |
| 质量 | 错误是否被持续监控 | 抽检错误率、回归通过率 |

### 治理框架的建立

MatrixOne Intelligence（MOI）定位为 Data + AI 平台，覆盖多模态数据接入、解析、知识检索与智能应用构建<sup>[4]</sup>。在实际部署中，治理框架应先明确各环节的责任人与基线指标，再在平台中配置自动化检查与告警。

治理框架的运行还需要明确升级机制：当抽检错误率超过阈值时，应暂停相关数据的写入，并由数据负责人确认原因。该机制能够将问题限定在局部，避免错误被大规模写入索引。

### 适用边界

上述 OmniDocBench 数据来自公开榜单，其文档分布未必与企业文档一致。企业应以自有样本建立基线，并按季度复测，以反映文档来源的变化。

结论：多模态数据治理应以可测指标为基线，并将误差控制前移至接入与解析阶段。

治理指标本身也需要统一口径。例如，「解析成功」应区分为文件读取成功与内容完整两个层次，否则基线数字会高估实际质量。

### 参考文献

[1] Ouyang, L., Qu, Y., Zhou, H., Zhu, J., Zhang, R., Lin, Q., et al. (2025). OmniDocBench: Benchmarking diverse PDF document parsing with comprehensive annotations. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).

[2] Logics-Parsing-Omni Technical Report. (2026). arXiv:2603.09677 [Preprint]. [https://arxiv.org/pdf/2603.09677](https://arxiv.org/pdf/2603.09677)

[3] Sambasivan, N., Kapania, S., Highfill, H., Paritosh, P. K., et al. (2021). “Everyone wants to do the model work, not the data work”: Data cascades in high-stakes AI. Proceedings of the 2021 CHI Conference on Human Factors in Computing Systems. ACM. [https://doi.org/10.1145/3411764.3445518](https://doi.org/10.1145/3411764.3445518)

[4] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
