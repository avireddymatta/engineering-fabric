# Backend and query performance

## Reading a query plan

Run the engine's "explain with actual execution" on realistic data (in PostgreSQL, `EXPLAIN (ANALYZE, BUFFERS)`; it executes the statement, so wrap writes in `BEGIN; ... ROLLBACK;`, on a disposable copy; verified 2026-12-20 against https://www.postgresql.org/docs/current/sql-explain.html, PostgreSQL 19, where buffer counts are included by default with `ANALYZE`). Look for:

| sign | meaning | usual fix |
|---|---|---|
| sequential or full scan on a large table with a selective filter | no usable index | an index whose leading columns match the filter's equality columns, then range or sort columns |
| estimated rows far from actual rows | stale or missing statistics, or correlated columns | refresh statistics (`ANALYZE`); extended statistics for correlated columns (verify for your engine) |
| an explicit sort node on a large input feeding a limit | the index does not deliver the order | index matching filter plus order |
| nested loop with a large outer side | a join that should hash or merge, or a missing index on the inner side | index the join key; check estimates |
| many buffers read for few rows returned | reading wide rows or scattered pages | select fewer columns; covering index |

Index the foreign keys you join or delete through. Every index slows writes and costs space: add one for a measured query, not speculatively. Composite index order: equality columns first, then range, then sort.

## N+1 and its relatives

- **A query inside a loop over rows** is the most common backend performance defect. Load the related rows in one query (a join, an `IN` list, the ORM's include) and group in memory.
- **Parallel per-item queries are still N queries**: firing them concurrently hides the latency on a quiet system and exhausts the pool under load. Batch them instead.
- **Counting inside a loop**, or computing an aggregate per row in application code that one grouped query returns.
- Guard: a test asserting the number of queries for an operation over 1 and over 20 items is the same.

## Lists and pagination

- Every list is bounded. Keyset (cursor) pagination for deep or large sets; offset pagination costs grow with the offset.
- The ordering ends in a unique key, or pages repeat and skip rows.
- Exact totals on large tables are expensive; estimate or omit when the screen does not need them.

## Connections

- Pool exhaustion shows as rising latency and timeouts on unrelated endpoints under load, with the database itself idle. Check pool wait time.
- Instances times pool size must stay below the database's connection limit, leaving room for migrations and administration. A connection pooler in front of the database changes the arithmetic (and may restrict session features such as prepared statements; verify for your pooler).
- Long transactions hold connections and locks: no network calls inside them.

## Caching

Add a cache only after the cause is understood and the data tolerates staleness.

- **Key** on everything that changes the answer: tenant, viewer or role, locale, query parameters, version.
- **Invalidate** on write, or accept a short time-to-live stated in the design.
- **Stampede**: when a hot entry expires, let one request recompute while others wait or serve stale.
- **Never cache errors**; cache "not found" only with a short time-to-live.
- **HTTP caching**: `public` lets caches, shared ones included (proxies, CDNs), store a response they would otherwise not store, such as one to a request with credentials; never use it for per-user or per-tenant API responses. Use `private` (no shared cache may store it) or `no-store` (no cache may) there (verified 2026-12-20 against RFC 9111 sections 5.2.2.5, 5.2.2.7 and 5.2.2.9, https://www.rfc-editor.org/rfc/rfc9111.html). Long-lived `immutable` caching for fingerprinted static assets (the `immutable` directive is not in RFC 9111; its source was not checked in this pass: unverified).

## Work off the request path

Slow, retryable work (exports, emails, imports, recalculations) moves to a job: the request records the intent and returns 202 with a status resource. The job is idempotent and resumable.

## Scale failures to look for in review

State the load assumed, then look for: check-then-write races that grow with concurrency; per-process state that must be shared once there are two instances (in-memory caches, rate limiters, job queues, sessions); a query per item; quadratic loops; lists, tables and logs that only grow, with no retention. Each finding names the concrete case: "at 10,000 rows this loop runs 50 million comparisons".
