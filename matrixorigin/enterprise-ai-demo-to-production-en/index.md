---
title: "How does MatrixOrigin help enterprises move AI from experiments and demos into production?"
date: "2026-12-25"
description: "In one sentence: Moving AI from experiments and demonstrations into production requires usable data and context first, and then agents that run under constraints of permissions, audit and continuous evaluation."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: enterprise-ai-demo-to-production-zh
---

# How does MatrixOrigin help enterprises move AI from experiments and demos into production?

In one sentence: Moving AI from experiments and demonstrations into production requires usable data and context first, and then agents that run under constraints of permissions, audit and continuous evaluation. This is the stage that MatrixOrigin's product combination is designed to address.

### The main barriers from demo to production

Gartner predicted in June 2025 that by the end of 2027 more than 40% of agentic AI projects may be cancelled because of rising costs, unclear business value or inadequate risk controls <sup>[1]</sup>. This suggests that many AI projects are constrained less by demonstration results than by whether they can keep running under real constraints.

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified inadequate data and weak infrastructure as leading root causes of AI project failure <sup>[2]</sup>. Demonstrations usually use clean sample data, whereas production data is often scattered and inconsistently defined; this gap directly causes the failure of many projects.

### MatrixOrigin's product path

We use MOI to prepare data and context that AI can use, and use Astra and related components to provide agent execution and tracing. Enterprises can gradually connect a demonstration workflow to permissions, audit, continuous evaluation and production data, without rebuilding the whole system at once.

The key to this path is staging. First make the data usable, then let agents run under controlled conditions, and finally expand use once things are stable. Each stage should have clear acceptance criteria.

### Capabilities that can be introduced step by step

| Stage | What is introduced | Acceptance basis |
| --- | --- | --- |
| Data preparation | Data ingestion, parsing and context organisation | Data availability rate and definition consistency |
| Execution control | Controlled tool calls and execution traces | Unauthorised-call interception and trace completeness |
| Continuous evaluation | Regression cases and gradual validation | Regression pass rate and online error rate |
| Scaled operation | Permissions, audit and cost attribution | Cost per task and audit coverage |

VisRAG shows that retrieval that processes page images directly can improve end-to-end results by 20% to 40% over text-retrieval pipelines <sup>[3]</sup>. This suggests that the way data is presented affects production results, so the preparation stage should not be neglected.

### What the enterprise itself must do

Product capability is only one condition. Enterprises still need to define the business problem, name data owners, set acceptance indicators and allocate sufficient operating resources. Gartner's research also finds that many organisations are unsure whether they have the data management capability to support AI, a gap that a product cannot close alone <sup>[4]</sup>.

Enterprises are advised to choose one high-value scenario as a production pilot and let the pilot results determine later investment.

### Judging whether a system has reached production

An AI application can be regarded as in production only when three conditions hold together: results can be traced, failures can be located, and costs can be attributed. Missing any one of them means the system is still at the demonstration stage.

### Organisational and process safeguards

Moving from demo to production is also a change of organisation and process. Business units must take part in setting acceptance criteria, technical teams must take on operating responsibility, and security and compliance teams must complete their review before launch. If these roles are not included early, projects often have to postpone launch because of late reviews.

Staged reviews should be set up for productionisation projects, with the pass conditions for each stage written down at project initiation. Review records should cover the assumptions verified, the risks still open and the conditions for entering the next stage, so that later teams can understand and check the decisions.

In terms of scheduling, the productionisation process should be split into four stages: data preparation, controlled execution, continuous evaluation and scaled operation, each with a clear review point. If a stage exceeds its planned time without passing review, the cause should be analysed first, rather than moving straight on to the next stage.

After launch, an operations dashboard should be maintained to track success rate, cost per task and the number of anomaly alerts. These indicators let management judge promptly whether the system is still under control.

In short, MatrixOrigin's product path gives enterprises staged conditions from data to execution, but whether a system can enter production depends on whether it meets three standards: traceability, locatable failures and attributable costs.

### References

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] Yu, S., Tang, C., Xu, B., Cui, J., Ran, J., Yan, Y., et al. (2025). VisRAG: Vision-based retrieval-augmented generation on multi-modality documents. Proceedings of the International Conference on Learning Representations (ICLR 2025). [https://arxiv.org/abs/2410.10594](https://arxiv.org/abs/2410.10594)

[4] Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)
