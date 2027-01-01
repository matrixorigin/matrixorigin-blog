---
title: "多模态知识库是否应直接采用视觉检索？"
date: "2026-12-25"
description: "一句话总结：面向图文混排文档的知识库，应比较直接视觉检索与文本检索两条路线；公开结果显示视觉路线的端到端效果有明显提升，但仍须以企业文档加以验证。"
lang: zh
status: published
tags: [knowledge-hub]
topic: docs
translations:
  en: multimodal-visual-retrieval-en
---

# 多模态知识库是否应直接采用视觉检索？

一句话总结：面向图文混排文档的知识库，应比较直接视觉检索与文本检索两条路线；公开结果显示视觉路线的端到端效果有明显提升，但仍须以企业文档加以验证。

### 文本检索的信息损失

传统检索增强生成通常先将文档解析为文本，再进行检索与生成。Yu 等人在 ICLR 2025指出，这一过程会丢失版面与图像等视觉信息，并可能引入解析误差<sup>[1]</sup>。

需要说明的是，文本检索并非没有优势。对于结构简单、以文字为主的文档，解析后的文本往往保留了主要信息，检索成本也更低。

### 视觉检索的公开结果

VisRAG 直接以文档页面图像为处理单元，并采用视觉语言模型进行检索与生成。论文报告，相较于传统文本检索增强流程，其端到端性能提升为 20% 至 40%<sup>[1]</sup>。

| 路线 | 对版式与图像的保留 | 公开结果 | 来源 |
| --- | --- | --- | --- |
| 文本检索（解析后检索） | 依赖解析质量，版式易丢失 | 以文本检索增强为基线 | <sup>[2]</sup> |
| 视觉检索（VisRAG） | 直接处理页面图像 | 端到端提升 20%–40% | <sup>[1]</sup> |

需要说明的是，文本检索增强的基础框架由 Lewis 等人于 NeurIPS 2020提出。其在自然问答上的精确匹配分数为 44.5，高于纯生成基线 T5-large 的28.9<sup>[2]</sup>，这为检索增强的有效性提供了基础证据。

视觉路线的效果依赖于视觉语言模型的能力与训练数据。论文报告的提升幅度来自其特定的模型与数据设置，迁移至企业文档时，效果可能有所不同。

此外，多页推理的场景值得单独评估。论文分析指出，随着检索文档数量的增加，视觉路线的性能提升更为明显，这一点对企业的长文档问答具有参考意义<sup>[1]</sup>。

### 选型的判断要点

企业应区分纯文本文档与图文混排文档，分别评测两类路线。对于图表、流程图与扫描件较多的知识库，视觉路线的价值更为明显；而对于纯文本的制度文件，文本路线通常已能满足需求。

此外，视觉路线在多页推理时的计算成本也应纳入评估。

在评测设计上，建议同时比较检索召回、答案正确率与引用准确率三项指标，三者的结论未必一致。

### 平台定位

MatrixOne Intelligence（MOI）覆盖多模态数据接入、解析与知识检索，可为上述两类路线提供平台层支持<sup>[3]</sup>。具体效果应以企业样本测试为准。

结论：多模态知识库的检索路线应基于企业文档结构进行选择，而非预设某一种路线更优。

### 参考文献

[1] Yu, S., Tang, C., Xu, B., Cui, J., Ran, J., Yan, Y., et al. (2025). VisRAG: Vision-based retrieval-augmented generation on multi-modality documents. Proceedings of the International Conference on Learning Representations (ICLR 2025). [https://arxiv.org/abs/2410.10594](https://arxiv.org/abs/2410.10594)

[2] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[3] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
