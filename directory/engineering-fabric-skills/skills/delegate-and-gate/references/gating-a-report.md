# Gating a report

A worker report is a claim until the files agree with it. Check it by reading the artifact and, where it pays, running the narrowest check that could fail. Do not accept a report on its word alone, and do not re-run a passing suite on code nothing has changed.

## The six checks, with commands

| check | how (bash and PowerShell alike, from the repository root) | fails when |
|---|---|---|
| 1 Scope | `git status --porcelain` and `git diff --stat <BASE>` against the baseline you recorded before dispatch | a changed path is outside the brief's set and the report does not explain it |
| 2 Lines | `git diff <BASE> -- <path>` for each path; open the lines the report names | a claim in the report is not visible in the diff, or the diff does more than the report says |
| 3 Run | the narrowest check that can fail on this change (one test file, the type-checker, one static check) | exit code non-zero, or zero tests ran, or the output contradicts the report |
| 4 Counts | re-derive one claimed number with the tool the report names | your number differs, or the report has a count with no tool |
| 5 Leftovers | `git status --porcelain` for untracked files; `git stash list`; `git branch --list`; temp or debug files; leftover test data | anything the brief did not create or grant |
| 6 Thresholds | read any baseline, threshold or allow-list file the diff touches | a limit loosened when it should have tightened, or a scope widened without its baseline being updated |

When to run (check 3) instead of reading: code changed since the worker's last run; the report's evidence is missing or contradicts itself; or that check is the thing under suspicion. Otherwise the worker's "Ran" lines and the artifact (the diff, the printed counts, the new assertion text) are the evidence.

## Traps

- "0 failures" over zero tests is not a pass. Check the count of tests that ran.
- A "Ran" line with no exit code was probably not run. Treat it as "Not run".
- A count from a text search matches comments, imports and paths. Ask which tool produced it.
- A test added to prove a fix must fail with the fix removed. If the report shows no red run, ask for one or do it yourself by copying the file aside.
- A report that mentions git at all: check `git stash list`, `git status` and `git log -1` yourself; damage to other people's files is invisible to the worker.
- Interference works both ways. A failure seen while something else was writing to the same files or database proves little: run it again alone before believing it.

## Verdict line

One line per worker, kept by the lead:

`<worker or task> - accepted | accepted with follow-up: <what> | returned: <finding> - gated by: <checks run, with exit codes>`

## Review package for a committed range

For an independent reviewer, when the work is committed (by the lead, or by a worker granted commits): write the commit list (`git log --oneline <BASE>..<HEAD>`), the stat (`git diff --stat <BASE> <HEAD>`) and the full diff (`git diff <BASE> <HEAD>`) into one file, put the brief at the top, and give the reviewer that one file.

`<BASE>` is the commit recorded before dispatch, never `HEAD~1`, which drops all but the last commit. Refuse an empty range, and check that HEAD descends from BASE (`git merge-base --is-ancestor`) before sending. Uncommitted work has no range: write `git diff <BASE>` to a file instead. The full GitHub edition automates this with a script.
