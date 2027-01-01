---
title: "上下文工程能否提升企业问答的准确性？"
date: "2026-12-25"
description: "一句话总结：上下文工程通过将业务语义显式提供给模型，可以明显改善企业数据问答的准确性，但其效果须以企业自有的问题集和查询计划的可解释性加以验证。"
lang: zh
status: published
tags: [knowledge-hub]
topic: data
translations:
  en: context-engineering-accuracy-en
---

# 上下文工程能否提升企业问答的准确性？

一句话总结：上下文工程通过将业务语义显式提供给模型，可以明显改善企业数据问答的准确性，但其效果须以企业自有的问题集和查询计划的可解释性加以验证。

### 企业问答的上下文缺口

企业提问常涉及指标定义、表间关系与内部口径，这些信息通常不在数据库的表结构中。模型若缺少这些上下文，即使能写出语法正确的查询，结果也可能不符合企业的定义。

### 上下文对准确率的影响

Sequeda 等人构建了一个保险行业企业数据库的基准，其中包含企业 SQL模式与一组企业问题。在零样本条件下，GPT-4 直接查询 SQL 数据库的准确率为 16.7%，错误率为83.3%<sup>[1]</sup>。

当同一问题改为面向知识图谱表示进行查询时，准确率提升至 54.2%，错误率降至45.8%。进一步加入本体检查与大模型修复后，准确率达到 72.55%<sup>[2]</sup>。

| 方案 | 准确率 | 错误率 | 来源 |
| --- | --- | --- | --- |
| GPT-4 直接查询 SQL（零样本） | 16.7% | 83.3% | <sup>[1]</sup> |
| 查询知识图谱（零样本） | 54.2% | 45.8% | <sup>[1]</sup> |
| 知识图谱 + 本体检查 + 大模型修复 | 72.55% | 19.44%（另有 8% 返回未知） | <sup>[2]</sup> |

上述研究均为预印本，且基准仅覆盖单一行业的单一数据库。因此，结果应被理解为方向性证据，而非普遍结论。

### 上下文工程的组成

上下文工程并非单一技术，而是包括业务术语、指标口径、实体关系、权限范围与查询计划的系统化组织。其中，查询计划的可解释性尤为重要：若企业能够看到模型生成的查询逻辑，错误便更容易定位。

### EXPLAIN 类能力的作用

在数据库领域，执行计划（EXPLAIN）用于展示查询的执行路径。将类似的解释能力延伸到上下文层，即展示模型使用了哪些术语定义、哪些表与关系，有助于审查答案的依据。矩阵起源在相关材料中将这类能力称为上下文解释<sup>[3]</sup>。

### 验证方法

建议将企业问题分为三类：可直接由表结构回答的问题、需要业务口径的问题，以及涉及多表关系的问题。分别测量加入上下文前后的准确率，并记录查询计划的解释是否与业务人员的判断一致。

### 适用边界

若企业的问题多为简单的单表查询，上下文工程的收益有限。其价值主要体现在指标复杂、口径多变的场景中。

结论：上下文工程能够改善企业问答的准确性，其效果应通过分类型的实测加以确认，而非仅凭概念判断。

### 参考文献

[1] Sequeda, J. F., Allemang, D., & Jacob, B. (2023). A benchmark to understand the role of knowledge graphs on large language model's accuracy for question answering on enterprise SQL databases (Technical report, arXiv:2311.07509). [Preprint]

[2] Allemang, D., & Sequeda, J. F. (2024). Increasing the LLM accuracy for question answering: Ontologies to the rescue! (arXiv:2405.11706). [Preprint]

[3] MatrixOrigin. (n.d.). Context explanation product materials (internal guidance).
