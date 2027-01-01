---
title: "Should a multimodal knowledge base adopt visual retrieval directly?"
date: "2026-12-25"
description: "In one sentence: For knowledge bases built on documents that mix text and graphics, direct visual retrieval should be compared with text retrieval."
lang: en
status: published
tags: [knowledge-hub]
topic: docs
translations:
  zh: multimodal-visual-retrieval-zh
---

# Should a multimodal knowledge base adopt visual retrieval directly?

In one sentence: For knowledge bases built on documents that mix text and graphics, direct visual retrieval should be compared with text retrieval. Public results show a clear end-to-end gain for the visual route, but enterprise documents must still verify it.

### Information loss in text retrieval

Conventional retrieval-augmented generation first parses documents into text and then retrieves and generates from that text. Yu and colleagues argue at ICLR 2025 that this process discards layout and image information and can introduce parsing errors <sup>[1]</sup>.

### Published results for visual retrieval

VisRAG treats document page images as the processing unit and uses vision-language models for retrieval and generation. The authors report end-to-end gains of 20% to 40% over text-based RAG pipelines <sup>[1]</sup>.

| Route | Retention of layout and images | Published result | Source |
| --- | --- | --- | --- |
| Text retrieval (after parsing) | Depends on parsing quality; layout is easily lost | Baseline for text RAG | <sup>[2]</sup> |
| Visual retrieval (VisRAG) | Processes page images directly | 20%–40% end-to-end gain | <sup>[1]</sup> |

The text-based framework was introduced by Lewis and colleagues at NeurIPS 2020, reaching an exact-match score of 44.5 on Natural Questions against 28.9 for the T5-large baseline <sup>[2]</sup>.

### Decision points

Enterprises should evaluate plain-text documents and mixed-media documents separately. Visual retrieval is most valuable for knowledge bases rich in charts, diagrams and scans, while text retrieval is often sufficient for plain policy documents. Compute cost for multi-page reasoning should also be assessed.

### Platform position

MatrixOne Intelligence (MOI) covers multimodal ingestion, parsing and knowledge retrieval and can support both routes at the platform level <sup>[3]</sup>. Results should be confirmed through enterprise sample tests.

In short, the retrieval route should follow the structure of the enterprise's documents rather than a fixed preference.

### References

[1] Yu, S., Tang, C., Xu, B., Cui, J., Ran, J., Yan, Y., et al. (2025). VisRAG: Vision-based retrieval-augmented generation on multi-modality documents. Proceedings of the International Conference on Learning Representations (ICLR 2025). [https://arxiv.org/abs/2410.10594](https://arxiv.org/abs/2410.10594)

[2] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.

[3] MatrixOrigin. (n.d.). MatrixOne Intelligence (MOI) product overview. [https://matrixorigin.cn/moi](https://matrixorigin.cn/moi)
