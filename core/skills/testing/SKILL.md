---
name: testing
description: Use when adding or changing tests, choosing what to test and at which level, writing a bug's regression test, testing test-first, handling a flaky test, or turning a risky requirement (tenant scope, refusals, approvals, money, idempotency, races, contracts) into risk-specific verification that can fail. Tests sit at behaviour seams and fail before the fix. Not for proving a finished change before calling it done (the verify-and-report skill).
---

# Testing: behaviour at seams, proven able to fail

Axis gate: at assurance 0, add no test when an existing check already covers the changed line, and none for copy, docs or configuration without logic; otherwise one test at the nearest seam. Skip seam notes, the mutation check, the level table and the references.
Mode: worker if this arrived as a brief. Use the brief's seams; if none are named, use the nearest existing seam and report which one and why. Never ask the user. End-to-end and browser runs only when the brief grants them.

## Where tests go: seams

A seam is a public boundary where behaviour is observable: an exported function, a module's interface, an HTTP route, a CLI, a screen as a user operates it. Test there, never through private methods, internal collaborators or side channels (reading the database to check what the interface should have returned), unless that stored state is itself the contract (a migration, an export file).

At assurance 1 or more, name each seam in one line: what it catches and what it misses. The lead agrees seams with the user only when the choice is material (the `question-policy` skill); otherwise states them and proceeds.

## Test first, when it pays

Write the test first when a seam exists, the behaviour can be stated now, and a wrong guess is costly: bug fixes, branching logic, money or quantities, access, parsing, data writes. The cycle:

1. One failing test for one behaviour.
2. Run it and watch it fail **for the right reason**: an assertion about the missing behaviour, not an import error or a typo.
3. The least code that passes it.
4. Run it green, then the neighbouring tests.
5. Next behaviour. Work in vertical slices, one test and one implementation at a time; do not write all tests first.

Testing after the code is acceptable for exploration that became real, glue, and generated code, but only with a proven red: break the behaviour temporarily, see the test fail, restore, see it pass. Code that already exists without tests is not deleted to restart; it gets tests that are each shown able to fail.

No test is needed for copy, documentation, configuration without logic, or trivial forwarding. Say so in the report.

## A test worth keeping

Full rules and warning signs: `references/good-tests.md`. In short:

- It names the break it catches, and that break is a bug, not a deliberate decision.
- Expected values come from outside the code under test: literals, worked examples, the specification. Never recomputed the way the code computes them.
- It asserts the real component's behaviour, not the presence of a mock. Mock only at system boundaries (network, clock, randomness, paid or external services), with responses shaped exactly like the real ones.
- Arguments and call counts are asserted only when the interaction is the contract (the charge request is sent once).
- It survives a refactor that does not change behaviour.
- **Mutation check:** for each realistic break (wrong branch, wrong constant, missing side effect, empty return, missing check for empty, zero, unauthorised or malformed input) at least one test goes red. At assurance 2 do it for real: flip one condition, run, restore, diff to confirm the restore.
- At assurance 2, negative and boundary cases: just below, at and just above each limit; the unauthorised user and the other tenant, with their refusals compared to each other.

## Requirement to check (risk-specific verification)

At assurance 0 skip this. At 1 or more, for each requirement the change touches in a risk area (table below), before calling the tests done:

1. **State it as an invariant**, one sentence: "a refund on another tenant's order is refused exactly like one on a missing order, and changes nothing".
2. **List scenarios** as a table, input state to expected observable: the allowed case, the refused, the boundary, the duplicate, the concurrent, where they apply.
3. **Name the plausible wrong implementation** each scenario catches ("load by id, then 403 if another tenant's"), and choose a check that fails against it. A check no wrong implementation can fail is dropped.
4. **Run it** and show the output.
5. **Run it against the wrong implementation** when cheap: break it, see red, restore, diff the restore.

**Reused code inherits its defects.** When the change calls an existing lookup, guard, helper or handler, run the new feature's scenarios through that reused path, not only through the new lines. A reused path that fails one is a finding: report the scenario and the output; do not build on it silently or copy the shape into new code. Lead: fix the family in this change or record it as open. Worker: fix it only inside the brief's file set; otherwise report it as a finding, never silently.

| area | scenarios, false passes, checklist | runnable check |
|---|---|---|
| tenant isolation; foreign refused exactly like missing | `references/patterns/tenant-isolation-and-refusals.md` | `scripts/refusal-compare.mjs` |
| approval transitions | `references/patterns/approval-transitions.md` | `scripts/transition-matrix.mjs` |
| money and transaction integrity | `references/patterns/money-and-transactions.md` | `scripts/money-check.mjs` |
| API compatibility | `references/patterns/api-compatibility.md` | project contract test |
| idempotency and duplicates | `references/patterns/idempotency-and-duplicates.md` | `scripts/concurrency-probe.mjs` |
| database integrity and rollback | `references/patterns/database-integrity-and-rollback.md` | project test runner, real engine |
| external systems, ERP | `references/patterns/external-integrations.md` | recorded fixtures |
| concurrency and races | `references/patterns/concurrency-and-races.md` | `scripts/concurrency-probe.mjs` |
| operational UI states | `references/patterns/ui-operational-states.md` | component or end-to-end test |
| metrics, forecasts, AI features, agent actions | `references/patterns/intelligence-and-ai.md` | `intelligence-native-engineering/scripts/*`, project tests |

The scripts are plain Node 18+, no dependencies; `--help` gives the spec shape; exit 0 pass, 1 finding, 2 usage. They refuse non-loopback hosts unless `--allow-host` names one, so point them at a local or granted sandbox only. `node scripts/selftest/run-selftest.mjs` proves each flags a deliberately flawed local server and passes its fixed twin.

## The regression test for a bug

It reproduces the real pattern at a seam that can hold it, fails against the old code and passes against the new; both runs are shown. If the only available seam is too shallow to reproduce the pattern, report the missing seam as a finding rather than writing a test that cannot fail for this bug.

## Levels

Use the lowest level that can see the failure.

| level | for | reference |
|---|---|---|
| unit | pure logic, calculations, parsers, state machines | `references/good-tests.md` |
| integration | a module with its real adapter (database, HTTP layer) in-process; contracts between packages | `references/good-tests.md` |
| component | UI behaviour as a user drives it, without a full browser | `references/react-testing.md` |
| end-to-end | whole flows across screens and services; few and slow | `references/e2e.md` |
| browser check | what only a real browser shows: layout, focus, console, network; ends in a verdict, then gets codified | `references/browser-verification.md` |
| role-by-state matrix | workflow screens where who may see and do what changes per stage | `references/role-and-state-matrix.md` |

## Before any end-to-end or browser test that changes data

Confirm the target is a sandbox: an identity check that only the test environment answers, synthetic accounts and data, and outbound effects (payments, email, notifications, external postings) stubbed. A hostname or an environment variable alone does not establish this. If it cannot be confirmed, stop before the mutation, use a local fixture, and report BLOCKED. Never run a mutating test against production. Each test owns its data (unique per run) and its cleanup runs even when it fails.

## Flaky tests

Re-run the failing test alone, with nothing else editing or restarting the system. Fails alone every time: broken. Passes alone, fails in the suite: shared state. Intermittent alone: timing, so wait for the condition instead of a fixed delay. Method: the `root-cause-debugging` skill. Never raise retries or timeouts to hide it; quarantine only with an open item in the project's home for open work, from the project card.

## Lead vs worker

| lead | worker |
|---|---|
| Chooses levels and seams, runs end-to-end and browser groups (one suite at a time on shared environments) | Writes tests at the brief's seams, runs only short checks |
| May agree material seams with the user | States the seam used and why under "Assumptions" |
| Decides on quarantine and records it in the project's open-items home | Reports a flaky test with its rate; never quarantines |
| Puts the invariant and scenario table for each risk area into the brief; runs the probes against a running shared service | Writes a test per scenario; runs the scripts only against a local server it started, stopped by its own process id |

## Before you write the change
- Write the invariant in one sentence and the scenario table first: allowed, refused, boundary, duplicate, concurrent. Do not start from the happy path.
- By risk: access, the foreign id and the missing id refused identically; money, whole minor units, an upper cap, the exact remainder, nothing changed on failure; approvals, every illegal move refused and state unchanged; retried writes, one effect.
- A passing test of reused code is not evidence about the new use: run the new scenarios through it.

## Done means

- [ ] Every new or changed behaviour has a test at a named seam, or a stated reason for none.
- [ ] Every new test was seen failing (output shown) before it was seen passing.
- [ ] No expected value is computed by the code under test; no assertion targets a mock's presence.
- [ ] At assurance 2: one real mutation run, plus boundary and refusal cases.
- [ ] Each risk-area requirement has an invariant, a scenario table, and a check shown able to fail; reused paths were probed with the new scenarios and any failure reported as a finding.
- [ ] Mutating end-to-end runs only against a confirmed sandbox, or reported BLOCKED.
- [ ] Results reported per the `verify-and-report` skill.
