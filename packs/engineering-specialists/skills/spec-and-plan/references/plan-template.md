# Plan template

Detail is proportional: a plan for a known pattern in a familiar code base can be a table; a plan that several workers execute needs every task's interfaces spelled out. Either way, no line may decide nothing, and no task body may be the finished code.

## Header

```
# Plan: <name>                       (<date>; spec: <link or "inline">; status: active | done | abandoned)

Goal: <one sentence>
Approach: <2 or 3 sentences: the shape of the solution and why this shape>
Constraints every task inherits: <values copied exactly from the spec or card: limits, names, versions>

Review focus (inputs the spec implies that no task's tests would otherwise exercise):
1. <input or condition> -> <expected behaviour> -> tested in task <n>
...

Parallel groups: <e.g. "after task 2: {3, 4} (disjoint files, no shared database)"; or "none">
```

## Task

```
### Task <n>: <title with no "and">
Goal:        <observable result>
Files:       create <path>; modify <path>; test <path>
Consumes:    <name(signature) or endpoint from task k>
Produces:    <name(signature) or endpoint later tasks rely on>
Done when:   <1 to 3 acceptance lines>
Check:       <command> -> <what passing looks like; what failing would look like>
Depends on:  <task numbers | none>
Notes:       <only a decision the builder cannot make alone: an algorithm the test does not determine, exact copy text, a pinned value>
```

For test-first work, the check lines can be the steps: write the named test with its key assertion, run it and see it fail for the expected reason, implement, run it green. Spell out the steps only when the builder is a worker without the conversation; for yourself, the check line is enough.

## Checkpoint

```
### Checkpoint after tasks <a>-<b>
Run: <the card's targeted gates for the touched area, on the integrated result>
Expect: <what green means>; then: <continue | review with the user (only when the plan said so)>
```

Long gates run by whoever the card says runs them (normally the lead), never inside a worker.

## Change log (append-only, at the end)

```
## Changes
- <date> task <n>: <what changed in the plan> - because <fact found> - user asked: yes | no
```

## Tickets instead of a file

When the card names an issue tracker and the user asks for tickets, each task becomes one ticket: goal as "what to build" in user terms, done-when as the checklist, dependencies as the tracker's native blocking links (or a "blocked by" line). Create them in dependency order so blockers have real ids before they are referenced. Keep the plan file as the ordered index of ticket links, not a second copy of their contents. Never close or edit tickets that belong to another plan.

## Example (abridged)

```
### Task 1: export contract
Goal:        the export endpoint's request, response and limits are fixed and typed
Files:       modify the shared contract types file; test its schema test
Produces:    ExportRequest {filter, columns}; ExportResult; 413 when rows > 50,000
Done when:   schema test covers the limit and an empty result
Check:       the package's focused test command on the schema test -> 4 passed; set the limit to 0 and it fails
Depends on:  none

### Task 2: export producer
Consumes:    ExportRequest, ExportResult (task 1)
...
```
