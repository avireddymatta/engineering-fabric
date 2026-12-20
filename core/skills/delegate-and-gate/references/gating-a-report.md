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

For an independent reviewer, when the work is committed (by the lead, or by a worker granted commits):

```
bash scripts/review-package -C <repository> <brief-file> <BASE> <HEAD> <outfile>
```

`<brief-file>` must be an existing file: with an existing file and an outfile, the script calls only its sibling `sdd-repo`; a missing file makes it call an upstream workspace helper that is not copied here, and it fails. `<BASE>` is the commit recorded before dispatch, never `HEAD~1`, which drops all but the last commit; the script refuses an empty range or a HEAD that does not descend from BASE. It needs bash and git, and writes only `<outfile>`. Uncommitted work has no range: give the reviewer `git diff <BASE>` written to a file instead.

Behaviour of the copied script as stated here was read from its source; running it in this library is to be tested.
