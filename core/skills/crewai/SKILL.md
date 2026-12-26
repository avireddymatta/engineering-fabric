---
name: crewai
description: Use when building, changing or debugging an application with the CrewAI framework (agents, tasks, crews, flows), or when CrewAI has been chosen for a multi-agent feature. Not for Claude subagents or for AI features without CrewAI.
---

# CrewAI

The official CrewAI guides, version 1.15.x. Coding models often remember the older 0.x interface, so do not write CrewAI code from memory.

**Always first:** `crewai version` (or the project's lock file), then read `guides/check-crewai-api/GUIDE.md`. If the version is not 1.15, check details in the official documentation as `guides/ask-docs/GUIDE.md` describes.

Then read only the guide that fits:

| work | guide |
|---|---|
| new project, choosing between one call, an agent, a crew or a flow | `guides/getting-started/GUIDE.md` |
| agents: role, model, limits, memory | `guides/design-agent/GUIDE.md` |
| tasks: output, guardrails, dependencies | `guides/design-task/GUIDE.md` |
| flows: state, routing, resume, human feedback | `guides/build-flow/GUIDE.md` |
| tools and MCP servers | `guides/connect-tools-and-mcp/GUIDE.md` |
| chat agents; a web chat front end | `guides/build-conversational-agent/GUIDE.md`; `guides/build-chat-frontend/GUIDE.md` |
| what an agent may do, refusals, audit | `guides/govern-agent-actions/GUIDE.md` |
| tests without a model; measuring quality | `guides/test-crewai-project/GUIDE.md`; `guides/evaluate-agent-app/GUIDE.md` |
| deploying to, calling or sharing on CrewAI AMP | `guides/deploy-to-amp/GUIDE.md`; `guides/call-deployed-crew/GUIDE.md`; `guides/publish-to-amp-org/GUIDE.md` |

The guides call each other "skills" by folder name: read that folder's `GUIDE.md`. A reference file that is not in the guide's own folder is in the folder of the guide named beside it.

**What wins over the guides:** the project's rules. Installing packages, deploying, publishing, creating accounts and paid model runs need the user's yes, even where a guide calls a step mandatory. CrewAI sends usage data unless `CREWAI_DISABLE_TELEMETRY=true` is set. If CrewAI is not chosen yet, first ask whether a fixed workflow or one agent is enough. Who may approve and what an agent may change belong in the application's own code.
