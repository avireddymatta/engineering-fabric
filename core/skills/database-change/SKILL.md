---
name: database-change
description: Use when a change alters a database schema, writes a migration, adds an index or constraint, rewrites stored data, or changes a seed or setup script. Not for reading data.
---

# Database change: existing rows, locks, way back

Write these three lines in the migration or beside it, before the change:

1. **Existing rows:** what happens to nulls, defaults and duplicates already there. Before making anything unique or stricter, find the rows that break the rule and say how each is handled; never delete them silently.
2. **Locks:** what blocks reads or writes on a live table, and how that is avoided or why it is acceptable.
3. **Way back:** the undo step, or "cannot be undone" with what is lost.

Then:
- Add a new migration; never edit one that has been applied.
- Read the finished migration against the code: every table, column and constraint the code uses is created there. Do not say it is until you have looked.
- Update every reader and writer of the changed column.
- Retiring a required column: make it nullable, or give it a default, before the code stops writing it; otherwise every insert fails. Drop it last, alone.
- A seed or setup step will run again on a system in use, and "idempotent" is not enough. If a person may have changed or removed a value since, create it only when it was never there and do not update it; rights above all. Test: change and remove rows, run it again, compare.
- Prove it on a throwaway database. Without one, finish and connect the change anyway and mark it unproven. Never run it against a shared or live database without permission.

Large backfills, replication or a rename in steps: open `references/full-guide.md` with the file-reading tool.
