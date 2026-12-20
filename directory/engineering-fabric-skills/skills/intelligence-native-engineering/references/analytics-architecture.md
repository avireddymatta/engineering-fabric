# Analytics architecture and data readiness

Design the data for tomorrow's question while building today's transaction. Do not build the platform in advance.

## Readiness checklist (answer from evidence)

- **History:** is each fact kept over time, or overwritten? State changes, prices, assignments, statuses, quantities: if a trend or forecast would need yesterday's value, store events or effective-dated rows from now on.
- **Events:** are business events (submitted, approved, shipped, paid) recorded with actor, time and prior state? Reliable events are what monitoring, process analysis and agents run on.
- **Grain and keys:** one row per what? Stable ids across modules so cross-module questions can join.
- **Time:** store instants in UTC with the business time zone; define period boundaries per metric; keep both event time and recorded time.
- **Units and money:** unit, currency and rounding stored with the value.
- **Quality:** completeness, duplicates, orphan references, impossible values; measure them, show them where they affect a metric.
- **Lineage and freshness:** where each number comes from and how old it is.
- **Tenant and role scope:** analytical queries carry the same scope as transactional ones, including exports, caches and AI context.
- **Outcome capture:** for any recommendation or prediction, record what was suggested, what was done and what happened, so quality can be measured later.
- **Retention and privacy:** what must be kept, what must be deleted, what is personal.

## Infrastructure ladder: climb only when a measured need appears

1. Direct query on transactional tables with the right indexes.
2. A database view or query function per metric.
3. Summary or read-model tables updated by the application or a job; materialized views.
4. Pre-aggregated daily snapshots (also the way to keep "as it was" history).
5. A separate analytical store or warehouse, fed from events or change data.
6. Specialised stores (stream processing, vector index, graph) for a demonstrated workload.

Each step costs operations and consistency work. State the workload, the data volume and the latency that forced the step. "Might need it later" is not a reason; keeping the history needed to build it later is.

## Reconciliation

Every summary must be reconcilable with its source transactions. Provide the check: sum of the rows the metric covers equals the transaction total, within the contract's tolerance, per tenant and per period. Run it in tests and on a schedule for derived tables.

## Performance

Measure the real query on realistic volume (`performance`, `database-change`) before adding structure. Cache with the same scope rules as the data; an unscoped cache is a leak.
