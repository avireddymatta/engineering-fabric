---
name: docs-and-decisions
description: Use when recording a technical decision (a decision record or a decision-log entry), when documentation may have drifted from the code it describes, or when writing or updating a README, runbook, code comment, API doc or changelog entry. Matches the project's existing convention and keeps each fact in one home. Not for requirement specifications or implementation plans.
---

# Docs and decisions: the why, in one home, true to the code

Axis gate: a comment or a one-line doc fix that travels with a code change needs only the reason in one sentence, written where the reader will meet it. Skip sections 3 to 5, the templates and the references.
Mode: worker if this arrived as a brief. Decision, status and plan files belong to the lead (the `worker-contract` skill, W7): put a drafted decision record in your report unless the brief grants the file. Never ask the user.

## 1. Find the project's convention first

Before writing, look at what exists: the homes the card names for decisions, open items, plans and status; an existing decision-record folder with its numbering, file names and headings; the README's shape; the changelog's format. The project's convention beats every template here. Continue its numbering and headings; never start a second scheme. Two conventions already in conflict: name both in the reply and follow the newer one unless the card says otherwise.

## 2. One fact, one home

- A decision lives in the decision home. An open item lives in the open-items home. Status lives in the status home. Every other document points at them by id or link and never restates them: two copies drift, and the copy nobody updates is the one somebody reads.
- The environment is a source of truth too: scripts, configuration, the directory layout, `--help` output. A doc points to the command or file instead of copying a value that changes.
- A rule that matters gets a check (a test, a lint rule, a type) where one is possible; prose that asks people to remember is the weakest form of a rule.

## 3. Decision records

Write one when a choice is costly to reverse, when real alternatives were weighed, when it overrides a default or a convention, or when a future reader would otherwise "fix" it. Not for naming, formatting or choices any competent engineer would make the same way.

- Template: `templates/adr.md` (context, decision, alternatives with the reason each lost, consequences including the costs, status, date, who decided). Keep it readable in two minutes; link evidence instead of pasting it.
- Where the project keeps a decision log instead of files, write one entry with the same fields, compressed.
- Status is `proposed` until the person with authority accepts it. An agent records the user's decision; it does not mark its own proposal `accepted` unless the card delegates that decision.
- Accepted records are never rewritten or deleted. A changed decision gets a new record that supersedes the old one, linked both ways. A record written after the fact says so and gives the original date.
- Research behind a decision is cited with version and date (the `research-and-sources` skill).

## 4. Drift: is this doc still true?

Decide from evidence, not from how confident the doc sounds. Method: `references/drift.md`.

1. **Order.** Compare the last commit that touched the code with the last that touched the doc: `bash scripts/doc-drift.sh <code-path> <doc-path>` or `pwsh scripts/doc-drift.ps1 <code-path> <doc-path>`. It answers stale, current, or can't tell; "can't tell" is never reported as current.
2. **Claims.** For a doc that matters, check each checkable claim: every command runs, every path exists, every number is recounted with its tool, every described behaviour matches the code path that produces it.
3. **Fix** the doc in the same change as the code when you changed the behaviour. Docs that describe code are derived from the code, not from older docs or memory.

A written explanation in a doc is a claim like any other. When it says "this cannot happen because...", check it before relying on it.

## 5. Writing at the right level

Each document type has one reader and one job; detail and examples in `references/writing-levels.md`.

| type | reader and job | template |
|---|---|---|
| README | a newcomer: what this is, how to run and test it, where the truth lives | `templates/readme.md` |
| runbook | someone on call under stress: symptom, check, action, rollback, escalation | `templates/runbook.md` |
| code comment | the next maintainer: why the code is this way, the constraint, the trap | none: one to three lines |
| API doc | a caller: inputs, outputs, errors, limits, an example, kept beside the types | the project's generator |
| changelog | a user or operator: what changed for them, appended, dated | the project's format |

Comments state why, never what the code already says. No commented-out code and no to-do notes for work you can finish now; open work goes to the open-items home.

When editing existing prose, keep every name, number, unit, command, path, condition and caveat; check them against the code; never replace an unsupported claim with an invented example or a stronger guarantee.

## Lead vs worker

| lead | worker |
|---|---|
| Writes to decision, status and open-items homes; records the user's decisions | Drafts decision records and doc fixes in the report unless the brief grants the file |
| Decides which conflicting convention to follow | Follows the brief; reports a convention conflict under "Needs decision" |
| Runs drift checks across a doc set and files what is stale | Fixes the docs inside its file set that its own change made stale, and lists others under "Noticed, not touched" |

## Done means

- [ ] The project's existing convention was found and followed, or its absence stated.
- [ ] Each new fact has one home; other docs link to it.
- [ ] A decision record states alternatives with why each lost, the costs, the status and who decided.
- [ ] A drift verdict is stale, current or can't tell, with the evidence; nothing unordered is called current.
- [ ] Every command, path and number in new or edited docs was checked against the code or run.
- [ ] Logs and accepted records were appended to or superseded, never rewritten.
