---
name: claude-cookbooks
description: Use when building an AI feature or agent on the Claude API and a worked example would help, such as retrieval, tool calling, structured output, text to SQL, classification, human approval, evaluation, prompt caching or cost. Not for general coding or for using Claude Code itself.
---

# Worked examples from Anthropic's Cookbooks

Read only the example that fits, for its structure:

| need | example |
|---|---|
| chain, route or run calls in parallel | `examples/workflow-patterns.md` |
| one model plans, others work; or one writes and one checks | `examples/orchestrator-workers.md`; `examples/evaluator-optimizer.md` |
| answers from documents; better retrieval | `examples/retrieval.md`; `examples/contextual-retrieval.md` |
| questions about a database | `examples/text-to-sql.md` |
| tools that act on application data; checked arguments | `examples/tool-use-agent.md`; `examples/tool-use-validated.md` |
| data out of text or documents | `examples/structured-output.md` |
| sorting tickets, invoices, requests | `examples/classification.md` |
| a person approves before the agent acts | `examples/human-approval.md` |
| test cases, grading, checking tools and outcomes | `examples/building-evals.md`; `examples/generate-test-cases.md`; `examples/tool-evaluation.md`; `examples/outcome-grader.md` |
| lower cost and waiting time | `examples/prompt-caching.md`; `examples/cost-optimization.md` |

- The examples show structure, not current facts. Take model names, parameters and prices from the `claude-api` skill or the official documentation.
- They are demonstrations in Python: no access checks, tenants, time limits or audit. Add those from the project's rules. For text to SQL use a read-only account limited to the caller's data, and never run generated SQL with wider rights.
- Running one calls a paid model. Ask first.
