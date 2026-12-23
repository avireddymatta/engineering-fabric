# Engineering Fabric

> **One ecosystem. Many capabilities. Intelligent orchestration.**

Short, risk-based engineering guidance for AI coding agents. It stays out of the way on ordinary work and steps in where a mistake is expensive: access, stored data, money and approvals, AI features, screens, unfamiliar business rules and testing.

This is version 0.2, a much smaller core than 0.1. The earlier process (a coordinator before every change, a pre-edit gate) added cost without a measured gain on ordinary work, so it moved to an optional pack.

## What you get

| | |
|---|---|
| **Seven short skills** | `security`, `database-change`, `money-and-state`, `intelligence-native-engineering`, `ui-engineering`, `discover-requirements`, `testing`. Each loads only when its risk is in the change. |
| **One independent reviewer** | `qa-reviewer`, started only when you ask, tests a finished change from the business rules by running it and reports only defects it can show. |
| **Specialists (optional)** | Longer guides for planning, debugging, review, performance, releases, research and delegation, with a worker agent. A separate plugin, off unless you install it. |
| **Executable verification** | Patterns and scripts that turn a risky requirement (tenant isolation, refusals, approvals, money, idempotency, forecasts, metric contracts) into a check that can fail. |
| **Optional packs** | Design, work documents, learning, terse style. Each its own plugin. |
| **Upstream tracking** | Every borrowed idea is mapped to a pinned upstream commit and licence; `tools/upstream-check.mjs` tells you what moved. |

## Install (Claude Code)

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
# then, once, inside a Claude Code session:
/engineering-fabric:setup
```

`/engineering-fabric:setup` is read-only until you say yes: it reports conflicts with what you already have and offers one short block for your `CLAUDE.md` that tells the main agent when a skill is worth loading. Optional packs: `/plugin install engineering-fabric-design@engineering-fabric` (and `-specialists`, `-docs`, `-learning`, `-style`). Project-only, single-skill and manual installs: [docs/INSTALL.md](docs/INSTALL.md).

Then use your agent normally. Name no skill. **0.2 is not published yet:** these commands install 0.1 until it is; from a clone or a release folder use `claude plugin marketplace add <folder>`.

## How it behaves

- *"Fix the wording of this error message"*: nothing is loaded; the change is made.
- *"Show other depots' orders to the regional manager"*: `security` is loaded; a foreign record is refused exactly like a missing one, in lists and exports too.
- *"Is this feature ready to go live? Test it."*: `testing` is loaded; the agent tries to break it and reports what it can show.
- *"Draft an email to a supplier"*: no engineering guidance at all.

What was measured, and what was not: [docs/EVIDENCE.md](docs/EVIDENCE.md). No claim here about correctness guarantees, security certification or token savings.

## What it adds to your setup

Text only: seven skills and one agent. The core plugin has no hooks, no telemetry and no network calls, changes no permissions and installs nothing on your behalf. Details: [docs/ORCHESTRATION.md](docs/ORCHESTRATION.md).

## Two editions

This repository is the full edition. A generated, text-only edition for the Anthropic plugin directory (no hooks, no scripts) lives in `directory/engineering-fabric-skills/` and is still at 0.1; see [docs/DIRECTORY-EDITION.md](docs/DIRECTORY-EDITION.md) for what each includes. Its 0.1 submission is under appeal.

## Status and portability

Verified on Claude Code only, on Windows and Linux; macOS is untested. The skills are plain `SKILL.md` folders following the Agent Skills format, so other compatible agents may load them, but that is not tested here. Adapters for other agents are welcome contributions.

## Documents

[Using it day to day](docs/USAGE.md) · [All capabilities](docs/CAPABILITIES.md) · [Install and compatibility](docs/INSTALL.md) · [From 0.1 to 0.2](docs/MIGRATION.md) · [Orchestration](docs/ORCHESTRATION.md) · [Architecture](docs/ARCHITECTURE.md) · [Extending and private overrides](docs/EXTENDING.md) · [Upstream updates](docs/UPSTREAM.md) · [Evidence](docs/EVIDENCE.md) · [Contributing](CONTRIBUTING.md) · [Releasing](docs/RELEASING.md) · [Directory edition](docs/DIRECTORY-EDITION.md) · [Directory submission](docs/DIRECTORY-SUBMISSION.md) · [Security](SECURITY.md) · [Notices](THIRD_PARTY_NOTICES.md)

## Licence

Apache-2.0 for original material. Third-party material keeps its own licence; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
