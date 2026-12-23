---
name: engineering-workflow
description: Use when a request asks to fix, add, change, rename, refactor or migrate code, config, schema or tests in a repository. Invoke it first, before reading files or editing, to size how much checking, planning and questioning the change needs. Not for explaining code, documents, learning, naming or design work with no code change.
disable-model-invocation: true
---

# Engineering workflow: decide how much process a change needs

**Mode.** Worker if your task came as a brief: `worker-contract` governs, the brief's levels stand, a re-assessment goes in your report. Otherwise lead. This skill writes no files, spawns no agents and asks nothing itself.

**Gate.** One place, obviously right, undone by a revert: say `Levels 0/0/0 (T0)`, make the change, run the narrowest check that can fail, report in one line. Stop reading.

## 1. Card, once per session

Build the project contract card from context you already hold (the host injects project instructions, memory and permissions). Format: `references/project-contract-card.md`. Where the project is silent, use its defaults.

## 2. Score six dimensions 0 to 2

Unscorable? Use the worst plausible case, marked `?`.

| dimension | 0 | 1 | 2 |
|---|---|---|---|
| Scope S | one place | one module or package | several packages, services or teams |
| Risk R: what breaks if wrong | cosmetic, caught by any check | one feature's behaviour | security, access, tenant scope, money, concurrency, data integrity |
| Uncertainty U | intent and approach clear | one open point with a safe default | requirement, design or external behaviour unknown |
| Reversibility V | a revert undoes it | needs a follow-up change or a re-run | live data, sent messages, external postings, published contracts |
| Dependencies D | none | an internal contract or another package | external system, vendor API, another team's service, shared environment |
| Business impact B | internal | user-visible | client-visible, compliance, financial, contractual |

## 3. Three decisions

| decision | level is | 0 | 1 | 2 |
|---|---|---|---|---|
| Assurance | max(R, V, B) | narrowest check that can fail | tests at the changed behaviour; self-review; the card's targeted gates | negative and boundary tests; independent fresh-context review of artifact plus contract, not the author's claim; rollback path written first |
| Coordination | max(S, D) | none | a 3-7 line plan in the reply | plan in the card's plan home; disjoint file sets; contract first; delegate only to shorten wall-clock (`delegate-and-gate`) |
| Discovery | U | none | state the assumption and proceed | settle it first: spike, read primary sources, or ask (`question-policy`) |

Card **floors** raise a level for the paths they name. **The user's words override** either way ("treat as T3", "T0, no ceremony").

Tier is a label: T0 all zero, T1 highest level 1, T2 any level 2, T3 level 2 plus two dimensions at 2.

## 3b. Pull in depth when a signal appears, at the start or later

| signal | load |
|---|---|
| requirement unclear or readable two ways | `discover-requirements` (`question-policy` for asks) |
| several packages, phases or owners | `spec-and-plan`; independent parts on disjoint files: `delegate-and-gate` |
| unfamiliar code | `code-exploration` |
| access, tenant scope, secrets, untrusted input, AI or agent authority | `security` |
| schema, queries, transactions, history | `database-change` |
| API, external system, retries | `api-and-integration` |
| a screen or flow people operate | `ui-engineering` |
| new module or application; a metric, KPI, forecast, insight, AI feature or agent action | `intelligence-native-engineering` (not for fixes) |
| tests to write or trust | `testing` |
| failing check, unknown cause | `root-cause-debugging` |
| slow, or large volume | `performance` |
| a current product, library or model fact you cannot confirm | `research-and-sources` |
| a design or structure choice | `refactor-and-design` |
| independent review at assurance 2; claiming done | `review`; `verify-and-report` |

At assurance 1 or 2, load what is at risk before editing. Load each skill once. Choose for the outcome, not the count.

## 4. State it before editing

One line: `Levels A2/C0/D0 (T2): R2, guards tenant scope; no floor. Loading: security, testing.` Then invoke what the line names, before any edit. At assurance 0 write `Loading: none`.

## 5. Re-assess when a score moves

`Re-assessed: R1 to R2, the field feeds an invoice total.` Triggers: any signal in 3b appears after you started (a schema, contract, external call, ambiguity, wider scope, a metric or AI element); the change turns out test-only or docs-only; an existing pattern answers the open question. Load what the new signal calls for. Delegate only independent parts for a real time saving; workers get a brief, never this workflow.

Levels unclear: `references/rubric-examples.md`. Tempted to skip or pad: `references/rationalizations.md`.

## Done means

- The levels line came before the first edit, and each re-assessment when it happened.
- Every level-2 step ran, or the report names it skipped, with reason and risk.
- The report says what changed, what ran with exit codes, and what did not run.
