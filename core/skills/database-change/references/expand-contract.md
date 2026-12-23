# Expand/contract on live data

Old and new application versions run at the same time during a deploy, and either may be rolled back. So the schema must be valid for both at every step. Never change a column in place: add the new shape, move readers and writers across, then remove the old shape in its own, later deploy.

## The sequence (rename `a` to `b`; the same shape serves retype, split and merge)

| step | schema | application | check before the next step |
|---|---|---|---|
| 1 Expand | add `b`, nullable | unchanged, reads and writes `a` | migration applied; nothing reads `b` |
| 2 Dual write | unchanged | reads `a`; every insert and update writes **both**, atomically, on every path: requests, jobs, imports, admin tools | old-only writers and their open transactions drained |
| 3 Backfill | unchanged | unchanged | separate batched job copies `a` to `b` where they differ (`postgres.md`, Backfills) |
| 4 Verify parity | unchanged | unchanged | `count(*) WHERE b IS DISTINCT FROM a` = 0 |
| 5 Switch reads | unchanged | reads `b`, still writes both | bake for the rollback window the user sets |
| 6 Stop old writes | **first, in its own deploy:** remove from `a` every rule a missing value would break (NOT NULL without a default, a CHECK, a unique rule that counts nulls); move constraints, indexes and dependants to `b` | **then:** writes only `b` | non-application readers of `a` (reports, exports, other services) moved |
| 7 Contract | drop `a`, alone, in its own migration | unchanged | grant for the drop; the step is irreversible |

Each step until 6 is reversible by rolling the application back. From step 6 on, `a` goes stale: rolling back to old readers then needs a reconciliation plan, written before step 6.

## Why the order matters

- Backfilling **before** dual writes are complete leaves stale values that a "fill where NULL" re-run cannot repair. `../scripts/postgres-column-rename.sql` reproduces this failure and the repair.
- Dual writes do not repair drift that happened before they started; only the parity check proves the columns agree.
- Old writes stop only **after** `a` accepts a missing value. If `a` is still NOT NULL without a default, every insert from the new code fails.
- A drop shipped with the code that stops using the column breaks the instances still running the old code. Drops go last and alone.

## Other shapes

- **Make a column stricter** (NOT NULL, a CHECK, a narrower type): add the constraint unvalidated, fix the violating rows, validate, then enforce. In PostgreSQL see `postgres.md`, Staged recipes.
- **Remove a column:** stop reading, deploy; if it is NOT NULL without a default, make it nullable or give it a default, deploy; stop writing, deploy; drop in a separate migration. Skipping the second step breaks every insert.
- **Rename a table:** create the new table or a view, dual write or redirect, move readers, then drop. Some engines support a rename plus a compatibility view; test what your ORM generates.
- **Split a table:** expand with the new table, dual write, backfill, verify counts and sums per key, switch reads, contract.

## Cut it short only when the stance allows

Before go-live, when the user has said a rebuild is allowed, change the schema in place and reseed. The sequence above is for data that must survive.

## Rules

- Additive first; destructive last and alone.
- Every step is a separate deploy with its own check; elapsed time between steps is the user's call, not a fixed number of days.
- A "down" step is claimed only after running it on a copy holding data written in the new shape. Most contract steps have no honest down.
