# Plan review, and what to do when the plan meets reality

## Self-review checklist (run once, after writing; fix inline)

| check | how | failure looks like |
|---|---|---|
| coverage | for each acceptance criterion and non-goal, point at the task that delivers or protects it | a criterion with no task; a non-goal a task quietly builds |
| names | every name, signature and endpoint in "Consumes" exists in an earlier task's "Produces", spelled the same | `clearRows()` produced, `clearAllRows()` consumed |
| checks can fail | for each task, say what a broken implementation would make the check show | a check that passes on an empty implementation ("build succeeds") |
| order | contract before producer before consumer; risky part early; preparatory refactor before the behaviour change | a consumer task before its contract |
| parallel groups | file sets disjoint, and no shared database, server, port or seed data | two tasks editing the same route table, or both reseeding |
| size | each task one session, at most three done-when lines, about five files unless one mechanical pattern | a task title with "and"; a task that is a phase |
| decisions, not transcripts | each step lets a builder write exactly one reasonable thing | "add validation as needed" (decides nothing) or a full function body the test already determines |
| proportion | plan length against spec length | a plan several times the spec's length: replace bodies with signatures and test names |
| review focus | up to five uncovered inputs, each with its test in a task | an empty section that was never checked (say "checked, none") |
| homes and grants | plan in the card's home; no incomplete plan overwritten; nothing published or committed without a grant | a new plan file beside an unfinished one |
| data stance | schema and data tasks follow the card's stance (rebuild before go-live, forward-only after) | a backfill script where a rebuild was allowed, or a destructive step on live data with no rollback path |

At assurance 2, a fresh-context reviewer gets the spec and the plan and is asked: what would a builder have to guess; which acceptance criterion has no proof; what input breaks the design. Do not tell the reviewer what you think is fine.

## When the plan meets reality

A plan is written with the least information the work will ever have. Expect it to change; make every change visible.

| what you find | do |
|---|---|
| a premise is false (a file, count, behaviour or interface is not what the plan says) | stop that task; correct the plan; re-check tasks that consumed the premise; log the change |
| a task is twice its size or needs another task's files | split it, or re-partition before continuing; never let two writers share a file |
| a new dependency, external call, schema change or concurrency appears | re-assess the levels; a raised assurance level adds its steps from now on |
| the approach will not work | stop building; write the new approach in the plan; if it changes acceptance, non-goals or an irreversible decision, go back to the user with options and a recommendation |
| a good idea outside the spec | add it to non-goals as deferred; do not build it now |
| three fixes in a row fail on the same task | it is a design problem, not a task problem: stop and re-plan, per the `root-cause-debugging` skill's escalation rule |
| the work turns out smaller than planned | say so; drop the ceremony that no longer applies (de-escalate) |

Rules that hold throughout:

- Update the plan before the code moves in the new direction. A plan that describes a different system than the one being built misleads every later reader and worker.
- Each change is one line in the change log: date, task, what changed, why, whether the user was asked.
- Never edit a finished task's record to make it look as if the plan was right. Add a line.
- Tasks already done and verified are not redone because the plan changed; check whether the change invalidates their checks, and re-run those only.
- A worker that finds the plan wrong reports it; only the lead changes the plan.
