---
title: "Can enterprise data stay inside the boundary when using MOI, and does MOI support private deployment?"
date: "2026-12-25"
description: "MOI supports operation within an enterprise data boundary, permission management and tenant isolation."
lang: en
status: published
tags: [knowledge-hub]
topic: deploy
translations:
  zh: moi-data-residency-zh
---

# Can enterprise data stay inside the boundary when using MOI, and does MOI support private deployment?

MOI supports operation within an enterprise data boundary, permission management and tenant isolation. Confirm offline requirements for the specific release and environment, then inspect data flows and outbound logs before implementation.<sup>[3]</sup>

### Working within the enterprise boundary

MatrixOrigin’s MOI can keep processing and storage in the organisation’s own environment, with permissions and separation between tenants.

A deployment that retains data internally may still include components that require connectivity. Confirm the requirements for fully disconnected operation against the product release and project environment.

### Checking data flows before deployment

Inspect flows and outbound logs for model endpoints, optical character recognition (OCR), object storage, telemetry and external tools. Determine what leaves the network, which endpoints receive it and how often.

| Component | Question | Evidence |
| --- | --- | --- |
| Model endpoint | Are calls internal? Are external requests sent? | Outbound network logs |
| OCR | Are documents processed locally? | Flow diagrams and traffic checks |
| Object storage | Where is data stored and how is it encrypted? | Storage configuration |
| Telemetry and logs | Is operational data reported externally? | Outbound logs and settings |
| Tool endpoints | What external calls and permissions are allowed? | Tool inventory |

### Why outbound logs matter

RAND identified weak infrastructure as a major cause of AI project failure in 2024. When data must remain internal, a documented infrastructure boundary is essential to demonstrating compliance.<sup>[1]</sup>

Gartner reported in February 2025 that 63% of organisations lacked data management practices supporting AI or were unsure they had them. Knowing what leaves the network is part of managing that data.<sup>[2]</sup>

### Responsibilities in a private deployment

Enterprises running their own environment assume responsibility for upgrades, patches and incident recovery. Limited staffing can turn maintenance into a long-term burden and delayed patches into security risks.

Agree on an upgrade procedure, backup method and recovery time objective before deployment. Rehearse a full upgrade in staging.

### Acceptance criteria

If data must stay on the internal network, verify data flows and outbound logs first. Evaluate functionality and performance once the deployment meets the boundary requirement.

### Preparing compliance records

Prepare data flow diagrams, a component inventory and an outbound traffic policy. Keep them aligned with the deployed system after every change so an audit reflects actual conditions.

Preserve the date, scope, findings and remediation results of each review. This documents the checks completed before deployment.

### Dividing responsibilities with the supplier

Specify in the contract which components the supplier supports and which the enterprise operates. Include incident response deadlines and notification duties for data breaches. This makes ownership clear when something fails.

Review outbound logs after deployment and regularly thereafter. Updates, plug-ins and configuration changes can introduce new external connections.

Higher-security environments may also use one-way network channels with the permitted scope approved by the security team. These controls complement application permissions.

Provide a separate process for offline software and model updates. Verify packages externally and import them through a controlled channel. Record when they entered, who handled them and how verification turned out.

MOI can run within an enterprise data boundary. Confirm private deployment conditions for the chosen version and environment, and verify data residency using actual flows and logs.

### References

[1] [Ryseff et al. (2024). The root causes of failure for artificial intelligence projects and how they can succeed. RAND Corporation.](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[2] [Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release].](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[3] MatrixOrigin internal materials · MOI product materials
