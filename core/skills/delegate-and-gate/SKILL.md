---
name: delegate-and-gate
description: Use when about to spawn subagents or split a change across parallel workers - deciding whether delegation pays, partitioning by file set, writing briefs, choosing models, and checking each worker's report against the disk before integrating. Not for work you do yourself in one session, or for a task that arrived as a brief (that is worker-contract).
---

# Delegate and gate: briefs out, evidence back

**Mode.** Lead only. If your task came as a brief, you do not delegate: the `worker-contract` skill applies (W4). Stop reading.

**Gate.** Coordination level 0 or 1 and nothing that can usefully run in parallel: do it yourself. A fix of a few lines is faster to make than to brief.

## 1. Does delegation pay?

Each worker costs a brief, a cold start and a check. Coordination cost grows with the number of people (Brooks), and it grows for agents too. Delegate when at least one holds:
- independent pieces can run at the same time on separate files, and elapsed time matters;
- a piece is mechanical and fully specified, so a smaller model can do it reliably;
- the reading would flood your context (a broad sweep, a count, a log dig) and you only need the conclusion;
- you want a second read that is not anchored on yours (independent review at assurance level 2).

Do not delegate when the change is small; when the pieces share files or a resource and must be done in order anyway; when you cannot write the brief without first settling the design (settle it, or delegate only the investigation); or when checking the result means redoing the reading.

Use as few workers as keep their file sets separate: one per package or layer, not one per defect. Group small edits of the same shape into one worker.

## 2. Give each worker its own files

- Every worker owns a named set of files, and no file has two writers. A file that two pieces need (a shared type, a route table) is written first by you, or owned by one worker while the others only read it.
- Shared resources count as files: a database, a dev server, a port, seed data. One user at a time; anything that resets or restarts is done in order.
- Interfaces first: the API, schema or contract is finished and checked before the code that uses it is briefed.
- Workers that only read (investigate, review) can run beside each other and beside writers, as long as nobody rewrites the files under them. Writers run in parallel only when both files and resources are separate. Send independent dispatches together so they start together.
- Where files overlap, do the work in order, or isolate with worktrees (`references/isolation.md`). A worktree separates files, not databases or ports.
- Keep finding and fixing apart. A review or QA worker reads the source and reports path, line and a way to reproduce.

## 3. Model

Use a smaller, cheaper model for mechanical work with a precise brief. Use a stronger one for judgement: a design choice, getting oriented in unfamiliar code, reviewing a subtle change, a premise you cannot check yourself. A task that both measures and judges is two jobs. Name the model in every dispatch (a subagent definition can set its own model; an unnamed one may inherit yours). The project card's delegation policy overrides this section. The report's first line states which model ran, so you are not guessing.

## 4. The brief

Write it from `references/brief-template.md`. Always include:
- `Mode: worker`, `Purpose: implement | investigate | review | test`, and the instruction to invoke the `worker-contract` skill first;
- the project contract card, and any project clauses that apply, with their source path;
- the goal, the files the worker owns, and the files it must not touch;
- decisions already made, stated as decisions;
- facts the worker may rely on, each with where it came from ("the type-checker reports 12 errors"; "a text search suggests 7 files: a lead to verify");
- the checks to run, the evidence you expect back, and any actions that are forbidden;
- the instruction to stop and report if a stated fact is wrong.

State intent and limits, not a script (mission command): the worker should know what the work is for, and where it must stop. Pass big inputs as file paths rather than pasted text; one brief describes one task.

Before dispatching, note the starting state (`git rev-parse HEAD`, `git status --porcelain`) so you can see exactly what the worker changed. Where the host lets you choose a worker agent type with a limited tool list, use it (Claude Code: `core/agents/worker.md`).

## 5. Who runs which checks

Workers run short checks that return. You run the long ones: end-to-end suites, browser checks, anything that may outlast a call. Do not rely on a background run started inside a worker: the host may leave it running after the worker ends, but you cannot assume its result ever reaches you. Do not run a suite while a worker is editing files it reads. On a shared server or database run one suite at a time; a failure seen while other work was writing is not evidence, so run it again alone.

## 6. Check every report

A report is a claim. Check it against the files and, where it pays, by running something (`references/gating-a-report.md`):
1. **Scope.** Compare changed paths with the starting state: each is inside the brief or explained.
2. **Lines.** Open the lines the report names and check each claim.
3. **Run.** Run the narrowest check that could fail, when code changed since the worker last ran, when the evidence is missing or contradicts itself, or when you doubt it. If the code is unchanged and a passing result is recorded, read that result instead of running again.
4. **Counts.** Recompute at least one number with the tool the worker named.
5. **Leftovers.** Temporary files, debug output, test data, stray stashes or branches, any git change that was not granted.
6. **Thresholds.** If a limit, baseline or allowlist changed, it moved in the safe direction.

Record one verdict per worker: accepted, accepted with follow-up, or returned.

## 7. Statuses

- **DONE:** check it.
- **DONE_WITH_CONCERNS:** read the concerns first. Settle concerns about correctness or scope before accepting.
- **NEEDS-DECISION:** decide it using the project card and the `question-policy` skill; questions for the user go out in one batch. Send the answer to the same worker (it holds the context) or to a fresh one.
- **BLOCKED:** change something before trying again: more context, a stronger model, a smaller piece, a corrected plan. Do not send the same brief to the same model again.
- **Returned at the check:** send the finding back to the worker, at most twice; then use a fresh worker on a stronger model with the report so far; then decide yourself and write the decision down.

## 8. A report that never arrives

Check the files yourself before asking again: the diff against the starting state, the changed lines, the narrowest check. A missing report does not mean missing work.

## 9. Integrate, then check once

Integrate in dependency order. Collect all changes, then run the project's targeted and long checks once on the combined result: green parts do not prove a green whole. A new decision that arrives during a check waits for the next round. Commit only as the project's git policy allows, naming paths.

## 10. Independent review (assurance level 2)

Give the reviewer fresh context, the artifact and the contract it must meet (spec, brief, constraints), and not your conclusions. Do not steer it: "ignore X" or "only minor issues" in a review brief limits what it can find. For a committed range, `scripts/review-package` writes the commit list, stat and diff to one file the reviewer reads in one call (usage in `references/gating-a-report.md`).

## 11. After the check

A worker whose report you have checked is finished. Do not ask it things outside its brief: its view is partial and it may answer confidently anyway. If the user can message workers directly, tell them.

## Done means

- Every worker had a brief with the required lines and a named model.
- No file had two writers; interfaces were checked before their users were briefed.
- Every report was checked against the files (scope, lines, a run or recorded result, leftovers) and has a one-line verdict.
- Long checks ran once, run by you, on the combined result, and the final report gives their exit codes.
