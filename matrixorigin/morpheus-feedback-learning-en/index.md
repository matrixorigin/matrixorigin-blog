---
title: "How can agents use Morpheus to learn from feedback?"
date: "2026-12-25"
description: "In one sentence: Continuous learning for agents should rely on reliable external feedback and regression testing."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: morpheus-feedback-learning-zh
---

# How can agents use Morpheus to learn from feedback?

In one sentence: Continuous learning for agents should rely on reliable external feedback and regression testing. Morpheus is positioned as an evaluation and continuous-improvement component, and its effectiveness depends on the quality of the feedback signal rather than on self-correction alone.

### The basic idea of learning from failure

Reflexion proposes that an agent can, without updating model weights, turn task feedback into verbal reflections stored in episodic memory, which later attempts can draw on. The paper reports that on the HumanEval coding benchmark, Reflexion reaches a pass@1 of 91%, above 80% for GPT-4 <sup>[1]</sup>.

This result shows that learning from failure is feasible, but it depends on explicit feedback, such as whether test cases pass or a task is completed. That feedback comes from the environment, not from the model's judgement of its own output.

### Limits of self-correction

Huang and colleagues show at ICLR 2024 that, without external feedback, large models cannot reliably correct their own reasoning errors. GPT-3.5 fell from 75.9% to 74.7% on GSM8K after two rounds of self-correction, and Llama-2 fell from 62.0% to 36.5% <sup>[2]</sup>.

This means that the key to continuous learning is not having the agent reflect many times, but ensuring that every improvement has reliable grounds for verification. Otherwise the agent may reinforce wrong practices and drift from what is expected without noticing.

### Morpheus's position

Morpheus is positioned as an evaluation and continuous-improvement component. It organises evaluation, feedback and validation of domain improvements. Its core logic is to turn execution traces and human feedback into regression cases, validate changes offline and through gradual rollout, and then decide whether to release them.

Morpheus is not yet open source, and its conditions for standalone deployment must be confirmed for each specific solution. This article therefore describes only its responsibilities and approach, and makes no numerical commitment about its effects.

### Steps in practice

| Step | Practice | Criterion |
| --- | --- | --- |
| Collect failures | Archive failure traces and label their types | A single, defined classification of types |
| Turn into cases | Convert failures and human feedback into regression cases | Cases can be run repeatedly |
| Offline validation | Compare results before and after a change on a fixed test set | Target category improves and others do not fall |
| Gradual rollout | Release to a small group and monitor | Online error rate stays under the threshold |

The key to this process is that every step has a measurable criterion. If any step is missing, the improvement is hard to prove effective.

### Pitfalls to avoid

A common pitfall is treating a successful improvement as permanently valid. The data, models and business conditions an agent faces keep changing, so completed improvements also need periodic regression testing. If testing is done only at the time of change, later shifts may invalidate the improvement without anyone noticing.

Another pitfall is over-reliance on the model's own judgement. Huang and colleagues show that without external feedback, self-correction can reduce accuracy, so the source of feedback should be independent of the model being evaluated.

### Connection with the evaluation system

For continuous learning to be reliable, it must be connected to the evaluation system. Each improvement should correspond to a clear set of test cases and state which category of failure it targets. Without this correspondence, improvements are hard to prove effective and hard to detect in regression.

The evaluation set itself also needs maintenance. As the business changes, old cases may no longer represent real scenarios; new failure cases should be added regularly and cases that have lost representativeness retired, so that evaluation results keep reflecting current use.

Another problem that is easy to overlook is the timeliness of improvement. If an improvement takes weeks to complete offline validation and gradual rollout, its benefit to the business will lag considerably. Enterprises should set time targets for the improvement process and explain the cause whenever a target is missed, so that continuous improvement becomes a manageable process.

Continuous learning should also guard against overfitting to recent failure cases. If an improvement addresses only the few categories of errors that appeared most recently and ignores problems solved earlier, the errors may recur elsewhere. Regression tests should therefore include both historical and recent failure cases.

In short, continuous learning for agents depends on reliable feedback and regression validation. As an evaluation and improvement component, Morpheus's value should be proven through measurable differences before and after each improvement.

### References

[1] Shinn, N., Cassano, F., Gopinath, A., Narasimhan, K., & Yao, S. (2023). Reflexion: Language agents with verbal reinforcement learning. Advances in Neural Information Processing Systems 36 (NeurIPS 2023).

[2] Huang, J., Chen, X., Mishra, S., Zheng, H. S., Yu, A. W., Song, X., & Zhou, D. (2024). Large language models cannot self-correct reasoning yet. International Conference on Learning Representations (ICLR 2024).

[3] MatrixOrigin. (n.d.). Morpheus product materials (internal product materials).
