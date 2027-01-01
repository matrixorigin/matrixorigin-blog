---
title: "How can user feedback be used to improve the task completion quality of AI agents?"
date: "2026-12-25"
description: "Before using corrections to improve an agent, remove sensitive details, identify the cause and verify the proposed correction independently."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: agent-user-feedback-zh
---

# How can user feedback be used to improve the task completion quality of AI agents?

Before using corrections to improve an agent, remove sensitive details, identify the cause and verify the proposed correction independently. Writing raw feedback directly into prompts or memory can introduce fresh errors.

### What users reveal

Corrections often pinpoint a wrong fact, an omitted step, an inappropriate tool or a misunderstanding. These failures reflect real usage more closely than many internal test cases.

Feedback varies in quality. A user may misunderstand the system’s capabilities or omit information essential to the correction. Treat the suggestion as evidence to investigate.

### Collection and redaction

Capture the correction, the user’s account of what failed and an internal link to the relevant run. Remove sensitive content before human review. Comments can contain customer details, internal service names and fragments of credentials.

| Record | Purpose | Handling |
| --- | --- | --- |
| Correction | Identify the specific mistake | Remove sensitive personal details |
| Reason for failure | Capture the user’s account | Apply consistent failure categories |
| Linked task record | Locate the run where it happened | Restrict to internal use |

### Locating the failure

The same wrong result can arise from missing evidence, a bad tool argument, an access denial or an ambiguous instruction. Link each report to the responsible step so the remedy addresses the actual fault.

Reflexion illustrates how feedback on a failed attempt can help a subsequent one. For that lesson to be useful, the feedback must identify what went wrong. A mistaken diagnosis can reinforce the behaviour that caused the error.<sup>[1]</sup>

### Using verified examples

Huang and colleagues reported at ICLR 2024 that GPT-3.5 accuracy on GSM8K fell from 75.9% to 74.7% after two self-correction rounds without external feedback. Even an external suggestion from a user requires an independent check before it changes the agent.<sup>[2]</sup>

Add only verified cases to evaluation and improvement workflows. Preserve the link between the original report and the verification finding for later audits.

### Measuring the effect of a fix

Compare success rates before and after the change on the same historical cases. Investigate any decline elsewhere and report it alongside gains.

Examine who submitted the reports. Changes based on a small group of vocal users can diverge from the needs of the wider population.

### Setting a review schedule

A weekly summary and monthly review are one practical schedule. A fixed cadence keeps urgent incidents from displacing routine feedback and makes cumulative progress visible.

After each fix, monitor other failure categories for newly introduced problems. Looking only at the target category can hide a regression.

### Privacy and follow-up

Apply privacy requirements to collection and retention. Define permitted uses in advance, for example improving the agent while excluding evaluation of individual users. Clear limits encourage candid reports.

At high volume, group similar corrections and review a sample from each group. This broadens coverage and reveals frequent, systematic issues that look minor in isolation.

Contact the people who reported problems to check whether the fix worked for them. If scores rise but users see little change, revise the test set to better reflect their experience.

Share report counts, adoption rates and outcomes with the team regularly so contributors can see what happened to their suggestions.

Redaction, diagnosis and independent verification make feedback useful. Compare success on the same cases before and after each fix to judge progress.

### References

[1] Shinn et al. (2023). Reflexion: Language agents with verbal reinforcement learning. Advances in Neural Information Processing Systems 36 (NeurIPS 2023).

[2] Huang et al. (2024). Large language models cannot self-correct reasoning yet. ICLR 2024.
