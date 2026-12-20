# Safe refactoring: steps, tools, traps

## Choosing where to spend effort

- **Hot spots first.** Files that change often and cause defects repay structure; stable code rarely does. Look at the change history of the area (`git log --oneline -- <path>`, or a count of commits per file over recent months) before deciding.
- **The user's direction wins.** A named module or pain point skips the search.
- **Recorded decisions stand.** If a candidate contradicts a recorded design decision, raise it only when the friction is real enough to reopen that decision, and say which one.

## Pinning behaviour

- Tests at the interface the refactor keeps. Tests that reach into internals will break for the wrong reason.
- Characterisation tests: call the code with representative and edge inputs (empty, one, many, invalid, boundary values), record what it returns, raises and changes, and assert exactly that, even where it looks wrong. A wrong-looking behaviour is listed for a separate decision, not fixed inside the refactor.
- Show each new test can fail: break the code in place, run, see red, restore, confirm the restore with a diff.
- No seam to test through: create the smallest one (pass a dependency in, extract a pure function) as the first, separately checked step.

## Structural steps (one at a time, tests after each)

| step | use when | watch for |
|---|---|---|
| extract function or module | a block has its own purpose or is repeated | captured variables, early returns, error paths |
| inline | a pass-through adds a name and nothing else (the deletion test) | callers that rely on the indirection for testing |
| move | code sits far from the data or concept it serves | import cycles; public paths other packages use |
| rename | the name does not match the domain word | string references, serialised names, configuration keys, external clients |
| split | one module does two jobs that change for different reasons | shared private state |
| merge | two shallow modules always change together | behaviour that differs in one edge case: list every difference first |
| introduce parameter or port | a hidden dependency blocks testing or varies | a port with only one adapter |
| replace conditional with polymorphism or a table | the same switch over a type appears in several places | a single switch is usually clearer than a class hierarchy |

Prefer the tools that understand code: the language server's or IDE's rename and move, a codemod or structured search-and-replace for hundreds of identical edits, then the type-checker and tests. Hand edits across many files drift.

## Wide and long-running changes

| pattern | shape |
|---|---|
| expand, migrate, contract (parallel change) | add the new form beside the old; move callers in batches, each green; remove the old form when no caller remains |
| branch by abstraction | put an interface in front of the old implementation; build the new one behind it; switch callers or a flag; remove the old |
| strangler | route one operation at a time from the old system to the new; the old shrinks until it can be removed |
| adapter for old callers | keep the old interface, implemented over the new code, while callers move |

A flag or switch used for a migration gets a removal condition when it is added.

## Removal checklist

1. Why it exists: history and the change that introduced it.
2. Every consumer: parser or language-server references, plus dynamic references, configuration, reflection, scripts, other repositories, external clients, scheduled jobs. Usage evidence from logs or metrics when it is reachable from outside.
3. A replacement that covers the real uses, proven where it runs.
4. Consumers moved by the owner of the old code, not left to find out.
5. Old code, its tests, documentation, configuration, flags and notices removed together.
6. Data and schema: by the card's data stance (rebuild before go-live; forward-only with a written rollback path after). Contracts other teams consume: the user decides the deprecation period.

## Traps

- **Relocated complexity.** The same branches spread over more files. Count the concepts a reader must hold before and after.
- **Behaviour change smuggled in.** A refactor commit that changes a test's expected value.
- **Interface widened for a test.** Exposing internals so a test can reach them; test through the interface or rethink the shape.
- **Premature generalisation.** A framework for one case. Generalise at the third real use.
- **Big bang.** Many steps then one test run. The first red then has many suspects.
- **Debugging forward.** A step went red and you keep editing. Undo the step instead; it was small.
