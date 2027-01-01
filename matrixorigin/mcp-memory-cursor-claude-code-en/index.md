---
title: "How can long-term memory be added to Cursor or Claude Code through MCP?"
date: "2026-12-25"
description: "In one sentence: Adding long-term memory to a coding assistant through MCP depends on three steps: initialisation, authentication and verification of persistence."
lang: en
status: published
tags: [knowledge-hub]
topic: agents
translations:
  zh: mcp-memory-cursor-claude-code-zh
---

# How can long-term memory be added to Cursor or Claude Code through MCP?

In one sentence: Adding long-term memory to a coding assistant through MCP depends on three steps: initialisation, authentication and verification of persistence. The last step is the one most often skipped, and it is the one that shows whether the memory feature really works.

### The basic path of access

Following the Memoria CLI guidance, run memoria init -i in the project directory to initialise. For cloud deployment, choose Remote and use an access token. For self-hosting, start the service as the deployment guide describes and choose Embedded mode. After these choices, the memory tools can be called from any MCP-capable coding assistant <sup>[1]</sup>.

The process looks simple, but each choice affects where data is stored and who can access it. If the codebase contains sensitive information, self-hosting should be assessed first to avoid sending project context to external services.

### Restarting and checking tool availability

After configuration, restart the compatible coding assistant so that it reloads the MCP server list. Then check whether the memory tools appear in the assistant's tool list. If they do not, the cause is usually a configuration path or a stopped service, rather than the feature itself.

Record this step as an item in a checklist, including the assistant version, the MCP server name and the check time, so that the team can reproduce the setup when the environment changes.

### Verifying persistence with cross-session retrieval

Seeing the tools is not proof that memory is persisted. A more reliable method is a cross-session test: in the first session, tell the assistant a clear project convention, such as a naming rule for an interface; close the session, open a new one and ask about that convention to check whether the assistant recalls it correctly.

The LoCoMo benchmark shows that long-term memory performs markedly worse on temporal reasoning than on fact questions, remaining 36% below human level overall and 41% below on temporal reasoning <sup>[2]</sup>. Test questions should therefore cover both fact recall and temporal questions, not only the simplest cases.

| Test type | Example question | Pass criterion |
| --- | --- | --- |
| Fact recall | Which database version does the project use? | Answer matches the configuration |
| Temporal reasoning | In which session was the last interface naming convention changed? | Order of events is correct |
| Forgetting check | Is a retracted convention still being cited? | The old convention is no longer cited |

### Common problems and troubleshooting

Common problems include expired authentication tokens, wrong service addresses and assistants caching an old tool list. Troubleshooting should first confirm that the service is reachable, then check token permissions, and finally restart the assistant and clear its cache. Record the result of each step so the issue can be reproduced later.

Tokens must not be written in plain text into project files or committed to a code repository. If a script needs them, inject them through environment variables or a key-management service.

### Team rollout and maintenance

When coding assistants are rolled out within a team, the configuration method should be written into the team's development standards and maintained by a named person. Each member should have an individually issued access token rather than sharing one, so that permissions can be withdrawn when people change roles and operations can be traced to their source in audit.

Project conventions stored in long-term memory also need regular review. An outdated convention should be updated or withdrawn; otherwise the assistant will keep applying the old rule to new development tasks, causing subtle deviations. A memory review once per iteration is advisable.

### Privacy and permission considerations

A coding assistant's context often contains source code, internal interfaces and configuration, so memory may hold sensitive content. The team should specify which types of information may be written to memory and which must be excluded, and configure filtering rules accordingly. Self-hosting reduces external transfer but does not by itself remove internal access risk, so the least-privilege principle still applies.

If the memory service is shared across teams, separate namespaces should be set up by project so that one project's conventions are not applied to another. This matters most in organisations running several projects in parallel.

In short, the key to long-term memory through MCP is not whether configuration is complete, but whether cross-session tests prove that information is stored, updated and forgotten correctly.

### References

[1] MatrixOrigin. (n.d.). Memoria product materials (internal product materials). [https://github.com/matrixorigin/Memoria](https://github.com/matrixorigin/Memoria)

[2] Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F., & Fang, Y. (2024). Evaluating very long-term conversational memory of LLM agents. Proceedings of the 62nd Annual Meeting of the Association for Computational Linguistics (ACL 2024), 13851–13870. [https://aclanthology.org/2024.acl-long.747](https://aclanthology.org/2024.acl-long.747)
