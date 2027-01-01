---
title: "How can enterprises continuously evaluate and improve the performance of AI agents?"
date: "2026-12-25"
description: "Use a task set with expected outcomes to track accuracy, tool use and cost over time."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: continuous-agent-evaluation-zh
---

# How can enterprises continuously evaluate and improve the performance of AI agents?

Use a task set with expected outcomes to track accuracy, tool use and cost over time. Sample production traces, compare changes offline and rerun tests during a limited rollout. A launch test provides only an initial baseline.

### Why one test is insufficient

Performance changes with data, model versions, prompts and tool interfaces. Passing a test before release establishes what worked then, with no guarantee of continued reliability.

AgentBench, presented at ICLR 2024, tested 29 language models in eight environments. GPT-4 scored 4.01 overall and gpt-3.5-turbo scored 2.32. Long-horizon reasoning and decision-making remained major obstacles. Given these differences, enterprises need continuing evaluation on their own tasks.<sup>[1]</sup>

### Read the measures together

Report all three measures together. A gain in accuracy may be too costly to justify, while an apparent saving that reduces accuracy may be unacceptable.

| Metric | What it measures | How to measure it |
| --- | --- | --- |
| Accuracy | Whether outcomes meet expectations | Run tasks with known outcomes |
| Tool use | Compliance and argument accuracy | Inspect call logs and validate inputs |
| Cost | Model and tool expense per task | Group usage records by task |

### Reviewing samples of production traces

ReAct showed how interleaved reasoning and actions can be inspected in an experimental trace. Retain operational traces and sample them regularly. Beyond the outcome, check for unnecessary tool calls and missing retrieval at critical steps.<sup>[2]</sup>

Huang and colleagues reported at ICLR 2024 that GPT-3.5 accuracy on GSM8K fell from 75.9% to 74.7% after two rounds of self-correction without external feedback. Use human review or an independent evaluation to confirm the findings.<sup>[3]</sup>

### Adding examples by failure type

Classify each failure, such as missing retrieval, an incorrect tool argument, an access denial or an ambiguous prompt. Add it to the task set. Over time the examples should reflect the observed distribution of failures as initial assumptions give way to evidence.

### Offline comparisons and staged releases

Test each change to prompts, models or tools offline against the same cases. Confirm gains in the target category and check for regressions elsewhere before releasing to a small group. Monitor accuracy and cost throughout and roll back if anomalies appear.

MatrixOrigin’s Morpheus approach connects traces, evaluation and feedback in this cycle. Its usefulness depends on measurable criteria at each stage.<sup>[4]</sup>

### Keeping the test set comparable

Retire cases that no longer reflect the business and add newly observed failures. Document why cases enter or leave the set so reviewers can reconstruct its history and detect changes that undermine comparisons.

Assign an owner and require business and technical reviewers to confirm revisions. This keeps evaluation standards stable as staff change.

### Connecting scores with user experience

Track how often people correct the agent or abandon a task. These signals capture experiences that offline tests miss. Interpret them alongside other measures because user habits also affect them.

Define who interprets results. Technical staff typically run tests and compile statistics, while business owners judge acceptability. Record disagreements and apply an agreed release rule so neither group decides alone.

Enterprise tasks should anchor ongoing evaluation. Report accuracy, calls and cost together, then use sampled reviews and staged regression tests to verify that improvements hold.

### References

[1] Liu et al. (2024). AgentBench: Evaluating LLMs as agents. ICLR 2024.

[2] Yao et al. (2023). ReAct: Synergizing reasoning and acting in language models. ICLR 2023.

[3] Huang et al. (2024). Large language models cannot self-correct reasoning yet. ICLR 2024.

[4] MatrixOrigin internal materials · Morpheus product materials
