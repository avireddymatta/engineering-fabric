# PostgreSQL: locks, rewrites, staged recipes, health queries

Version line: lock and rewrite facts marked **(verified)** were read in the PostgreSQL documentation for the current release (19) on 2026-12-20: `sql-altertable.html`, `sql-createindex.html`, `runtime-config-connection.html`. Lines marked **(executed)** were also run on PostgreSQL 16.14 and 17.10 in a disposable container on 2026-12-20. Lines marked **(verify)** were not confirmed; check them for your server version before they decide a production step.

## Lock and rewrite facts

| statement | lock | rewrite or full scan |
|---|---|---|
| `ALTER TABLE` in general | ACCESS EXCLUSIVE unless the page notes otherwise; several subcommands take the strictest (verified) | depends on the subcommand |
| `ADD COLUMN` with no default, or a non-volatile default | ACCESS EXCLUSIVE (verified, executed) | none: the default is stored in metadata (verified, executed) |
| `ADD COLUMN` with a volatile default (`clock_timestamp()`), stored generated, identity, or a constrained domain type | ACCESS EXCLUSIVE | whole table and indexes rewritten (verified) |
| `ALTER COLUMN ... TYPE` | ACCESS EXCLUSIVE | normally a rewrite; none when the old type is binary coercible and `USING` does not change contents, though indexes may still rebuild (verified) |
| `SET NOT NULL` | ACCESS EXCLUSIVE | full scan, skipped when a valid CHECK constraint already proves no NULL exists (verified) |
| `ADD CONSTRAINT ... NOT VALID` | the add skips the scan of existing rows (verified) | none at add time |
| `VALIDATE CONSTRAINT` | SHARE UPDATE EXCLUSIVE: reads and writes continue (verified, executed) | scans, without blocking writes |
| `ADD FOREIGN KEY` | SHARE ROW EXCLUSIVE on both the table and the referenced table (verified, executed) | scans unless `NOT VALID` |
| `CREATE INDEX` | blocks inserts, updates and deletes, not reads, for the whole build (verified) | one scan |
| `CREATE INDEX CONCURRENTLY` | does not block writes; cannot run inside a transaction block; waits for transactions that touched the table (verified; the transaction-block refusal executed) | two scans |

**Why a "fast" statement still causes an outage (executed: a plain `SELECT` queued behind an `ADD COLUMN` that was waiting on a reader's ACCESS SHARE lock):** an ACCESS EXCLUSIVE request waits for every transaction holding any lock on the table, and every later query on that table queues behind the request. One long report plus one instant `ADD COLUMN` stops the application. Set a short lock timeout in the migration session and retry on failure:

```sql
SET lock_timeout = '3s';        -- fail fast instead of queueing traffic behind you
SET statement_timeout = '15min'; -- per session or role; the docs advise against postgresql.conf
```

**A failed concurrent build leaves an INVALID index** that queries ignore but writes still maintain; a failed unique build keeps enforcing uniqueness (verified; the invalid index after a failed unique build executed). Recover by dropping it and building again, or `REINDEX INDEX CONCURRENTLY` (verified). Check with `\d table` or `pg_index.indisvalid = false`.

## Staged recipes (live tables)

**Add a required column.**
1. `ADD COLUMN x type` nullable, or with a constant default.
2. Deploy code that writes it on every insert and update path (jobs, imports and admin tools included).
3. Backfill existing rows in batches (below).
4. `ADD CONSTRAINT x_not_null CHECK (x IS NOT NULL) NOT VALID;` then `VALIDATE CONSTRAINT x_not_null;`
5. `ALTER COLUMN x SET NOT NULL;` (the valid CHECK lets it skip the scan: verified, and executed, the server logged "existing constraints ... are sufficient"), then drop the CHECK.

**Add a foreign key.** `ADD CONSTRAINT ... FOREIGN KEY ... NOT VALID;` then `VALIDATE CONSTRAINT ...;` in a separate transaction (both forms are on the ALTER TABLE page, verified). Index the referencing column too: the database does not create that index for you (executed: only the primary key's index existed after adding the FK).

**Add a uniqueness rule.** `CREATE UNIQUE INDEX CONCURRENTLY ...;` then, if a named constraint is wanted, `ADD CONSTRAINT ... UNIQUE USING INDEX ...` (executed; the index is renamed to the constraint's name). Find and resolve duplicates first; the build fails on them and leaves an invalid index.

**Drop an index.** `DROP INDEX CONCURRENTLY` exists and avoids blocking; like the concurrent create, it cannot run in a transaction block (refusal executed).

**Change a column type.** Expand/contract with a new column (`expand-contract.md`), unless the conversion is binary coercible.

**Enum values.** `ADD VALUE` and `RENAME VALUE` exist; there is no form to remove a value, so removal means a new type and a column migration. A value added inside a transaction block cannot be used until that transaction commits (verified: `sql-altertype.html`; executed: "unsafe use of new value").

## Backfills

- Batch by primary-key range, each batch its own short transaction, committed before the checkpoint moves.
- Copy the current value inside the same `UPDATE` (`SET b = a WHERE ... AND b IS DISTINCT FROM a`). Never read values into the application and write back a stale snapshot.
- `IS DISTINCT FROM` makes a re-run a no-op and handles NULL pairs; do not use NULL as the "not yet done" marker when NULL is a legitimate value.
- A `DO` block with `COMMIT` inside a loop works only when the block is not itself inside an outer transaction. (Executed: inside `BEGIN` it fails with "invalid transaction termination".) Many migration runners wrap each file in one, so run backfills as a separate job (verify for your runner).
- Throttle between batches and watch replication lag where replicas exist.

## Health and proof queries

- Unindexed foreign keys, checking the **leading** index columns: `../scripts/unindexed-foreign-keys.sql`. (The ECC original counted an FK column as indexed when it appeared anywhere in any index; corrected here. Validation 2026-12-20 also fixed INCLUDE-column, partial-index and BRIN false negatives.)
- Who is blocking whom during a migration: `../scripts/lock-watch.sql`.
- Self-checking proofs of the ADD COLUMN lock and rewrite facts and of the stale-backfill failure: `../scripts/postgres-add-column.sql`, `../scripts/postgres-column-rename.sql`. Run with `psql -X -v ON_ERROR_STOP=1 -f <file>` against a disposable database; they use temporary tables and roll back.

## Types and configuration (corrections to common cheat sheets)

- `timestamptz` for instants; `numeric` for money; `text` with a CHECK for length when a limit is a business rule.
- `max_connections` can only be set at server start: a reload does not apply it (verified). `max_connections` shows `context = postmaster` in `pg_settings` (executed). `pg_stat_statements` must be in `shared_preload_libraries`, which needs a server restart (verified: `pgstatstatements.html`; executed: querying it without that fails).
- Do not set `statement_timeout` or `lock_timeout` in `postgresql.conf`: the docs say it is not recommended because it affects all sessions (verified: `runtime-config-client.html`). Set them per role or per session.
- `work_mem` applies per sort or hash operation; one query can run several at once, so total use can be many times the setting (verified: `runtime-config-resource.html`).
- Keyset pagination needs a unique, stable ordering key; it is an index seek, not constant time.
- `FOR UPDATE SKIP LOCKED` is the standard pattern for a table-backed job queue: each worker claims a row the others skip.
