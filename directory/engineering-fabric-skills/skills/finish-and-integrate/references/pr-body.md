# Pull request body

Short, factual, readable by someone who did not see the conversation. Use the repository's own template when it has one; fill its sections with the content below.

## Template

```
## What and why
<2 to 4 lines: the problem, the change, the decision that shaped it. Link the spec or issue.>

## Shape of the change
<the smallest picture that makes the change clear - see below>

## Evidence
- Before: <failing test, wrong output, or screenshot>
- After: <the same check passing, or the new output>
- Ran: <command -> exit code, counts>
- Not run: <check - why>

## Risk
- Door: two-way (a revert undoes it) | one-way (<what cannot be undone: data, sent messages, published contract>)
- Blast radius: <who and what could notice if this is wrong>
- Rollback: <the steps, or "revert this PR">
- Data / migration: <none | what changes and in which order>

## Deferred
- <item left for later> - <where it is recorded>
```

Attribution lines go at the end exactly as the harness or the card requires.

## Shape of the change: pick the smallest picture

| the change is mostly about | show |
|---|---|
| a rule or an algorithm | a few lines of plain pseudocode |
| who calls what | an indented call tree, with added and removed lines marked |
| where files or modules moved | a shallow file tree, marked the same way |
| how parts talk to each other over time | a short sequence diagram, if the host renders one, else an arrow list |
| a screen | the component outline, or a screenshot when the change is visual and the project allows images |

Mark changes with a `+` or `-` at the start of a line so a reader sees the difference without opening the diff. Show only the parts the reader needs to judge the change; one picture is usually enough.

## Evidence tiers

1. Seeing the behaviour: a screenshot for visual changes, or the output of the real command.
2. A test that failed before the change and passes after, named, with the run.
3. A broader suite or type-check, named, with its counts.
4. Reading the code: say "inferred", not "verified".

## Rules

- No claim without its evidence on the page, per the `verify-and-report` skill.
- One-way doors are stated even when unlikely to matter; the reviewer decides.
- Items found and not fixed are listed under Deferred with where they are tracked, not hidden.
- Opening the pull request is an external action: only under a grant. Posting comments, requesting reviewers or enabling auto-merge are separate actions with separate grants.
