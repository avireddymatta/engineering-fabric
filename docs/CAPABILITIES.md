# Capabilities: everything in the repository

Six plugins, 44 skills, 2 agents, 2 hooks. `tools/tests/inventory.test.mjs` fails when this page and the source disagree.

| plugin | folder | skills | found from the request | only by name | recommended |
|---|---|---|---|---|---|
| `engineering-fabric` (core) | `core` | 8 | 7 | 1 | **on** |
| `engineering-fabric-specialists` | `packs/engineering-specialists` | 18 | 14 | 4 | off |
| `engineering-fabric-design` | `packs/design-studio` | 9 | 1 | 8 | off |
| `engineering-fabric-learning` | `packs/learning-productivity` | 6 | 1 | 5 | off |
| `engineering-fabric-docs` | `packs/business-docs` | 1 | 1 | 0 | off |
| `engineering-fabric-style` | `packs/communication` | 2 | 0 | 2 | off |

**Found from the request** means the model sees a one-line description and decides. **Only by name** means you type `/<plugin>:<skill>`, or a pack's router sends the model there; the model does not see it otherwise. Evidence words: *measured* (a comparison showed a gain), *no gain shown*, *not isolated* (never tested on its own). Details: [EVIDENCE.md](EVIDENCE.md).

## Core

| skill | loads when | say, for example | limits | evidence |
|---|---|---|---|---|
| `security` | the change decides who may see or do something, or looks up somebody's record | "Let area managers see orders of their depots" | rules, not a scan or certification | measured |
| `money-and-state` | money, stock, hours, approvals, status, repeated requests | "Add partial refunds" | | measured for refusals; the rest not isolated |
| `database-change` | schema, migration, constraint, stored data rewritten | "Make the email unique" | needs a throwaway database to prove a migration | measured on one task |
| `intelligence-native-engineering` | a metric or forecast, or a model that reads or acts on application data | "Add an assistant that answers stock questions" | live answers need your own API key and test questions | measured for AI features; metrics no gain shown |
| `discover-requirements` | an unfamiliar business area, or a decision only the owner can take | "We need hot work permits" | asks; does not know your company's rules | likely, few runs |
| `ui-engineering` | the result is seen, operated or printed | "Build the dispatch screen" | needs a browser to prove layout | not isolated |
| `testing` | you ask to test, or whether something is ready | "Test this properly before we go live" | finds no more than the plain model on small applications | no gain shown |
| `setup` (by name) | `/engineering-fabric:setup` | after installing or upgrading | changes `CLAUDE.md` only after a yes | not applicable |

**Agent `qa-reviewer`:** starts only when you ask for an independent test or review. It has file, shell and skill tools and cannot start agents. "Change no project file" is an instruction, not a lock. It found real faults on large builds; no gain shown on small ones.

**Scripts** (Node 18 or later, run only when asked): `testing/scripts` has probes for refusals, status transitions, money and concurrency, with a self-test; `intelligence-native-engineering/scripts` has a metric definition check and a forecast backtest; `ui-engineering/scripts/audit-a11y.sh` needs bash and an accessibility tool; `setup/scripts` has the report and the block installer.

## Specialists (optional)

| skill | for |
|---|---|
| `api-and-integration` | endpoints, events, webhooks, external systems |
| `code-exploration` | finding and understanding code |
| `delegate-and-gate` | splitting work across agents |
| `docs-and-decisions` | decision records, documentation drift (scripts: bash or PowerShell) |
| `finish-and-integrate` | commit message, pull request, wrapping up |
| `performance` | slow pages, queries, jobs |
| `refactor-and-design` | restructuring, module boundaries |
| `release-and-operations` | CI, deploys, monitoring, incidents |
| `research-and-sources` | version-specific facts with sources |
| `review` | reviewing a diff, branch or plan |
| `root-cause-debugging` | failures with an unknown cause (scripts: bash) |
| `skill-authoring` | writing skills |
| `spec-and-plan` | written specification or plan |
| `worker-contract` | rules for a delegated worker |
| `engineering-workflow` (by name) | the version 0.1 coordinator |
| `implement-change` (by name) | smallest complete change |
| `question-policy` (by name) | when and how to ask |
| `verify-and-report` (by name) | evidence before "done" |

No gain shown for any of them. **Agent `worker`** has a tools list without agent-starting. **Hooks:** `worker-guard` stops a subagent from launching another Claude process (a tripwire); `engineering-gate` is off unless `FABRIC_GATE=on`.

## Design (optional)

`design-studio` is found from the request and routes to the others, which are by name: `ui-ux-pro-max`, `ui-styling`, `design-system`, `brand`, `banner-design`, `slides`, `impeccable`, `identity-assets`. Python 3 and Node are needed for the scripts. `impeccable` downloads an engine on first use, and `identity-assets` and one `design-system` script can call paid services: both only after your yes, with your own credentials. No gain shown on average; some runs with these skills had worse print or layout, so look at the result.

## Learning, documents, style (optional)

| skill | plugin | for |
|---|---|---|
| `learning-productivity` | learning | router for the five below |
| `study-plan`, `interview-prep`, `spaced-review`, `plan-my-time`, `explain-with-diagrams` (by name) | learning | study, interviews, recall, planning, explanations from zero |
| `business-docs` | docs | reports, proposals, decision memos |
| `concise-mode`, `concise-review-format` (by name) | style | short replies; one line per review finding |

Text only. No gain shown on average.

## What happened to the version 0.1 parts

| 0.1 part | now |
|---|---|
| `security`, `database-change`, `intelligence-native-engineering`, `ui-engineering`, `discover-requirements`, `testing` | kept in core, rewritten short; the old text is `references/full-guide.md` |
| `engineering-workflow`, `implement-change`, `question-policy`, `verify-and-report` | replaced by a few lines in the block; old text by name in specialists |
| the other 14 core skills, the worker agent, both hooks | moved to specialists; the gate is now off by default |
| `setup` | kept, repaired |
| not in 0.1 | `money-and-state`, `qa-reviewer` |

Nothing was deleted.
