---
name: implement-change
description: "Use when writing or changing code to do a stated task: a feature, a fix whose cause is known, a refactor, a configuration or schema edit. The smallest complete change, every changed line traceable to the request, existing patterns before new code, thin verifiable slices when it spans files, no speculative code. Not for finding a cause that is not yet proven (the root-cause-debugging skill)."
disable-model-invocation: true
---

# Implement a change: smallest complete, every line traceable

Axis gate: when assurance and coordination are both 0, read the lines, make the edit, run the narrowest check that could fail, report in one line. Skip the written ladder, the slice plan, the family search write-up and the shortcut notes.
Mode: worker if this arrived as a brief. Then you touch only the brief's file set (anything else goes under "Noticed, not touched"), take decisions from the brief, and make no git writes unless the brief grants the exact action.

## 1. Before you write

- **State the success check** as something that can fail: "the endpoint returns 409 for a duplicate code", "the form shows the error under the field". If you cannot state it, discovery is not finished: the lead states an assumption and proceeds, or asks per the `question-policy` skill; a worker returns NEEDS-DECISION.
- **List every place the change must reach:** callers, tests, fixtures, configuration, exports, documentation that describes the behaviour. That is the scope. Extras are not.
- **Name what it could break:** data it could destroy or expose, callers that would stop working.
- **Two readings of the request?** Take the one the code and the project card support, and say which in one line. Never choose silently.

## 2. The decision ladder

Take the first rung that fully solves the task:

1. **It does not need to exist.** Skip it and name what you skipped in one line.
2. **It already exists in this code base** (a helper, component, service, pattern): use it the way the surrounding code does.
3. **The standard library or the platform does it:** use that, unless the project has its own wrapper.
4. **An installed dependency does it:** use it. Never add a dependency for a few lines.
5. **One line a reader understands at a glance:** one line.
6. **Otherwise the minimum code that works.**

Between options of equal size, take the one that is correct on edge cases. Never cut validation at trust boundaries, error handling that prevents data loss, security, accessibility, or anything that was asked for. Lazy about the solution, never about the change: finish every caller, test and fixture the change breaks.

## 3. Surgical edits

Every changed line traces to the request or to something the request breaks. No drive-by reformatting, renaming, import reordering, comment removal or syntax modernising in lines you did not need to touch. Match the surrounding style, layers and conventions, even where you would have chosen differently. Problems you notice outside the scope are listed under "Noticed, not touched" (the lead may file them in the project's open-items home, per the card). Remove only what your own change made unused; existing dead code is listed, not deleted.

## 4. No speculative code

No option, flag, configuration, wrapper, interface with one implementation, or "for later" branch that nobody asked for. Three similar lines are better than a premature abstraction; generalise at the third real use. Keep values in the form the platform already gives you. Comment only the reason the code cannot show, in one line.

## 5. Fix the class of defect; make a repeated rule a type

When you change one instance of a shape (a check, a query pattern, a copied handler), search for its siblings with a parser or language server, not only text search, and fix or list each as "N of M (tool)". A copied handler inherits its original's bugs; check both. When one rule is enforced by hand in several places, consider making it a type the compiler demands: `references/types-over-rules.md`. At assurance 1 and above the sibling search is required; the type change is in scope only when the brief or the user allows the wider edit.

## 6. Slices when the change spans files

Contract first (types, schema, API shape), then the producer, then the consumers. The riskiest or least known part early. Each slice compiles and passes its check before the next starts. A refactor and a behaviour change are separate slices. Details and strategies: `references/slices.md`. Save points (commits) only as the user or brief allows; otherwise each verified slice is a line in the report.

## 7. Shortcuts

A deliberate limit (no paging past the first thousand rows, a lock that holds only within one process) gets a one-line code comment naming the limit and when to lift it, plus a line in the report. If it must be tracked, it becomes an open item in the project's home for open work. Never a second tracker.

## 8. Behaviour-preserving edits

Refactors and simplifications keep the same outputs, errors, side effects and ordering; existing tests pass unmodified; one step at a time with its check; revert any step that is not clearer. Traps and checks: `references/simplification.md`.

## Git and destructive actions

No commit, push, branch switch, stash, history rewrite, or deletion of files you did not create, unless the user (lead) or the brief (worker) grants that exact action. Destructive or irreversible operations (data deletion, schema resets, force options, recursive deletes) are never suggested as a routine step; each one needs an explicit grant naming it.

## Lead vs worker

| lead | worker |
|---|---|
| Sets scope from the request and the card; may widen to the family or a type change with the user's agreement | Stays inside the brief's file set; lists siblings outside it |
| Decides ambiguous readings, records the assumption | Takes the reversible reading and lists it under "Assumptions", or returns NEEDS-DECISION |
| Commits or pushes only when the user asks or the card allows | No git writes unless the brief grants the exact action |

## Done means

- [ ] The success check was stated before coding and ran after it, red-capable, per the `verify-and-report` skill.
- [ ] Every changed file is listed with one line on why; no changed line is unrelated to the request.
- [ ] Siblings searched at assurance 1 and above: "N of M (tool)", each fixed or listed.
- [ ] New non-trivial logic (a branch, loop, parser, money, access, a data write) has a test per the `testing` skill, or a stated reason why not.
- [ ] Shortcuts and out-of-scope findings are listed.
- [ ] The reply ends with one line: what was skipped or not checked, and the risk the reader must know.
