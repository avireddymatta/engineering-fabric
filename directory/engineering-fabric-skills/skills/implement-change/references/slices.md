# Thin, verifiable slices

Use when a change touches several files or layers, or when you are about to write more than about a hundred lines before running anything.

## The loop

For each slice: implement the smallest complete piece; run the check that could fail for it; confirm the build and existing tests for the touched area still pass; record the slice (a save point if the user or brief allows commits, otherwise a line in the report); move on. Do not restart earlier slices; carry them forward. Do not re-run an unchanged passing check for reassurance.

## Choosing slices

| strategy | when | shape |
|---|---|---|
| **Vertical** (default) | a user-facing feature | one complete path through all layers per slice: create, then list, then edit, then delete |
| **Contract first** | producer and consumer are separate packages or people | slice 0 defines the types, schema or API shape; then the producer against it with its tests; then the consumer against the same contract; then the end-to-end check |
| **Risk first** | one part is uncertain (a new integration, a performance limit) | prove the risky part works before building on it |
| **Expand, migrate, contract** | renaming or reshaping something with many users | add the new form beside the old, move callers over in batches, remove the old form last |

## Rules

- **One logical change per slice.** A refactor and a behaviour change are two slices; so is a dependency upgrade.
- **Always compilable.** After each slice the project builds and the touched area's tests pass.
- **Safe defaults.** New behaviour is off or conservative by default; a user sees it only when it is complete.
- **Incomplete but merged work stays hidden** behind a flag only when the user wants partial work merged; otherwise keep it unmerged. A flag gets a removal condition.
- **Revertable.** Each slice can be undone alone: additive first, modifications small, a deletion and its replacement in separate slices. Schema changes follow the project card's data stance (rebuild allowed before go-live, forward-only with a written rollback path after).
- **Large mechanical edits** (hundreds of lines of the same transformation) go through a codemod or a structured search-and-replace tool, then the type-checker, not by hand.

## Briefing a worker for a slice

State what is in scope and what is not ("the schema and the endpoint only; the screen is the next slice"), the contract it must keep, the checks to run, and the files it owns. The `delegate-and-gate` skill covers the rest of the brief.
