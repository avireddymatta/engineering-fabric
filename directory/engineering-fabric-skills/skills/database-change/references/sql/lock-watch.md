# lock-watch

From the full edition's SQL scripts, shipped here as text. Run it only against a disposable database.

```sql
-- Who is waiting on whom, right now. Read-only. PostgreSQL 9.6+ (pg_blocking_pids).
-- Run in a second session while a migration runs on a disposable or granted target.
-- Without superuser or pg_read_all_stats, other roles' query text shows as
-- <insufficient privilege>.
-- Executed 2026-12-20 (first version on PostgreSQL 17, this version on 16): a transaction holding ACCESS SHARE, an
-- ALTER TABLE queued behind it, and a plain SELECT queued behind the ALTER. Both waits were
-- listed, the SELECT's blocker shown as the waiting ALTER (a "soft block").
-- pg_blocking_pids reports a prepared transaction as pid 0 and may repeat a pid under
-- parallel query (https://www.postgresql.org/docs/current/functions-info.html), hence the
-- DISTINCT and the LEFT JOIN.
SELECT DISTINCT
    w.pid                               AS waiting_pid,
    w.wait_event_type,
    now() - w.query_start               AS waiting_for,
    left(w.query, 80)                   AS waiting_query,
    bp.pid                              AS blocking_pid,   -- 0 = a prepared transaction
    b.state                             AS blocking_state,
    now() - b.xact_start                AS blocking_xact_age,
    left(b.query, 80)                   AS blocking_query
FROM pg_stat_activity w
JOIN LATERAL unnest(pg_blocking_pids(w.pid)) AS bp(pid) ON true
LEFT JOIN pg_stat_activity b ON b.pid = bp.pid
ORDER BY waiting_for DESC NULLS LAST;
```
