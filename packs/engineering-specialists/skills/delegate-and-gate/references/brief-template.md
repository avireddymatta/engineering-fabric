# Brief template

Fill every line. A line that does not apply says "none", so the worker can tell an omission from a decision. Keep the brief to one task; hand long inputs over as file paths.

```
Mode: worker
Purpose: implement | investigate | review | test   (pick one; read-only for investigate and review)
Model: <the model you dispatched with; the worker confirms it on line 1 of its report>
First: invoke the worker-contract skill and obey it. Where this brief and the contract differ, the brief wins only for actions it grants by name.

Card:
<the project contract card, pasted verbatim>

Project clauses that apply: <W-P ids with their text and source path, or "none">

Goal: <one or two sentences: the outcome, and how anyone would know it is reached>
Where this fits: <one line on the larger change, and what consumes this piece>

Owns (may change): <explicit paths or a pattern that cannot be misread>
Must not touch: <paths, especially files another worker owns, or shared files>
Shared resources: <database, server, port, seed: may use / must not use / read only>

Decided already (apply verbatim, do not reopen):
- <decision> - <who decided, where recorded>

Premises (verify before building on them):
- <fact> - source: <tool or command that produced it> | hypothesis: <how it was guessed>

Inputs: <file paths to read: spec, earlier reports, diffs>
Interfaces from earlier work: <signatures or contracts this piece consumes>

Checks to run (short, blocking, foreground): <exact commands, and what a pass looks like>
Evidence expected back: <e.g. the test that failed before the change and passes after; the count with its tool>
Granted beyond the contract: <exact git or run actions, or "none">
Forbidden in this brief: <anything beyond the contract, e.g. "do not add dependencies">

Stop and report if a stated fact is wrong; that is worth more than finished work built on it.
Report: the worker-contract report format, as your final message.
```

## Notes for the lead

- Give each number its source. A number from a plain text search is a lead, and the brief says so.
- Treat a file list built from a search the same way, and ask for "N of M" back.
- Put what this task needs, not what the session learned: pasted history crowds out the task.
- A review or QA brief says "read-only" for the source and asks for path, line and reproduction per finding.
- A brief for a batch of same-shape edits lists every file and its change in one table.
- If you cannot fill "Decided already" without a design choice, make the choice first (or brief an investigation instead).
