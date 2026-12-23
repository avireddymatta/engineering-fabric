# Commits

Used only when the user asked for a commit or the card's git rules allow one.

## Before committing

1. `git status --porcelain=v1 -uall` and `git diff`: you know every change in the tree, including ones you did not make.
2. Stage explicit paths: `git add -- <path> <path>`. Never stage everything at once; never stage a file you did not change in this task.
3. `git diff --cached --stat`: the staged list equals your intended list. Nothing else.
4. Secrets: read the staged diff for keys, tokens, passwords, connection strings and private-key headers. A pickaxe search helps on large diffs (`git diff --cached --name-only -G "<pattern>"` lists files whose added or removed lines match); it is a pointer, not proof of absence.
5. The checks for the staged content passed after the last edit.

Never use `--no-verify` or skip signing unless the user asked. When a pre-commit hook fails, the commit did not happen: fix the cause, re-stage, and make a new commit. Do not amend unless asked; amending after a failed hook rewrites the previous commit instead.

## One logical change per commit

- A refactor and a behaviour change are two commits. So are a dependency upgrade and the code that uses it, and a formatting pass and anything else.
- Each commit builds and passes the touched area's tests on its own, so it can be reverted alone.
- Splitting a mixed tree: stage by whole file where files separate cleanly. Splitting inside a file needs interactive hunk staging, which many agent hosts do not support (Claude Code's shell tool says interactive flags are unsupported; verified from its tool description); when hunks must be split, say so and ask the user how to proceed.

## The message

Follow the repository's existing convention first: `git log --oneline -20` shows it (Conventional Commits, ticket prefixes, capitalisation). Without one:

```
<type>(<scope>): <imperative summary>

<why: the problem or the decision, in plain sentences, wrapped near 72>

<trailers: issue references, breaking-change notes, required attribution>
```

- Subject: imperative ("add", "fix", "remove"), no trailing period, aim for 50 characters, never more than 72.
- Types when the repository uses them: feat, fix, refactor, perf, test, docs, build, ci, chore, revert.
- Body: skip it when the subject says everything. Always write one for a breaking change, a security fix, a data or schema migration, and a revert; future readers need the reason most for exactly these.
- Say why, not what: the diff shows what. No "this commit", "I", "we", "now".
- Attribution: add exactly the trailers the harness or the card requires, and nothing they leave out. A source's rule against attribution does not override the harness or the project.
- Short ids (ticket numbers, internal codes) are followed by a few plain words saying what they are, unless the project's convention says otherwise.

Examples:

```
fix(export): refuse exports over 50,000 rows with the limit named

A silent cut-off at the limit looked like missing data to users who
filtered for a full month.
```

```
refactor(orders): extract the status rules into one module

No behaviour change. Prepares the change that adds partial cancellation.
```

## Versions and changelogs (anything with consumers)

- The version number is a promise: breaking means major, additive means minor, a fix means patch. A change consumers can observe and relied on is breaking whatever its size; when unsure, treat it as breaking.
- Write the changelog entry in the same change, grouped by Added, Changed, Fixed, Deprecated, Removed, Security, phrased by what consumers notice.
- Creating or pushing a release tag is an external, hard-to-undo action: only on an explicit grant naming it.

## Undoing

- A commit that should not have been made, not yet pushed: report it and ask; the user chooses the remedy.
- A pushed commit: a new commit that reverses it (`git revert <hash>`), on a grant. Never rewrite pushed history.
- Moving a branch pointer or discarding changes with reset, checkout or restore of paths is never a routine step; it needs a grant naming it.
