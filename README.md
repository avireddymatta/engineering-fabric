# Engineering Fabric

> **One ecosystem. Many capabilities. Intelligent orchestration.**

An open-source, intelligently orchestrated engineering ecosystem for AI coding agents, covering the complete software development lifecycle, business intelligence, AI-native architecture and governed automation.

**Adaptive engineering for AI coding agents.** You describe an outcome in plain language; the main agent decides how much process the change needs, loads only the engineering skills that apply, delegates when it pays, and proves the result by running something that could fail.

Engineering Fabric is a coherent set of skills with one coordinator, not a catalogue. It started as a private development library and is now an open-source, evolving project. Version 0.1.0 is the first public release.

## What you get

| | |
|---|---|
| **Engineering coordinator** (`engineering-workflow`) | Scores a request on risk, scope, uncertainty, reversibility, dependencies and impact, then decides how much checking, planning and questioning it needs. A one-line change stays one line. |
| **Depth skills** | `security`, `database-change`, `api-and-integration`, `ui-engineering`, `testing`, `root-cause-debugging`, `performance`, `review`, `research-and-sources`, `release-and-operations` and more, each with a short "before you write the change" card and references loaded only when needed. |
| **Intelligence-native engineering** | For new applications and capabilities: business questions, metric contracts, embedded analytics, forecasting and optimisation, then AI and governed agents, only where they earn their place. Modes: Transform (assess an existing app), Develop (new work), Contextual (a proportionate lens during ordinary work). |
| **Workers** | A `worker` agent and a worker contract: scoped briefs, evidence in the report, workers do not start other agents (policy plus a restricted tool list and a tripwire hook, not isolation). The lead verifies. |
| **Executable verification** | Patterns and scripts that turn a risky requirement (tenant isolation, refusals, approvals, money, idempotency, forecasts, metric contracts) into a check that can fail. |
| **Optional packs** | Design, work documents, learning, terse style. Each its own plugin. |
| **Upstream tracking** | Every borrowed idea is mapped to a pinned upstream commit and licence; `tools/upstream-check.mjs` tells you what moved. |

## Install (Claude Code)

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
# then, once, inside a Claude Code session:
/engineering-fabric:setup
```

`/engineering-fabric:setup` is read-only until you say yes: it reports conflicts with what you already have and offers one short block for your `CLAUDE.md` that lets the main agent choose skills by itself. Optional packs: `/plugin install engineering-fabric-design@engineering-fabric` (and `-docs`, `-learning`, `-style`). Project-only, single-skill and manual installs: [docs/INSTALL.md](docs/INSTALL.md).

Then use your agent normally. Name no skill.

## How it behaves

- *"Fix the wording of this error message"* - one levels line, the change, a narrow check.
- *"Add refunds to the order module"* - the coordinator rates it high-risk, loads `security` and `testing`, and before the first risky edit a gate shows the matching checklist once. The check you end up with fails on the old code.
- *"We want managers to see approval turnaround"* - `intelligence-native-engineering` defines the metric once, with its exclusions and an honest answer for "no data yet".
- *"Draft an email to a supplier"* - no engineering workflow at all.

Measured on small neutral scenarios (one run each, one model, so indicative only): [docs/EVIDENCE.md](docs/EVIDENCE.md). No claim here about correctness guarantees, security certification or token savings.

## What it adds to your setup

Skills and one agent, plus **two PreToolUse hooks**: a gate that pauses the first risky edit once, and a guard that stops subagents starting another Claude process (a tripwire, not a sandbox). Both can be switched off with an environment variable. No telemetry, no network calls, no permissions changed, nothing installed on your behalf. Details: [docs/ORCHESTRATION.md](docs/ORCHESTRATION.md).

## Two editions

This repository is the full edition. A generated, text-only edition for the Anthropic plugin directory (no hooks, no scripts) lives in `directory/engineering-fabric-skills/`; see [docs/DIRECTORY-EDITION.md](docs/DIRECTORY-EDITION.md) for what each includes. Not yet submitted.

## Status and portability

Verified on Claude Code only. The skills are plain `SKILL.md` folders following the Agent Skills format, so other compatible agents may load them, but that is not tested here. Adapters for other agents are welcome contributions.

## Documents

[Install and compatibility](docs/INSTALL.md) · [Orchestration](docs/ORCHESTRATION.md) · [Architecture](docs/ARCHITECTURE.md) · [Extending and private overrides](docs/EXTENDING.md) · [Upstream updates](docs/UPSTREAM.md) · [Evidence](docs/EVIDENCE.md) · [Contributing](CONTRIBUTING.md) · [Releasing](docs/RELEASING.md) · [Directory edition](docs/DIRECTORY-EDITION.md) · [Directory submission](docs/DIRECTORY-SUBMISSION.md) · [Security](SECURITY.md) · [Notices](THIRD_PARTY_NOTICES.md)

## Licence

Apache-2.0 for original material. Third-party material keeps its own licence; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
