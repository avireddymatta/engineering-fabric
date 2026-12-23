# Integrity and concurrency

## Constraints are the last guard

Application code has many writers: requests, jobs, imports, scripts, a future service. Only the database sees all of them.

| invariant | constraint |
|---|---|
| required value | NOT NULL |
| one per scope ("one open report per unit per day", "code unique within a tenant") | UNIQUE over the scope columns, or a partial unique index for "one active" rules |
| reference exists | foreign key, with the delete behaviour chosen on purpose |
| allowed values or ranges | CHECK, or a reference table |
| no overlapping periods | exclusion constraint where the engine has one |

Soft delete interacts with uniqueness: a unique email becomes "unique among rows not deleted", which needs a partial or filtered unique index.

## Isolation and lost updates

PostgreSQL facts in this section verified 2026-12-20 against https://www.postgresql.org/docs/current/transaction-iso.html (version 19): Read Committed is the default; a second `UPDATE` of the same row waits, then re-evaluates its `WHERE` on the committed row; serializable failures return SQLSTATE `40001` and the whole transaction must be retried. Executed on PostgreSQL 16.14: two concurrent `UPDATE ... SET qty = qty - 4 WHERE qty >= 4` on qty 5, and two concurrent guarded `submitted -> approved` updates; in both the second changed 0 rows. For other engines, check their isolation documentation.

The common default isolation (read committed) allows a **lost update**: two requests read the same row, both write, the second silently overwrites the first. Pick one strategy per write path and name it:

| strategy | how | when |
|---|---|---|
| optimistic | a version column or row version; update with `WHERE id = ? AND version = ?`; zero rows changed means conflict, returned to the caller (HTTP 409 or 412) | user edits, approvals, anything with think time between read and write |
| pessimistic | lock the row (`SELECT ... FOR UPDATE`) inside a short transaction | short server-side read-modify-write with no user wait |
| atomic statement | `UPDATE ... SET qty = qty - ? WHERE qty >= ?` | counters, balances, stock |
| unique claim | insert a row whose unique key represents the intent; the loser gets a violation | idempotency keys, "only one run per day" |
| serializable | run at serializable and retry on serialization failure | complex invariants across rows; the retry loop is mandatory |

A check followed by a write ("if not exists then insert") is a race under every strategy except the last two.

## State transitions

A workflow state (draft, submitted, approved) changes only through a guarded update that names the expected current state: `UPDATE ... SET state = 'approved' WHERE id = ? AND state = 'submitted'`, then check the row count. The transition table (from, action, role, to, side effects) is data or one function, not scattered conditionals. Side effects of a transition (notifications, postings) go through an outbox in the same transaction.

## Transactions

- One business operation, one transaction; keep it short.
- No network calls, file uploads or user waits inside it.
- Write order: parent before child; the row that others lock first, first, to avoid deadlocks.
- On error, the whole operation rolls back; never commit half and "fix up later".

## Audit trail

For approval-, money- and compliance-relevant records: who, when, what action, before and after values, in an append-only table written in the same transaction as the change. Telemetry logs are not an audit trail: they are sampled, rotated and not transactional.

## Exact values

- Money and measured quantities: exact decimal types with the precision stated; never floating point. Store the unit, or fix one unit per column and convert at the boundary.
- Time: store instants with a defined zone; derive the business day in the organisation's zone, in one function.

## Tenant scope

Every tenant-owned table carries the tenant key, it leads the relevant indexes, and it is part of tenant-scoped unique constraints. Access checks belong in the security design (the `security` skill); the schema makes them cheap and enforceable.

## Seeds versus migrations

| data | home |
|---|---|
| reference data production needs (units, statuses, roles) | a migration, or the project's declared mechanism; idempotent |
| development, demo and test data | the seed; may be regenerated freely before go-live |
| per-test data | created by the test, cleaned by the test |

A migration never reads seed data. A seed never patches schema.

Test a race by forcing it: pause the first operation between its read and its write, run the second to completion, release the first, then assert the final rows and a clear conflict for the loser. A burst of parallel requests only shows that a race was not seen.
