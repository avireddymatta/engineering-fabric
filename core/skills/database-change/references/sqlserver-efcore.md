# SQL Server and EF Core: migration facts

Version line: lines marked **(verified)** were read in Microsoft Learn on 2026-12-20: `sql/t-sql/statements/alter-table-transact-sql`, `sql/sql-server/editions-and-components-of-sql-server-2022`, `sql/relational-databases/system-catalog-views/sys-check-constraints-transact-sql`, `sql/relational-databases/sql-server-transaction-locking-and-row-versioning-guide`, `ef/core/managing-schemas/migrations/managing`, `ef/core/managing-schemas/migrations/applying`, `ef/core/saving/execute-insert-update-delete` (EF pages current to EF Core 11). Lines marked **(unverified)** were not confirmed against an official page in that session. Nothing here was executed: no SQL Server or .NET project was used.

## SQL Server

- **Schema locks.** `ALTER TABLE` takes a schema-modify (Sch-M) lock; online index operations take a short one at the end (verified). It queues behind running queries and blocks those after it, as in PostgreSQL. `WAIT_AT_LOW_PRIORITY` applies from SQL Server 2014 and in Azure SQL Database, not with online `ALTER COLUMN` (verified). Set `SET LOCK_TIMEOUT <ms>` in the migration session (unverified: syntax page not read).
- **Adding a NOT NULL column with a default.** Metadata-only (online) on **Enterprise edition, SQL Server 2012 and later**, when the default is a runtime constant (for example `GETUTCDATE()`). A non-constant default such as `NEWID()` runs offline under Sch-M; LOB types (`varchar(max)`, `xml` and others) and a row over 8,060 bytes are added offline; other editions can take long and log heavily (verified).
- **Online index operations.** In SQL Server 2022, online index create and rebuild, resumable online index rebuilds, resumable online `ADD CONSTRAINT` and online schema change are **Enterprise only** (Developer and Evaluation match Enterprise) (verified). Without them an index build blocks writes. Online `ALTER COLUMN` applies from SQL Server 2016 and in Azure SQL Database, with restrictions listed on the ALTER TABLE page (verified).
- **Untrusted constraints.** The optimizer ignores constraints added `WITH NOCHECK` until re-enabled with `WITH CHECK CHECK CONSTRAINT` (verified). `sys.check_constraints.is_not_trusted = 1` means "not verified by the system for all rows" (verified); confirm 0 after re-validation.
- **Concurrency.** `READ_COMMITTED_SNAPSHOT` is a database option: ON (the Azure SQL Database default) makes read committed use row versions, so readers and writers stop blocking each other; OFF is the SQL Server default (verified). Treat switching it as a migration with its own test plan. `rowversion` for optimistic concurrency (unverified in this session).
- **Batches.** Lock escalation goes from row or key locks straight to a table lock, triggered at about 5,000 locks by one statement on one table or index; Microsoft's own advice is to break large operations into smaller batches (verified).

## EF Core

- **Generated migrations need reading.** Renaming a property makes EF Core generate `DropColumn` plus `AddColumn`, which loses the data; replace it with `RenameColumn`. Scaffolding warns when an operation may lose data (verified). Read every generated `Up` for drops and type changes.
- **`Down` exists but is untested.** Microsoft says to implement `Down` only when the original values can be rebuilt safely, otherwise fail explicitly and restore from backup (verified). A generated `Down` is a claim until run on a copy with data.
- **Review the SQL, not the C#.** `dotnet ef migrations script --idempotent` produces a script that checks the history table and applies only missing migrations; SQLite does not support it (verified). Scripts are Microsoft's recommendation when SQL must be reviewed; bundles for automated deployment (verified).
- **Applying at start-up.** EF Core 9 and later take a database-wide lock in `Migrate`/`MigrateAsync`, `database update` and bundles (not SQL scripts); before 9, several instances could race and fail or corrupt data. A separate migration step is still preferred when review, least privilege or high availability matter (verified). From EF Core 9, `Migrate` throws when the model has changes with no migration (verified).
- **Transactions.** Most migrations run in their own transaction; `migrationBuilder.Sql(..., suppressTransaction: true)` opts out for statements that cannot run in one. EF Core 9 spanned all pending migrations with one transaction; EF Core 10 reverted that (verified).
- **Custom SQL and data.** `migrationBuilder.Sql` for values computed from existing data; `InsertData`/`UpdateData`/`DeleteData` for fixed rows (verified). Long data changes belong in a separate, batched job.
- **Seeding.** EF Core 9 added `UseSeeding` / `UseAsyncSeeding`, run by bundles, the CLI tools and runtime migration, not by SQL scripts (verified). Model-managed seed data (`HasData`) becomes part of migrations (unverified in this session).
- **Concurrency tokens** turn a lost update into a concurrency exception: catch it and return a conflict (unverified in this session for the exception name).
- **Set-based updates.** `ExecuteUpdate` and `ExecuteDelete` "have no interaction" with the change tracker, apply no automatic concurrency control, start no implicit transaction, and return the affected row count (verified). Logic attached to `SaveChanges` does not see them.

## The same rules apply

Expand/contract, separate backfills, a classified rollback, proof on a disposable copy, and explicit grants for destructive or shared-environment steps (`../SKILL.md`).
