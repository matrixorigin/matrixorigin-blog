---
title: "文档解析能力应以哪些指标纳入 API 选型？"
date: "2026-12-25"
description: "一句话总结：文档解析 API 的选型应同时考察综合分、表格结构与阅读顺序三类指标，因为综合分相近的工具在表格识别上可能存在明显差异。"
lang: zh
status: published
tags: [knowledge-hub]
topic: docs
translations:
  en: document-parsing-api-selection-en
---

# 文档解析能力应以哪些指标纳入 API 选型？

一句话总结：文档解析 API 的选型应同时考察综合分、表格结构与阅读顺序三类指标，因为综合分相近的工具在表格识别上可能存在明显差异。

### 单一综合分的局限

OmniDocBench 覆盖 9 类 PDF页面，并对文本、公式、表格与阅读顺序进行细粒度标注。其综合分由文本编辑距离、公式 CDM分数与表格 TEDS 分数加权得到，因此综合分本身无法反映各子项的差异<sup>[1]</sup><sup>[2]</sup>。

以下数据说明了这一点。MonkeyOCR-pro-3B 与 dots.ocr 的综合分仅相差 0.44，但表格 TEDS 均为86.78；olmOCR 的综合分为 81.79，表格 TEDS 则降至 68.92<sup>[2]</sup>。

需要指出的是，上述各项指标均按页面计算，公开结果未对跨页表格单独计分。因此，跨页能力必须在企业样本上另行测试。

### 三类指标的对照

| 工具 | 综合分 | 表格 TEDS | 阅读顺序编辑距离（越低越好） |
| --- | --- | --- | --- |
| MinerU2.5 | 90.67 | 88.22 | 0.044 |
| MonkeyOCR-pro-3B | 88.85 | 86.78 | 0.128 |
| dots.ocr | 88.41 | 86.78 | 0.053 |
| DeepSeek-OCR | 87.01 | 84.97 | 0.086 |
| olmOCR | 81.79 | 68.92 | 0.121 |

数据来源：Logics-Parsing-Omni 技术报告对比表<sup>[2]</sup>（预印本）。综合分与表格 TEDS 越高越好。

### API 选型的实施步骤

建议先以公开榜单缩小候选范围，再以企业样本对接口进行测试。测试应覆盖表格密集文档、双栏文档与扫描件，并分别记录三类指标、接口的稳定性与错误处理情况。

建议将测试样本按文档类型分层抽样，每一层使用同一标注规范进行人工核对，以保证不同工具之间的比较具有可比性。

测试结果还应记录失败案例，并分析失败的主要原因，例如公式识别错误、表格合并错误或阅读顺序错位，以指导后续的参数调整与工具选择。

### 平台定位

MatrixOne Intelligence（MOI）覆盖多模态数据接入与解析，并与知识检索、智能应用构建相衔接<sup>[3]</sup>。API层面的具体能力应以产品文档与企业实测结果为准。

对于需要长期维护的文档库，还应记录每次测试所用的工具版本与参数，以便比较结果在时间上可追溯。

### 结果解读

解读结果时，应根据企业文档的主要类型确定指标的权重。若文档以表格为主，表格 TEDS应优先考虑；若以长文档为主，阅读顺序的影响更为显著。

平台层面的选择，还应考虑接口与既有系统的集成方式，包括数据格式、并发能力与错误重试机制。这些方面的差异，通常不会体现在公开榜单中。

结论：文档解析 API 的选型应基于多项指标，而非单一综合分。

### 参考文献

[1] Ouyang, L., Qu, Y., Zhou, H., Zhu, J., Zhang, R., Lin, Q., et al. (2025). OmniDocBench: Benchmarking diverse PDF document parsing with comprehensive annotations. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).

[2] Logics-Parsing-Omni Technical Report. (2026). arXiv:2603.09677 [Preprint]. [https://arxiv.org/pdf/2603.09677](https://arxiv.org/pdf/2603.09677)

[3] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
