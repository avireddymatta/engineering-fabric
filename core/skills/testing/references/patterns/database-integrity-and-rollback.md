# Database integrity, partial failure and rollback

Read when a change adds or alters a table, constraint, transaction boundary, migration or a multi-row write.

**Invariant.** The database refuses every row that breaks a stated rule, whichever writer sends it; a business operation commits fully or not at all; a migration applies to a copy of realistic data and its stated rollback restores a working state.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| insert a row breaking each rule (null in a required column, duplicate in a scoped unique, dangling reference, out-of-range value) directly, bypassing the application | refused by the database | the rule exists only in application code |
| scoped uniqueness: same code in t1 and t2 | both allowed; a second in t1 refused | unique on the code alone, or no tenant key in it |
| soft-deleted row, then a new row with the same unique value | allowed, if that is the rule | full unique index blocks re-creation |
| failure injected after the first of several writes in one operation | no rows from the operation remain | writes on separate connections or autocommit |
| an external call inside the transaction times out | transaction rolled back, or the call moved to an outbox | network call holding a transaction and locks |
| delete a parent with children | the chosen behaviour (refuse, cascade, null) happens | default behaviour nobody chose |
| migration forward on a copy with realistic data (nulls, duplicates, long values) | succeeds; row counts and checksums match expectations | migration tested only on an empty database |
| the rollback path on the same copy | the previous application version works against it | "down" migration never run, or data lost by it |

## Check skeleton

```
for rule in constraints: assert raw_insert(violating_row(rule)) raises constraint error
in a test transaction: op_with_fault_after(write_1) -> assert count(rows_of_op) == 0
copy = restore(snapshot or seeded realistic data) in a disposable database
apply(migration, copy); assert invariants(copy); apply(rollback, copy); run previous version's smoke checks
```

Constraint checks run in the project's test runner against a real database of the same engine; an in-memory substitute of another engine does not prove a constraint.

## False passes

- Testing the constraint through the application, which validates first: the database rule is never reached.
- Migration run on an empty or freshly seeded database only.
- "Rollback" asserted by reading the down script.
- Fault injection that throws before the first write, so nothing was ever at risk.

## Checklist

- [ ] Each new invariant has a constraint, proven by a raw write that it refuses.
- [ ] Each multi-write operation has one fault-injection test.
- [ ] Migration and its rollback ran on a disposable copy with realistic data; never on a shared or production database without a grant.
- [ ] Lock and duration risk of the migration checked for the engine.

Deeper: the `database-change` skill: `references/integrity-and-concurrency.md`, `references/expand-contract.md`, and its engine references.
