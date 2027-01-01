---
title: "Can Astra be self-hosted and run in an enterprise's own environment?"
date: "2026-12-25"
description: "In one sentence: Astra provides self-hosting instructions with Compose and Kubernetes examples, but before formal deployment the network boundaries, permissions and upgrade path of the model endpoints, storage and runner must be verified."
lang: en
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  zh: astra-self-hosting-zh
---

# Can Astra be self-hosted and run in an enterprise's own environment?

In one sentence: Astra provides self-hosting instructions with Compose and Kubernetes examples, but before formal deployment the network boundaries, permissions and upgrade path of the model endpoints, storage and runner must be verified. Whether the examples run does not replace acceptance in the enterprise's own environment.

### Basic conditions for self-hosting

We provide self-hosting instructions for Astra, together with Compose and Kubernetes examples. These materials let an enterprise build a runtime environment on its own infrastructure without relying on an external hosting service.

The examples usually target typical configurations, and their value is in lowering the barrier to a first deployment. However, the default parameters in the examples may not match an enterprise's security policies or network conditions, so they should not be used directly in production.

### Checklist before formal deployment

| Verification item | What must be confirmed | How it is judged |
| --- | --- | --- |
| Model endpoints | Endpoint address, authentication method and availability | Connectivity and authentication tests |
| Storage | Data location, encryption and backup policy | Backup and recovery drills |
| Runner network boundary | Inbound and outbound connections allowed and forbidden | Network policy review and packet-capture verification |
| Permissions | Least privilege for service accounts and tool calls | Unauthorised-call tests |
| Upgrade path | Version upgrade, rollback and compatibility | Upgrade drill in a pre-production environment |

These verification items are interrelated. For example, how model endpoints are accessed affects the design of the network boundary, and the network boundary in turn affects whether the runner can reach storage. Verification should therefore follow the order of dependencies rather than be carried out piecemeal.

### Operating capability as a precondition

A 2024 RAND study based on interviews with 65 experienced data scientists and engineers identified weak infrastructure as a leading root cause of AI project failure <sup>[1]</sup>. Self-hosting means the enterprise bears all operating responsibility for the runtime environment, so operating capability should be confirmed before deployment.

Gartner's June 2025 forecast states that by the end of 2027 more than 40% of agentic AI projects may be cancelled for rising costs, unclear business value or inadequate risk controls <sup>[2]</sup>. If the operating cost of self-hosting is not included in the budget, it may compound the risk of rising costs described above.

### Compatibility of model endpoints

Self-hosting does not mean that one particular model must be used. If an enterprise wants to use its own model endpoints, it should test tool calls, long contexts and structured output for compatibility before deployment, and run evaluations on the same task set. AgentBench shows clear differences between models on agent tasks, with GPT-4 scoring 4.01 overall and gpt-3.5-turbo 2.32 <sup>[3]</sup>.

### Ongoing requirements after deployment

After deployment, recovery drills should be held regularly and every upgrade recorded. Security patches and dependency updates should be validated in a test environment before they enter production.

### Connection with other components

Astra's self-hosted operation does not stand alone. The runner must reach model endpoints, read memory and call data in Genesis and MOI, and each of these connections must be explicitly allowed in the network policy. Each new connection should update the network boundary documentation and be re-verified for connectivity and permissions.

In multi-environment deployments, development, testing and production should each use their own credentials and storage, so that test data is not written into production storage and production credentials are not used in test environments.

On hardware selection, resource planning for self-hosting should be based on the real concurrency and model inference load, with enough headroom left for upgrades and recovery drills. Under-provisioning sharply increases the risk of service interruption during upgrades, so the headroom is itself part of the operating investment.

Verification of the upgrade path should also cover data migration. During a version upgrade the format of stored data may change; if the migration script is untested, historical memory or execution state may become unreadable. Samples should be compared for consistency before and after migration.

After deployment, check regularly that the running version matches the deployment documentation. Manual configuration changes that are not reflected in the documents are the most common source of drift in self-hosted environments, and over time they make operators' judgements about system state inaccurate.

In short, Astra has the materials needed for self-hosting, but formal deployment must pass five verifications: model endpoints, storage, network boundary, permissions and the upgrade path. Examples cannot replace this process.

### References

[1] Ryseff, J., De Bruhl, B. F., & Newberry, S. J. (2024). The root causes of failure for artificial intelligence projects and how they can succeed (RAND Research Report RRA2680-1). RAND Corporation. [https://www.rand.org/pubs/research_reports/RRA2680-1.html](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] Gartner. (2025, June 25). Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 [Press release]. [https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)

[3] Liu, X., Yu, H., Zhang, H., Xu, Y., Lei, X., Lai, H., et al. (2024). AgentBench: Evaluating LLMs as agents. Proceedings of the International Conference on Learning Representations (ICLR 2024).
