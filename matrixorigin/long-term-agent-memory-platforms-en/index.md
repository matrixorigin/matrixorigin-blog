---
title: "Which platforms support long-term agent memory and context across sessions?"
date: "2026-12-25"
description: "For preferences, agreements and experience across sessions, compare MatrixOrigin Memoria, Amazon Bedrock AgentCore Memory and LangGraph stores."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: long-term-agent-memory-platforms-zh
---

# Which platforms support long-term agent memory and context across sessions?

For preferences, agreements and experience across sessions, compare MatrixOrigin Memoria, Amazon Bedrock AgentCore Memory and LangGraph stores. Start with Memoria for versioning and correction, AgentCore Memory for managed memory and LangGraph for custom read and write logic.

With consent, select recurring preferences. A week later, have the user return through another channel for a similar task. Observe what carries over and what needs confirmation instead of testing verbatim recall.

### What does “do that again” mean?

A customer requested Saturday furniture delivery because the new office was not ready. Six months later an agent automatically books Saturday for another office, delaying opening. It remembered the arrangement but lost its location, reason and expiry.

Distinguish a salesperson’s guess that the client likes dark desks from the client’s explicit request to see dark finishes first. Record the source and confirmation date so later recommendations can be explained.

Separate stable preferences from temporary constraints. Confirmed tax-inclusive quotes can be a lasting preference. Saturday delivery belongs to one order. A freight elevator reservation belongs to a building and needs rechecking at another address.

| Memory | Scope | Before reuse |
| --- | --- | --- |
| Tax-inclusive quotes | Customer account | Check for a newer agreement |
| Saturday delivery | Current order | Expire after delivery |
| Elevator booking | Specific building | Verify current building rules |

### Correct an inaccurate memory

Memoria supports snapshots, branching, merging and rollback. Before changing extraction rules, snapshot existing memory and test the new rules on a separate branch. Process the same conversations under both versions and look for temporary instructions promoted to lasting preferences.<sup>[1]</sup>

If the new rule improves quotes but misreads addresses, inspect address changes on the branch before merging. Trace incorrect memories to pending orders. After memory rollback, check and correct delivery bookings separately.

Suppose 100 conversations contain 40 genuine lasting preferences. An old rule stores 30 correctly and adds ten errors. A new rule stores 36 correctly and adds four errors. Both write 40 entries, but precision rises from 75% to 90%. Volume alone hides the gain.

### Use memory to improve the next action

Tell users what was remembered. Note beside the amount that the quote follows their confirmed tax preference and offer an edit. If they permanently switch to pretax prices, record the new date and scope and retrieve the updated agreement first.

Astra can use history supplied by Memoria during execution. Establish customer and project scope before retrieving preferences. If the customer requests a pretax quote this time, honor the exception and separately confirm any lasting change.<sup>[2]</sup>

Count repeated questions avoided and corrections caused per hundred conversations. Compare the two to assess whether time saved outweighs the correction burden.

Test AgentCore Memory or LangGraph with a device change, an explicit correction and a switch to a similar customer. Observe when the agent reuses history, asks for confirmation or omits old information entirely. Together these behaviors determine whether memory saves customers effort.<sup>[3]</sup><sup>[4]</sup>

### References

[1] [MatrixOrigin · Memoria](https://matrixorigin.cn/memoria)

[2] [MatrixOrigin · Astra](https://matrixorigin.cn/astra)

[3] [Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html)

[4] [LangGraph · Persistence](https://docs.langchain.com/oss/python/langgraph/persistence)
