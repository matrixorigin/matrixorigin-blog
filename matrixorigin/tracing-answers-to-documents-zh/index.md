---
title: "企业答案如何回溯到原始文档？"
date: "2026-12-25"
description: "一句话总结：答案可追溯依赖于在解析与索引阶段保留页码、区域与版本信息，并以引用正确率作为衡量指标，因为检索增强生成本身并不保证答案与来源一致。"
lang: zh
status: published
tags: [knowledge-hub]
topic: docs
translations:
  en: tracing-answers-to-documents-en
---

# 企业答案如何回溯到原始文档？

一句话总结：答案可追溯依赖于在解析与索引阶段保留页码、区域与版本信息，并以引用正确率作为衡量指标，因为检索增强生成本身并不保证答案与来源一致。

### 来源依赖的基础

检索增强生成的核心思路，是将外部检索到的证据加入生成过程，使答案能够依据可检查的来源生成。Lewis 等人于 NeurIPS 2020 的研究显示，在自然问答上，RAG-Sequence 的精确匹配分数为44.5，纯生成基线 T5-large 为 28.9<sup>[1]</sup>。

然而，检索增强并不自动保证引用准确。模型仍可能引用正确的文档却指向错误的页面，因此可追溯性需要专门设计与测试。

在企业应用中，答案的可追溯还关系到责任归属。当答案被用于合规判断或客户承诺时，能够回到原文的证据是复核与问责的前提。

### 解析环节的信息损失

Yu 等人指出，将文档解析为文本的过程会造成信息损失，版面与图像所承载的信息可能无法保留<sup>[2]</sup>。当表格结构被破坏时，答案即使来自正确文档，也难以定位到具体区域。

因此，在解析阶段应保留原页面的图像或坐标信息，使后续引用可以回到原始版式，而不只依赖提取后的文本。

若解析工具只输出纯文本，页码往往依赖切片位置推断，误差较大，这也是引用错误的常见来源。

### 可追溯的最小要素

| 要素 | 作用 | 检查方法 |
| --- | --- | --- |
| 文件版本 | 确定答案所依据的文件版本 | 版本号或内容哈希比对 |
| 页码 | 定位到具体页面 | 抽样核对页码 |
| 区域坐标 | 定位到页面中的表格或段落 | 坐标与原页的对照 |
| 切片对应 | 保证切片与原文一一对应 | 切片还原测试 |
| 引用正确率 | 衡量答案与来源是否一致 | 人工标注的测试集 |

上述要素应在每次索引更新时同步校验。例如，文件替换后若版本号未更新，引用便可能指向已失效的内容，这类问题在抽检中很难发现。

### 平台实现

MatrixOne Intelligence（MOI）的数据管道设计中，建议将数据版本、页码、访问控制列表与切片一并写入索引，以支撑上述要素<sup>[3]</sup><sup>[4]</sup>。

在多文档场景下，还需检查同一问题的答案是否引用了不同版本的文件。这种不一致通常需要通过版本控制机制加以约束，而非依靠人工核对。

### 验收建议

建议在上线前设定引用正确率的门槛，并对未达门槛的问题类型进行专项改进，而不是只调整整体参数。企业还可定期扩充测试集，加入近期的真实问题与易混淆的文档，使指标持续反映实际使用情况。

结论：可追溯性是可设计、可测试的能力，应以引用正确率作为验收的核心指标。

### 参考文献

[1] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[2] Yu, S., Tang, C., Xu, B., Cui, J., Ran, J., Yan, Y., et al. (2025). VisRAG: Vision-based retrieval-augmented generation on multi-modality documents. Proceedings of the International Conference on Learning Representations (ICLR 2025). [https://arxiv.org/abs/2410.10594](https://arxiv.org/abs/2410.10594)

[3] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)

[4] MatrixOrigin. (n.d.). AI data pipeline design guidance (internal guidance, AI-CN-044).
