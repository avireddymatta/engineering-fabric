# unindexed-foreign-keys

From the full edition's SQL scripts, shipped here as text. Run it only against a disposable database.

```sql
-- Foreign keys whose referencing columns are not the LEADING KEY columns of any valid,
-- non-partial btree or hash index. Read-only. PostgreSQL 11+ (pg_index.indnkeyatts).
-- Run: psql -X -v ON_ERROR_STOP=1 -f unindexed-foreign-keys.sql
-- Executed 2026-12-20 on PostgreSQL 17.10 and 16.14 against a 17-case fixture (no index, FK as
-- the second index column, composite FK with reversed / partial / wider / INCLUDE
-- indexes, partial, expression, invalid, BRIN, hash, UNIQUE, partitioned): every case
-- came out as expected. Before trusting an empty result on your database, prove it
-- reports one known unindexed foreign key.
-- partial_candidates: a partial index that would otherwise cover the FK. Such an index
-- covers it only if its predicate holds for every non-NULL key (e.g. WHERE fk IS NOT NULL);
-- review those by hand. A partitioned table is listed once for the parent and once per
-- partition, because each carries its own constraint row.
SELECT
    c.conrelid::regclass            AS table_name,
    c.conname                       AS constraint_name,
    pg_get_constraintdef(c.oid)     AS definition,
    (SELECT string_agg(i.indexrelid::regclass::text, ', ')
       FROM pg_index i
      WHERE i.indrelid = c.conrelid AND i.indisvalid AND i.indpred IS NOT NULL
        AND i.indnkeyatts >= cardinality(c.conkey)
        AND (i.indkey::int2[])[0:cardinality(c.conkey) - 1] @> c.conkey
        AND (i.indkey::int2[])[0:cardinality(c.conkey) - 1] <@ c.conkey
    )                               AS partial_candidates
FROM pg_constraint c
WHERE c.contype = 'f'
  AND NOT EXISTS (
      SELECT 1
      FROM pg_index i
      JOIN pg_class ic ON ic.oid = i.indexrelid
      JOIN pg_am am ON am.oid = ic.relam
      WHERE i.indrelid = c.conrelid
        AND i.indisvalid
        AND i.indpred IS NULL                               -- partial indexes: see above
        AND am.amname IN ('btree', 'hash')                  -- BRIN/GIN/GiST give no point lookup here
        AND i.indnkeyatts >= cardinality(c.conkey)          -- INCLUDE columns are not keys
        -- the first N key columns (int2vector is 0-based) must be exactly the FK columns
        AND (i.indkey::int2[])[0:cardinality(c.conkey) - 1] @> c.conkey
        AND (i.indkey::int2[])[0:cardinality(c.conkey) - 1] <@ c.conkey
  )
ORDER BY 1, 2;
```
