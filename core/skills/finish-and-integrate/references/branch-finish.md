# Branch finish: detect, offer, execute only the grant

## 1. Detect the state (read-only)

| question | command |
|---|---|
| which branch, or detached | `git rev-parse --abbrev-ref HEAD` (prints `HEAD` when detached) |
| what is not committed | `git status --porcelain=v1 -uall` |
| is this a linked worktree | compare `git rev-parse --git-dir` with `git rev-parse --git-common-dir` (resolve both to absolute paths); different means a linked worktree |
| where is its top | `git rev-parse --show-toplevel`, captured before any directory change |
| upstream, if any | `git rev-parse --abbrev-ref --symbolic-full-name @{upstream}` (fails when there is none; that is an answer, not an error) |
| what would integrate | `git log --oneline <base>..HEAD` |
| would a merge conflict | `git merge-tree --write-tree <base> HEAD` (the `--write-tree` mode; exit 0 means a clean merge, 1 means conflicts; it updates no ref, index or working file; usage checked on git 2.52, minimum version per the git release notes, to be confirmed on older installs) |

The base branch is where this work started: from the plan, the conversation, or the upstream. If it is not known, ask with your best guess. Merging into the wrong base is expensive to undo.

## 2. Offer the options that apply

| state | options |
|---|---|
| normal checkout or named-branch worktree | keep as is; commit; push and open a pull request; merge into base locally |
| detached HEAD (a workspace the host manages) | keep as is; push as a new branch and open a pull request |
| tree has failing checks | none; report the failure |

Discarding the work is never offered; it is done only when the user asks for it in so many words.

## 3. Execute the granted option

**Commit:** `references/commits.md`.

**Push and open a pull request** (grant names it): push the branch to its remote, set its upstream, open the request with the forge's command-line tool or the URL the push prints, body per `references/pr-body.md`. Report the URL. Keep any worktree: review fixes happen there.

**Merge locally** (grant names it): this switches branches and may pull from the remote, so it changes shared state twice.
1. Confirm the tree is clean and the base is right.
2. Merge from the main checkout, not from inside the linked worktree being finished.
3. Update the base from its remote only if the grant includes pulling.
4. Merge; on conflicts, stop and report them; do not resolve by choosing a side wholesale without asking. (During a rebase the meaning of "ours" and "theirs" is swapped relative to a merge; one more reason not to rebase without a grant.)
5. Run the card's gates on the merged result. Red: stop; leave branch and worktree in place; nothing is pushed, so the merge is local and recoverable by the user.
6. Delete the merged branch only if the grant includes it, and only with the safe delete that refuses unmerged work (`git branch -d`). Removing a worktree follows section 4.

**Keep as is:** report the branch and, if any, the worktree path.

**Discard (user asked explicitly):** list exactly what will be destroyed (branch name, each commit, worktree path, never-committed files) and ask the user to confirm that list. Only then act, and only on that list.

## 4. Worktrees and never-committed files

- Remove a worktree only if this session created it (or the host's own worktree tool did, at your request), and only after `git -C <worktree> status --porcelain=v1 -uall` prints nothing.
- If it prints anything, those files exist nowhere else. Stop and offer: commit them to the branch; move them to a place the user names; leave the worktree as it is. Deleting them is only on the user's explicit choice. No answer means leave it.
- Never use a force option to remove a worktree, and never delete its files first to make removal succeed: both destroy the same files.
- A worktree the host or another session created is not yours; leave it. If the host provides a tool to exit or remove its own worktree, use that tool. (Claude Code offers worktree enter and exit tools; verified present in Claude Code, 2026-12-20; their cleanup behaviour is to be tested.)

## 5. Never without an explicit grant naming it

Force-push (any form), reset of any kind, rebase, history rewriting, deleting a branch, removing a worktree with uncommitted files, discarding commits or files, pushing tags, merging into a protected or shared branch. A rejected push, a refused removal or a conflict is information: report it; do not escalate the command.
