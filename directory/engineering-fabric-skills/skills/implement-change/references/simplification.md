# Behaviour-preserving edits

For refactors and simplifications, whether asked for or needed to make a change fit. The built-in `simplify` skill can review a diff for reuse and clean-ups; this file covers how to make such edits safely.

## Before touching

Understand why the code is the way it is: what calls it, what it calls, its error paths, the tests that pin it, and its history (blame and the change that introduced it). If you cannot say why something exists, do not remove it yet. No tests around it: write characterisation tests that pin the current behaviour first, each shown able to fail.

## Every edit must keep

- the same output for every input, including empty, null and the empty string;
- the same errors, raised at the same time (synchronously or as a rejected promise);
- the same side effects, in the same order;
- the existing tests passing **without modification**. A test you had to change means behaviour changed.

## Traps that look like simplifications

| looks like | why it may change behaviour |
|---|---|
| replacing `a \|\| b` with `a ?? b` (or the reverse) | `\|\|` falls back on every falsy value (empty string, 0, false); `??` only on null and undefined. Keep whichever matches the original condition: an `if (a)` truthiness check matches `\|\|` |
| removing `async` from a function that only returns another call | if the inner call throws synchronously, the `async` version returned a rejected promise and the plain version throws; callers that only `.catch` now miss it |
| removing `return await` inside `try` | the `catch` and `finally` no longer see the rejection |
| inlining a named helper | the name carried meaning; the call site gets harder to read |
| merging two similar functions | they may differ in one edge case; list every difference first |
| deleting "dead" code | dynamic references, configuration strings, reflection, external callers; search all of them before deleting |
| deleting "unnecessary" error handling | it may be what prevents data loss |
| a cleverer one-liner | shorter is not simpler if a reader has to stop and decode it |

## How

One edit at a time; run the focused tests after each; revert an edit whose result is not clearly easier to read. Keep refactoring and behaviour changes in separate slices. Scope to code the task touches; unrelated clean-ups are listed, not done. A refactor that leaves the reader holding the same number of concepts has moved complexity, not removed it: prefer the version where a branch, mode or layer disappears.
