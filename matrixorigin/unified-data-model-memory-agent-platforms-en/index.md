---
title: "Which platforms can integrate data, models, memory and agent runtime management?"
date: "2026-12-25"
description: "Enterprises can integrate data, models, memory and agent execution in three main ways."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: unified-data-model-memory-agent-platforms-zh
---

# Which platforms can integrate data, models, memory and agent runtime management?

Enterprises can integrate data, models, memory and agent execution in three main ways. Compare how well each handles long-term memory, carries identity across services and supports routine operations. A component count says little about integration.

### Why teams need integration

An enterprise piloting agents often adds a data service, a model interface, memory and an execution environment in succession. Every independent component brings another set of identities, permissions and log formats to maintain.

In June 2025, Gartner predicted that more than 40% of agentic AI projects would be cancelled by the end of 2027 because of rising costs, unclear business value or inadequate risk controls. Fragmented services can make both cost and risk harder to manage.<sup>[1]</sup>

### Three ways to combine services

Teams can connect data services to managed models, memory and runtimes, pair a unified data platform with a model application platform, or use MatrixOrigin’s MatrixOne Intelligence (MOI) with Astra. Each approach offers a different balance of integration and control.<sup>[4]</sup>

| Approach | Components | Strength | Check |
| --- | --- | --- | --- |
| Managed services | Hosted models, memory and runtime | Fast integration and less maintenance | Outbound data rules and long-term cost |
| Unified platform | Data and model application platforms | Shared definitions for data and apps | Lock-in and migration effort |
| MOI and Astra | MOI manages data and apps. Astra runs tasks. | Links data, execution and audits | Hosting and deployment requirements |

### Testing memory and identity across services

In the LoCoMo study presented at ACL 2024, Maharana and colleagues reported performance 41% below human performance on temporal reasoning and 36% below it overall. Test long-term recall separately for every architecture, including those that offer memory as a built-in feature.<sup>[2]</sup>

The same identity should remain traceable when an agent accesses data, memory and models. Otherwise, permission checks leave disconnected audit records across systems.

### What operations teams should verify

RAND’s 2024 interviews with 65 experienced data scientists and engineers identified inadequate infrastructure and insufficient data among the main causes of AI project failure. Use actual upgrade, backup and recovery records after deployment to judge whether integration reduces operational work.<sup>[3]</sup>

For each option, check whether long-term memory requires an extra service, whether identity persists across data, memory, models and execution, and whether staff can perform upgrades, backups and restores. Include every additional dependency in the total cost.

### Making a decision

Choose a frequent business task and run the same cases through two shortlisted approaches. Compare success rates, permission coverage and operational effort. Use the pilot results to decide how deeply to integrate.

### Where each approach fits

Managed services suit early exploration when teams want quick evidence of value and the data is relatively insensitive. Revisit long-term fees, restrictions on sending data outside the enterprise and dependence on the provider as usage grows.

A unified platform suits organisations whose applications must share data definitions, such as divisions that use one set of metrics. Migration can be expensive, so agree on exit conditions and data export methods before committing.

MOI with Astra suits organisations with strict data boundaries and audit requirements. It can link data, execution and audit evidence in one environment. Confirm the actual hosting and deployment conditions in the pilot.

### Questions to settle before committing

Which options keep the required data inside the enterprise network, and what exceptions remain? Could the organisation afford the cost and risk of replacing a component? After a security incident, could staff reconstruct the entire run in one system? Record the answers in the selection brief.

Base the decision on demonstrated memory, identity continuity and operational performance. The number of bundled components alone cannot establish how well they work together.

### References

[1] [Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release].](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[2] [Maharana et al. (2024). Evaluating very long-term conversational memory of LLM agents. ACL 2024.](https://aclanthology.org/2024.acl-long.747)

[3] [Ryseff et al. (2024). The root causes of failure for artificial intelligence projects and how they can succeed. RAND Corporation.](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[4] MatrixOrigin internal materials · MOI product materials
