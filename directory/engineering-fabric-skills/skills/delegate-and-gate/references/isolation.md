# Isolation and parallel workers

Read this when two workers would otherwise share files, or when the user asks for work to be isolated from the current checkout.

## What isolation buys, and what it does not

- A git worktree gives each worker its own copy of the files on its own branch, so two workers can edit overlapping files without overwriting each other.
- It does not isolate a database, a dev server, ports, caches or seed data. Two worktrees pointing at one database are still one shared resource: sequence anything that writes to it.
- Each worktree needs its own dependency install or a working link to one. Some installers and some build tools behave differently in a linked worktree; check the project's notes before relying on one.
- Integration still happens: the lead merges or applies each worktree's result, in contract order, and gates once on the integrated result.

Prefer disjoint file sets in one checkout. Use worktrees only when a disjoint partition is impossible and the parallelism is worth a merge.

## Before creating one

1. **Already isolated?** Compare `git rev-parse --git-dir` with `git rev-parse --git-common-dir`. Different means you are already in a linked worktree; do not nest another. (In a submodule, `git rev-parse --show-superproject-working-tree` prints a path: treat it as a normal checkout.)
2. **Consent.** Creating a worktree or branch is a git write. Do it only when the user asked for isolation or the card's git policy allows it.
3. **Native first.** If the host offers its own worktree tool, use it rather than `git worktree add`: the host can then see and clean up what it made.
4. **Base check.** After creation, confirm the new worktree's HEAD is the commit you started from. If it is behind, fast-forward to it; if it diverged, stop and ask which commit to build on.
5. **Ignored location.** A worktree inside the repository must sit in a directory git ignores, or its files show up as untracked.

## Workers in worktrees

- The brief names the worktree path as the working directory and the branch it is on.
- Committing inside its own worktree is still a git write: grant it in the brief by name, or the worker leaves the changes uncommitted for the lead.
- A worker never merges, rebases or deletes worktrees; the lead does, after gating.

## Cleanup

Remove only worktrees this session created, and only after their work is integrated or the user says to discard it. A file that was never committed exists nowhere else: never delete a worktree with uncommitted changes on your own judgment.
