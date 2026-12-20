---
name: database-change
description: Use when changing a database schema, writing a migration, backfill or data fix, adding an index or constraint, changing transaction or locking behaviour, or editing ORM schema files or seed data. Stance first (rebuild allowed or live data), integrity as constraints, a written lock and rollback plan, proof on a disposable copy. Not for tuning a slow query with no schema change (the performance skill).
---

# Database change: stance, integrity, a plan, then proof on a copy

Axis gate: skip the lock plan, rollback classification and volume proof only when nothing stored and no lock is touched: a comment, a test fixture, a migration that has never run outside your machine. Any migration on a table that holds data shared with others is assurance at least 1; on live data it is assurance 2.
Mode: worker if this arrived as a brief. Then you apply migrations only to the disposable database the brief names, never run a reset, drop, truncate or data-loss flag, and return NEEDS-DECISION for a missing stance or any destructive step.

## 1. Stance first

Read the card's `data:` key. It decides half of the rules.

| stance | allowed | still forbidden |
|---|---|---|
| **pre-live** (nothing deployed, the user has said rebuild is allowed) | change the schema in place; regenerate or squash migration history if the project does that; reseed instead of writing a backfill; delete scaffolding that only carried old data | resetting any database the card does not name as disposable; resetting without the user's rule covering who may reset |
| **live** (real data anywhere) | forward-only migrations; expand/contract; backfills as separate, resumable jobs | editing a migration that has run anywhere; renaming or dropping in place; mixing a schema change with a large data rewrite |
| **silent** | treat as live and say so once | as live |

A shared development or test database that other people or agents use counts as live for resets, even before go-live.

## 2. Integrity design, every change

- **Invariants are constraints**: NOT NULL, UNIQUE, foreign key, CHECK, exclusion. Application checks are a second line, never the only one. A uniqueness rule that is tenant-scoped includes the tenant column.
- **Concurrent writers**: name the strategy before writing code: version column (optimistic), row lock, unique-constraint claim, or serializable with retry. "Read, check, write" without one of these is a race.
- **Multi-step writes** run in one transaction, in a safe order, with no network calls inside. Side effects after commit, or through an outbox (the `api-and-integration` skill).
- **Exact types**: exact decimals for money and measured quantities, the unit explicit; timestamps with a defined time zone rule.
- **Audit** where the record is approval-, money- or compliance-relevant: who, when, before, after, in the same transaction.

Detail and patterns: `references/integrity-and-concurrency.md`.
Data that a future trend, forecast or audit will need: keep history and events instead of overwriting, store unit, currency and time zone with the value (`intelligence-native-engineering`, analytics-architecture).

## 3. Plan the migration before writing it

For live stance, or any populated shared table, write one line each:

1. **Lock**: which lock each statement takes, for how long, and what queues behind it. Set a lock timeout for the migration session so it fails fast instead of stalling traffic.
2. **Rewrite or scan**: does any statement rewrite or scan the whole table (a type change, a volatile default, validating a new constraint)? Then use the staged recipe for your engine.
3. **Sequence**: anything renamed, removed, retyped or made stricter goes through expand/contract, with the reader and writer of each column named for every deploy step: `references/expand-contract.md`.
4. **Backfill**: its own job, batched by key range, idempotent, resumable, throttled; never inside the schema migration.
5. **Rollback, classified honestly**:
   - *reversible*: a down step that loses nothing, run on a copy;
   - *code-only*: roll the application back while the schema stays expanded;
   - *irreversible*: drops, lossy conversions, data already written in the new shape. Say so. The mitigation (a restore point, a copy of what is dropped) is the user's decision.

Engine facts: `references/postgres.md`, `references/prisma.md`, `references/sqlserver-efcore.md`. Each carries a version line; re-check a fact against current documentation before it decides a production step.

## 4. Rules that do not bend

- Never edit a migration that has run outside your machine; add a new one.
- Seeds are not migrations. Seed data serves development, tests and demos. Reference data production needs travels with migrations or the project's own mechanism. A migration never depends on seed rows.
- A "rollback" command that only edits the migration bookkeeping undoes nothing. Believe a rollback claim only after running it on a copy and checking schema and data.
- Run only against a database you can name as disposable. Shared development, staging and production need an explicit grant naming the command and the target.
- Destructive operations (drop, truncate, delete without a filter, schema reset, force or accept-data-loss flags, rewriting applied migration history) run only with an explicit grant naming that operation. When a tool offers one ("drift detected, reset?"), decline and report.
- Generated clients and schema snapshots are regenerated after the change, the way the project does it.

## 5. Prove it on a copy

- Apply the full migration history to a disposable database, not just the current schema file. Then run the card's targeted checks.
- Constraint proof: insert one row that violates each new constraint and see it refused.
- Volume proof, live stance: run on realistic or production-sized copied data and record duration and the locks held (queries in `references/postgres.md`). Without such a copy, write "not tested at volume" under Not run.
- Expand/contract: the parity query returns 0 mismatches before reads switch.
- Every reader and writer of each changed column found with a parser or language server: "N of M sites (tool)". Every field read somewhere is written somewhere. Locate them with the `code-exploration` skill's method, or the best search tool available.
- A claimed down step or restore was executed on the copy.

Self-checking examples of the lock and stale-backfill facts: `references/sql/postgres-add-column.md`, `references/sql/postgres-column-rename.md` (temporary tables only, rolled back). Health queries: `references/sql/unindexed-foreign-keys.md`, `references/sql/lock-watch.md`.

## Lead vs worker

| lead | worker |
|---|---|
| Settles the stance from the card or asks once (the `question-policy` skill) | Takes the stance from the brief; silent means live |
| Grants or refuses destructive and shared-environment steps; asks the user for irreversible ones | Never runs them; lists them under Needs decision |
| Runs volume proofs and long migrations on a copy it owns | Applies only to the brief's disposable database, foreground, short |

## Before you write the change
- Say how it is undone, and what happens to existing rows (nulls, defaults, duplicates) before the schema is made stricter.
- Check the change against a copy or a throwaway database, not by reading it. A migration that was applied is not edited; add a new one.
- Name every consumer of the changed table, column or constraint.

## Done means

- [ ] Stance stated in one line, with its source (card or assumption).
- [ ] Each new invariant is a constraint, proved by one refused violating row.
- [ ] For live stance: lock, rewrite, sequence, backfill and rollback lines written before the migration, rollback class named.
- [ ] Migration history applied cleanly to a disposable database; command and exit code shown.
- [ ] Readers and writers of changed columns: "N of M (tool)", each updated or listed.
- [ ] No destructive or shared-environment command ran without a grant naming it; anything not tested at volume is under Not run.
