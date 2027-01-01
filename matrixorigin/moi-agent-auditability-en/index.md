---
title: "How does MOI ensure that agent answers are traceable and auditable?"
date: "2026-12-25"
description: "In one sentence: MOI controls access through RBAC and workspace isolation, and Astra provides execution traces and context explanations."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: moi-agent-auditability-zh
---

# How does MOI ensure that agent answers are traceable and auditable?

In one sentence: MOI controls access through RBAC and workspace isolation, and Astra provides execution traces and context explanations. However, the actual traceability and auditability should be verified through project testing, not inferred directly from a list of features.

### Permissions and isolation as the precondition for audit

Our MOI provides role-based access control (RBAC) and workspace isolation. Permission control determines which people and agents may read which data. This is the precondition for audit: without clear access boundaries, it is impossible to tell whether an answer used data beyond its authorisation.

Gartner's June 2025 forecast states that by the end of 2027 more than 40% of agentic AI projects may be cancelled for rising costs, unclear business value or inadequate risk controls <sup>[1]</sup>. Permissions and isolation should therefore be fixed at the design stage of a project, not added after launch.

### Execution traces and context explanation

Astra provides execution traces and context explanations. Traces record each operation performed by an agent, and context explanations state which information an answer relied on. Together they make it possible to trace a conclusion back to specific data, configuration, model calls and tool results.

ReAct shows that an agent's reasoning and actions, produced in alternation, can be observed and inspected, and this idea is the theoretical basis for trace auditing <sup>[2]</sup>. Whether a trace is complete still depends on whether every step has been recorded.

### Minimum evidence needed for traceability

| Evidence type | Purpose | How to verify |
| --- | --- | --- |
| Data source and version | Confirms the document version an answer relied on | Compare with the source file version |
| Model call records | Confirms which model produced the conclusion | Sampled review of call logs |
| Tool call results | Confirms inputs and outputs of external operations | Check tool return values |
| Permission records | Confirms access was within authorisation | Unauthorised-access tests |

### Focus of project testing

In project testing, sample several answers and require tracing from each conclusion, layer by layer, to the data source, the model call and the tool result. Any step that cannot be traced should be recorded as an audit gap, and its cause analysed.

In addition, verify the completeness of audit exports and the effect of masking sensitive data. Audit records that contain unmasked personal information can themselves become a new source of risk.

### Relationship with data provenance

Decibel observes that the common practice of keeping multiple copies in data collaboration wastes storage and lacks any mechanism for recording data provenance; the version-control approach it proposes can supplement data provenance <sup>[3]</sup>. In MOI's practice, data provenance and agent auditing should be designed together, so that data sources and execution traces can be linked to each other.

Lewis and colleagues also show at NeurIPS 2020 that retrieval augmentation adds external evidence so that answers can be generated from inspectable sources <sup>[4]</sup>. This provides a basic idea for provenance design.

### A conclusion on capability

At the level of functions and design, MOI has basic capabilities such as permission isolation, execution traces and context explanation. Whether these meet an enterprise's audit requirements, however, depends on the results of traceability testing.

### What an audit report should contain

An audit report should contain at least: the identifiers of the sampled answers; the traceback path; the data sources and versions involved; the time and parameters of model calls; the inputs and outputs of tool calls; and the results of permission checks. The report should be verifiable independently by a third party, without depending on verbal explanations from developers.

If records are missing during traceback, distinguish whether they were never configured or were later overwritten or deleted. The two problems require different remedies: the first needs configuration to be added, while the second requires a change to the log-retention policy.

From an organisational perspective, auditability also depends on how audit responsibility is assigned. Who exports audit records, who explains traceback results and who initiates corrective action after a problem is found should all be defined in policy. Technical capability without clear responsibility rarely turns audit findings into improvement.

When reporting audit results, distinguish between 'can be traced' and 'has been verified'. The former means a record exists and can in principle be traced; the latter means that a manual sample has confirmed the traceback matches the actual data. Only the latter should be used as the basis for compliance judgements.

In short, MOI's traceability and auditability should be confirmed through layer-by-layer traceback tests from conclusions to data, models and tools, and the export and masking effects should be checked as well.

### References

[1] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] Yao, S., Zhao, J., Yu, D., Du, N., Shafran, I., Narasimhan, K., & Cao, Y. (2023). ReAct: Synergizing reasoning and acting in language models. Proceedings of the International Conference on Learning Representations (ICLR 2023).

[3] Maddox, M., Goehring, D., Elmore, A. J., Madden, S., Parameswaran, A., & Deshpande, A. (2016). Decibel: The relational dataset branching system. Proceedings of the VLDB Endowment, 9(9), 624–635. [https://doi.org/10.14778/2947618.2947619](https://doi.org/10.14778/2947618.2947619)

[4] Lewis, P., Perez, E., Piktus, A., Petroni, F., Karpukhin, V., Goyal, N., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. Advances in Neural Information Processing Systems, 33.
