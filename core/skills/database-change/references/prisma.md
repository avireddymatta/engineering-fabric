# Prisma: migration commands, client traps, corrections

Version line: checked against the Prisma ORM **v7** documentation (CLI reference, Client API reference, Schema reference, v7 transactions page) on 2026-12-20. The documentation site also shows a Prisma ORM 8 with a different transaction API. Run `npx prisma --version` first; for any other major version, re-check every line below. Re-checked 2026-12-20 against https://www.prisma.io/docs/orm/reference/prisma-cli-reference (v7) and https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections/connection-pool. Lines marked **(executed)** were run with Prisma CLI and client 7.10.1, `prisma-client` generator and `@prisma/adapter-pg`, on a disposable PostgreSQL 16.14. `migrate deploy` was not executed (not executed in this validation). Lines marked **(verify)** were not confirmed.

## Migration commands, by what they can destroy

| command | where it may run | what it does (v7) |
|---|---|---|
| `migrate dev` | your own machine only | development only, uses a shadow database; can prompt to reset the database when it detects drift; in v7 it no longer runs `generate` or seed scripts (verified; executed: no client generated, the configured seed did not run). Never against a shared database: decline any reset prompt and report |
| `migrate dev --create-only` | your machine | writes the migration file without applying it, so you can hand-edit the SQL |
| `migrate deploy` | any environment, **with a grant** when the target is shared | applies pending migrations; no drift check, no reset, no shadow database (verified). Running it against staging or production is a deploy action |
| `migrate reset` | a database the card names disposable, with the user's rule covering it | drops the database or schema and re-applies everything; development only (verified). The documentation describes guardrails that block an agent from running it with the force flag without consent (verified) |
| `db push` with data-loss or reset flags | never without an explicit grant naming the flag | pushes the schema without a migration file; the flags accept data loss or reset the database (verified) |
| `migrate resolve --rolled-back <name>` | any | **records** a failed migration as rolled back in Prisma's bookkeeping; it does not run or revert SQL, and works only on a failed migration (verified; executed: on an applied one it fails with `P3012`). It is not a rollback |
| `migrate diff` | any, read-only | compares two schema sources; v7 removed `--shadow-database-url` and reads the URL from `prisma.config.ts` through `--from-config-datasource` / `--to-config-datasource` (verified; executed: `--shadow-database-url` is rejected) |

**There are no automatic down migrations.** A rollback is a new forward migration, or a hand-written down script you have run on a copy. Treat any deployment guide that lists `migrate resolve --rolled-back` as a rollback step as wrong.

**Hand-edited SQL.** Use `--create-only`, edit, then apply. `CREATE INDEX CONCURRENTLY` cannot run in a transaction block. Executed with 7.10.1 on PostgreSQL 16: a file holding an `ADD COLUMN` and a `CREATE INDEX CONCURRENTLY` applied through `migrate dev` without error; still keep the concurrent statement alone in its own migration, and test it through `migrate deploy` on a copy before relying on it. **Executed trap:** the next `migrate dev` generated `DROP INDEX` for that hand-made index, because the schema did not declare it. Declare every hand-made index in `schema.prisma` (`@@index`) or it is dropped as drift.

**Never edit an applied migration.** Add a new migration instead. Executed with 7.10.1: after appending one comment to an applied file, `migrate status` still said "Database schema is up to date!", while `migrate dev` said the migration "was modified after it was applied" and asked to reset the schema. So the mismatch surfaces in development, as a reset prompt, not as an error elsewhere. (The ECC source's `P3006` did not appear; it is not the checksum error.)

## Client traps

- `updateMany` and `deleteMany` return `{ count }`, not rows (verified, executed). `updateManyAndReturn` and `createManyAndReturn` exist for PostgreSQL, CockroachDB and SQLite; the order of rows from `createManyAndReturn` is not guaranteed (verified).
- `deleteMany({})` deletes every row (verified; executed: count 2, 0 left). Review every `deleteMany` for a `where` that cannot be empty.
- Interactive `$transaction`: defaults `maxWait` 2000 ms and `timeout` 5000 ms in v7; the docs say long transactions hurt performance and cause deadlocks, and to keep network requests and slow queries out (verified). Executed: a 6-second callback with the defaults failed with `P2028`. Inside the callback use only the `tx` client.
- `findUnique` accepts non-unique fields alongside a unique one (the v7 reference says the unique-where type "exposes all fields", verified; executed: `findUnique({ where: { id, name } })` type-checks and returns null when `name` does not match). The ECC claim that `findUnique({ where: { id, deletedAt: null } })` breaks the type is outdated.
- `@updatedAt` is implemented in the client, not the database (verified), so raw SQL never sets it (executed: `$executeRaw` UPDATE left it unchanged). Executed with 7.10.1: `updateMany` DID advance `@updatedAt`; the ECC claim that it does not is wrong for this version.
- Raw SQL: the tagged-template form (`` $queryRaw`SELECT ... WHERE id = ${id}` ``) sends parameters; `$queryRawUnsafe` with interpolated input is SQL injection.
- Translate known error codes at the service boundary (executed with 7.10.1: unique violation `P2002`, update of a missing record `P2025`, foreign key violation `P2003`). Never pass raw messages to API clients.
- Return mapped response objects, never raw entities: a raw entity leaks every column added later.

## Connections and generated client

- v7 uses driver adapters; pool size and timeouts are set on the driver's pool, and the v6-to-v7 table maps `connection_limit` to the `pg` pool's `max` (default 10) and `pool_timeout` to `connectionTimeoutMillis` (verified: connection-pool page, v7).
- The `prisma-client` generator writes to a configured output path; import from there, not from a fixed package path (executed: `generator client { provider = "prisma-client" output = "../generated" }`, imported from `./generated/client`).
- Datasource URL lives in `prisma.config.ts` in v7 (the CLI page refers to it, verified for `migrate diff`).

## Patterns

- **Optimistic concurrency:** `updateMany({ where: { id, version }, data: { ..., version: { increment: 1 } } })`; `count === 0` means someone else changed it: return a conflict, never retry blindly.
- **Guarded state transition:** include the expected current state in `where` and check `count`, so two concurrent approvals cannot both succeed.
- **N+1:** a query inside a loop over rows; load the relation in one query (`include` or `in` filter) and measure both forms on large one-to-many sets.
