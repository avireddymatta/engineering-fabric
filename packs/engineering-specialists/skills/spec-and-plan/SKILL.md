---
name: spec-and-plan
description: Use when a change needs a written spec or plan before building - coordination level 1 or 2, several packages or people, a contract others consume, or work that outlives one session. Sizes the spec to the change, orders tasks with dependencies, a check per task and disjoint file sets, stores the plan in the project's plan home and says what to do when it meets reality. Not for one-place edits (just build them).
---

# Spec and plan: decide what is built and in what order, then build

**Gate.** Coordination 0 and discovery 0: no spec, no plan; build. Coordination 1: a 3 to 7 line plan in the reply (steps, the check for each, the order) and nothing written to disk. Coordination 2, or the user asks for a spec: everything below. Levels come from the `engineering-workflow` skill.

**Mode.** Worker if this arrived as a brief: you do not write or change plans unless the brief grants it. If the brief's plan is wrong for your task (a premise false, a missing step, a file outside your set), report it under "Needs decision" per the `worker-contract` skill and do the parts that are still right. Everything below is for the lead.

## 1. Read before you plan

Start from the written intent if discovery ran (the `discover-requirements` skill), or from the request. Read the code the change touches and the patterns it must follow, with the best tool available (a code index or language server if present, else search and reading; see the `code-exploration` skill). Do not re-read what the card or the conversation already established. Write nothing yet: planning is read-only until the plan itself is written.

## 2. Size the spec to the change

| situation | spec |
|---|---|
| coordination 1, intent clear | none: the reply's plan carries the acceptance checks |
| coordination 2, one capability | short spec: problem, acceptance criteria, non-goals, risks, open questions; a page at most |
| a contract others consume (API, schema, event, file format) | the short spec plus the contract itself, settled first |
| several capabilities that could ship and be verified separately | a capability map first (modules, what each depends on, build order), then one short spec per module in that order |
| a change to something already specified | a delta spec: current behaviour, new behaviour, what must not change |

Templates for each: `references/spec-template.md`.
When the feature shows metrics, forecasts or AI output, or lets an agent act, the spec carries its metric contracts, maturity level, non-AI fallback and authority limits (`intelligence-native-engineering`).

What a spec contains, and what it leaves out:

- **What and why**, in the user's terms. **Acceptance criteria**, each observable and checkable; vague goals restated as measurable targets and confirmed. **Non-goals**, never empty. **Risks**, each with how it would show and what limits it. **Open questions**, each marked reversible or not.
- No file paths or code: a spec describes behaviour and outlives the code layout. Exception: a type shape, schema or state table that states a decision more exactly than prose.
- No restating the project's commands, structure or style rules: they live in the card and the repository.
- Ideas that arrive mid-way go under non-goals as deferred. They do not grow the current change.

## 3. Plan the order

Write the plan from `references/plan-template.md`. Each task carries:

- **Goal**, one line, with the observable result.
- **Files**: create, modify, test. Exact paths are right here, unlike in the spec: the plan is what partitions work.
- **Consumes / Produces**: the names, signatures or endpoints it takes from earlier tasks and gives to later ones. A worker sees only its own task; this is how it learns its neighbours' names.
- **Done when**: acceptance for this task, and **Check**: the command to run and what passing looks like.
- **Depends on**: task numbers, or none.

Ordering rules:

1. **Contract first**: types, schema, API shape, then the producer, then the consumers.
2. **Riskiest or least known part early**, so it fails while change is cheap. If it needs a spike, the spike is task 1.
3. **Vertical slices** by default: each task leaves one path working end to end and the build green.
4. **Make the change easy, then make the easy change**: a preparatory refactor is its own task, before the behaviour change, never mixed into it.
5. **Wide mechanical changes** (a rename across hundreds of call sites) go expand, migrate in batches, contract; each batch is a task that keeps the build green.
6. **Checkpoints** after every few tasks, or at a phase boundary: the card's targeted gates on the integrated result.

Parallel work: mark a group parallel only when the tasks' file sets and their shared resources (database, server, ports, seed data) are disjoint, and their contract task is done. Everything else is sequential. Who runs which task is the `delegate-and-gate` skill.

## 4. Size each task

A task fits one focused session and has at most three acceptance lines. Split it when its title needs "and", when it spans two independent subsystems, or when it touches more than about five files for reasons other than one mechanical pattern. Fold setup, configuration and docs into the task whose result needs them. A plan is the set of decisions the builder cannot make alone: signatures, values the spec pins, the tests that prove each task. A plan longer than the code it describes has written the code; a line like "handle edge cases" decides nothing. Both are defects.

**Review focus**: name up to five inputs or conditions the spec implies but no task's tests exercise (empty, huge, concurrent, a refused role, a time-zone edge), with the behaviour a reasonable user expects, and add each one's test to the task that owns that code.

## 5. Where the plan lives

- In the card's plan home. Silent card: in the reply. When it must survive the session, recommend a home in one line and write the file once the user agrees (or once the project's stated policy says to decide and document).
- Never overwrite a plan file with unchecked tasks for different work; ask. Revising the same plan in place is fine.
- An issue tracker only when the card names one and the user asks for publishing: creating tickets is an external posting.
- Commit the plan only under the card's git rules or an explicit grant.

Work that spans several sessions and still has unknown decisions: `references/multi-session-map.md`.

## 6. Review before building

Run `references/plan-review.md` on your own plan: every acceptance criterion traced to a task, names consistent across tasks, each check able to fail, file sets disjoint where marked parallel. At assurance 2, also get a fresh-context review of spec and plan (artifact and intent, never your conclusion), per the `review` skill.

Approval follows the `question-policy` skill, not a fixed gate: ask before building when the plan fixes something irreversible or client-visible that the user has not decided. Otherwise say `Plan in <home>; starting task 1` and start. The user's explicit words override in either direction.

## 7. When the plan meets reality

The plan is a forecast. When a fact contradicts it (a premise false, an interface different, a task twice its size, a new dependency), stop that task, update the plan first, then continue, and add one line to the plan's change log: what changed and why. Re-assess the levels (the `engineering-workflow` skill) when the fact moves a score. A change that alters acceptance criteria, non-goals or an irreversible decision goes back to the user; anything else is recorded and carried on. Details: `references/plan-review.md`.

## Lead vs worker

| lead | worker |
|---|---|
| Writes spec and plan, stores them per the card, decides parallel groups | Executes the one task in its brief; never edits the plan unless granted |
| Updates the plan when reality differs and records why | Reports a wrong plan premise under "Needs decision" with the evidence |
| Asks for approval only where the question policy says ask | Lists deviations it had to take under "Assumptions" |

## Done means

- [ ] The spec's size matches the table; acceptance criteria are checkable; non-goals are not empty.
- [ ] Every task has files, consumes/produces, done-when, a check that can fail, and dependencies.
- [ ] Every acceptance criterion maps to at least one task; up to five review-focus lines each map to a test.
- [ ] Parallel groups have disjoint files and resources; the contract task precedes its consumers.
- [ ] The plan is in the card's home (or the reply), no incomplete plan was overwritten, nothing was published or committed without a grant.
- [ ] Every later deviation is a dated line in the plan's change log.
