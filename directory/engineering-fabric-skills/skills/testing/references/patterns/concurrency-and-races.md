# Concurrency and race conditions

Read when two requests, jobs or people can touch the same record, balance, counter or unique value at the same time, or when code reads a value and later writes based on it.

**Invariant.** The result of concurrent operations equals some serial order of them: no lost update, no double spend, no duplicate of a "one only" row, and a conflict is reported to the loser rather than silently overwritten.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| N increments of one counter at once | final value = initial + N | read, compute, write (lost update) |
| two spends that each fit the balance alone, at once | one succeeds, balance never negative | check-then-act: "if balance >= x" then a separate write |
| two creates of a "one per scope" row at once | one row; the other a clear conflict | "if not exists then insert" without a unique constraint |
| two people edit the same record from the same version | second gets a conflict naming the change | last write wins silently (no version check) |
| two transactions lock rows in opposite orders | no deadlock, or a retried deadlock with one outcome | inconsistent lock order |
| job and request update the same row | both effects present, or one refused | job writes a stale full row back |

## Forcing the interleaving (deterministic first, load second)

1. **Barrier in a test seam:** inject a hook between the read and the write (a test-only wait passed in, or a fake repository that pauses), start A, let it reach the hook, run B to completion, release A. Deterministic, one run is enough.
2. **Two database sessions in the test:** session 1 begins and reads (or locks); session 2 attempts its write; assert it blocks, fails or succeeds per the strategy; then commit 1.
3. **Burst release:** start all requests behind one start gate, release together, repeat for several rounds. Probabilistic: a pass means "not seen", say so.

```
let release; const gate = new Promise(r => (release = r));
const calls = Array.from({ length: 20 }, () => gate.then(() => op()));
release(); await Promise.all(calls); assert(effectCount() === expected);
```

Write it in the project's test runner: fire the same operation concurrently over several rounds and assert on the effect read back (a duplicate effect is above the expected count; a lost update is below).

## False passes

- One round of a burst on a fast local machine: the window may never open. Prefer a barrier; otherwise repeat and widen the window with a deliberate delay in a test build.
- Asserting the statuses instead of the final state.
- An in-memory fake that serialises everything, so no race can occur in the test.
- Tests run at a stricter isolation level than production (serializable in tests, read committed in production): the race cannot occur in the test.

## Checklist

- [ ] Each read-modify-write path names its strategy (atomic statement, version check, lock, unique claim).
- [ ] At least one deterministic interleaving test, or a repeated burst with the round count reported.
- [ ] Final state asserted (counts, balances, rows), and the loser's response is a clear conflict.

Deeper: the `database-change` skill's `references/integrity-and-concurrency.md` (strategies per write path).
