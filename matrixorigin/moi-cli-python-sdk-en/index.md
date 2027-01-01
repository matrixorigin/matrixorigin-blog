---
title: "How can MOI be called with moi-cli or the Python SDK?"
date: "2026-12-25"
description: "For moi-cli, configure the service endpoint and personal access token, then verify the workspace."
lang: en
status: published
tags: [knowledge-hub]
topic: company
translations:
  zh: moi-cli-python-sdk-zh
---

# How can MOI be called with moi-cli or the Python SDK?

For moi-cli, configure the service endpoint and personal access token, then verify the workspace. For the Python SDK, follow the quick start to initialise a client and bind the workspace. Use restricted credentials and controlled environment variables for both.<sup>[3]</sup>

### Using the command line

Configure the endpoint and personal access token. Run moi-cli -auth pat -o workspace list to verify authentication and list workspaces. Select the workspace reference returned for the intended environment before running further commands.

The command line suits operations scripts, batch work and quick queries. Commands act directly on a real workspace, so check the selected environment before each operation.

### Working with the Python SDK

Initialise the client and attach the workspace as described in the quick start. Then call workflow, knowledge base or agent interfaces. The SDK supports application integration, complex logic and error handling.

| Interface | Where it fits | Precaution |
| --- | --- | --- |
| moi-cli | Operations scripts, batch jobs and quick queries | Verify the target workspace |
| Python SDK | Integration, complex flows and error handling | Inject credentials at runtime and keep them out of source files |

### Authentication and credentials

For individual use, supply a personal access token through an environment variable or a secrets manager. Keep it out of shell history and project files. Rotate it regularly.

Gartner reported in February 2025 that 63% of organisations lacked data management practices supporting AI or were unsure they had them. Consistent token issuance and revocation are basic controls in that process.<sup>[1]</sup>

### Calling from controlled environments

RAND’s 2024 interviews with 65 experienced data scientists and engineers identified weak infrastructure as a major cause of AI project failure. Consistent invocation procedures and isolated environments reduce that exposure.<sup>[2]</sup>

Use separate endpoints and tokens for development, testing and production. Label the environment clearly in each script to prevent test operations from reaching production data.

### Troubleshooting and verification

For authentication errors, check the endpoint, token expiry, granted privileges and workspace access in order. For SDK failures, match the installed version to the documentation. Record the request reference that connects client errors with the corresponding server log.

### Release compatibility

Match the CLI and SDK to the platform release. Incompatible versions can change documented commands or interfaces. Pin project dependencies and test a basic group of calls in a test environment before upgrading. Document new commands, deprecated interfaces and behaviour changes with each upgrade to speed troubleshooting.

### Safe automation

In continuous integration and delivery pipelines, use a dedicated service account with a restricted token. Limit accessible workspaces and actions. Redact execution logs before retention and keep tokens and sensitive parameters out of public build output.

Give new colleagues a tested sample script and a configuration template with an explanation of each step. This standardises practice and reduces repeated troubleshooting of setup mistakes.

On failure, preserve the complete command output and relevant log extracts securely. Attach redacted copies to the issue report so support can diagnose it quickly and the team can build a record of common fixes.

Choose moi-cli for operational and batch work and the Python SDK for integration. In either case, control credentials, use the appropriate identity and verify the workspace explicitly.

### References

[1] [Gartner. (2025, February 26). Lack of AI-ready data puts AI projects at risk [Press release].](https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk)

[2] [Ryseff et al. (2024). The root causes of failure for artificial intelligence projects and how they can succeed. RAND Corporation.](https://www.rand.org/pubs/research_reports/RRA2680-1.html)

[3] MatrixOrigin internal materials · moi-cli usage guidance
