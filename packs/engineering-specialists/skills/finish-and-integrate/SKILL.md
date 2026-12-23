---
name: finish-and-integrate
description: Use when a piece of work is ending - before saying it is finished, writing a commit message or PR body, choosing between keeping, committing, pushing or merging a branch, cleaning up, or handing over to another session. Verifies, self-reviews the diff, cleans only what you made, presents integration options without executing any ungranted one, and leaves a reported tree. Not for mid-task checks (verify-and-report).
---

# Finish and integrate: verified, reviewed, reported, nothing ungranted

**Gate.** Assurance 0 and no commit or integration asked: run the narrowest check that can fail, report it in one line with the tree state (`2 files changed, uncommitted`), stop.

**Mode.** Worker if this arrived as a brief: you never integrate. No commit, push, merge, branch or worktree change unless the brief grants that exact action (`worker-contract` skill, W5). Do sections 1 to 3, then put the tree state in your report and stop. Everything after section 3 is the lead's.

## 1. Verify

Run what the `verify-and-report` skill says for the assurance level: the narrowest check that can fail, the card's targeted gates for the touched area, and long gates only when the card or assurance 2 calls for them, run by whoever the card names. Run them on the tree you are about to hand over: a green run from before the last edit proves nothing about it. A failing check stops the finish: report it; there is no integration menu over a red tree.

## 2. Self-review the diff

Read the whole change as a reviewer would: `git status --porcelain=v1 -uall`, then `git diff` (and `git diff --cached` if anything is staged).

- Every changed line traces to the request or to something the request broke. Unrelated edits are reverted only if you made them in this task; otherwise listed.
- No leftovers: debug output, tagged instrumentation, commented-out code, focused or skipped tests, temporary flags.
- No secrets or personal data in the diff or in new files; no generated or build output that the repository does not track.
- At assurance 1, a self-review through the `review` skill's lenses. At assurance 2, an independent fresh-context review per that skill; for a pull request or committed range, the built-in `code-review` skill does a bug-hunting pass. The built-in `simplify` skill is for clean-ups, only when asked.

## 3. Clean up only what you made

List what this task created: temporary files, scripts, test data, debug tags, processes and servers, branches, worktrees. Remove exactly those, by name or id. Then:

- A file that was never committed and that you did not create is not yours to delete, by any route: no recursive delete, no `git clean`, no stash, no checkout or restore of paths. Leave it and list it.
- Tracked files you changed by mistake are put back only by editing them back, and only your own edits.
- A process you did not start is left running unless the user asks.
- Test data you created in a shared database is removed by the same path that created it, or listed as residue.

## 4. Commit, only when allowed

Commit only when the user asked for it or the card's git rules allow it. Stage explicit paths, never everything at once; check `git diff --cached --stat` against your file list before committing. Message rules, attribution, hooks and splitting a mixed tree: `references/commits.md`. Never skip hooks; when a hook fails, fix the cause and commit again (no amend unless asked).

## 5. Present the integration options; execute only what is granted

Integration changes shared state, so the user decides. Detect the state first (branch, upstream, worktree or not, commits ahead of base, never-committed files): `references/branch-finish.md`. Then offer the options that apply, each with what it does and whether it can be undone:

```
Work is verified (<checks, exit codes>). Tree: <branch>, <n> commits ahead of <base>, <uncommitted summary>.
1. Keep as is - nothing changes.
2. Commit on <branch> - <files>; local, undone by a follow-up commit.
3. Push <branch> and open a pull request against <base> - visible to others.
4. Merge into <base> locally, then re-run <gates> on the result.
Which one? (Recommend: <n>, because <one line>.)
```

- Execute only the option chosen, exactly as described. A grant for one action is not a grant for the next ("commit" does not include "push").
- If the user wants commit, push, pull request and review follow-up in one go, and the host has a ship-style command that only the user can start, tell them to type it rather than reproducing it step by step.
- Pull request body: `references/pr-body.md`.
- Never, unless the user names that exact action: force-push, reset, rebase, delete a branch, remove a worktree that holds uncommitted files, or discard commits. Discarding work needs the user to confirm the exact list of what will be destroyed.
- A rejected push means the remote moved: fetch and report what differs; do not force.

## 6. Leave the tree in a reported state

End with the state, never "done" alone:

```
Tree: <branch> @ <short hash>; <ahead/behind base>; upstream <name or none>
Uncommitted: <paths, or none>     Untracked I created: <paths, or none>
Left running: <process id and what, or none>
Checks: <command -> exit code, counts>     Not run: <check - why>
Integration: <what was executed, under which grant | nothing executed>
```

## 7. Handoff

When the work continues in another session or with another person, write a handoff note (`references/handoff.md`): what is done with evidence, the tree state above, what is open and where it is recorded, and the exact first step for the next session. It goes in the reply, and into the card's status home when the card names one. An item left open goes to the card's open-items home, never only into the note.

## Lead vs worker

| lead | worker |
|---|---|
| Verifies the integrated result, runs long gates, presents options, executes only granted ones | Verifies its own task with short checks; never integrates |
| Writes commit messages, PR bodies, handoff notes | May draft a commit message in the report if the brief asks; never commits without a grant |
| Cleans up its own residue and gates workers' residue | Cleans only what it made; lists everything else |

## Done means

- [ ] Checks ran after the last edit, listed with exit codes; nothing unrun is called passing.
- [ ] The diff was read in full; no unrelated lines, leftovers or secrets; review level matched assurance.
- [ ] Only files, processes and data this task created were removed; nothing never-committed or foreign was deleted.
- [ ] Every git write was asked for or allowed by the card, staged by explicit path, and named in the report.
- [ ] The final reply carries the tree-state block, and a handoff note when work continues elsewhere.
