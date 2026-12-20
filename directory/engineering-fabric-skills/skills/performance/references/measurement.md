# Measurement, budgets and the attempt ledger

## Measuring honestly

- **Percentiles, not averages.** Report p50 and p95 (p99 for high-traffic paths). An average hides the users who wait.
- **Repetitions.** At least five runs of each variant, interleaved (A, B, A, B) where possible to cancel drift. Report the spread. A difference smaller than the spread is noise.
- **Warm and cold** are different measurements; say which.
- **Same conditions** before and after: data volume, cache state, build mode (production builds only for frontend timings), device or throttling profile, concurrency.
- **Realistic data.** Generate or copy production-sized data for queries and lists; an empty database flatters everything.
- **Measure the user-facing number** as well as the internal one: a 40% faster query inside a page dominated by a slow API call changes nothing a user sees.

## Budgets

Budgets are the project's decision; the card or the user sets them. Proposals when none exist, for typical web applications (state that they are proposals):

| area | proposal |
|---|---|
| API read endpoint | p95 under 300 ms at expected load |
| API write endpoint | p95 under 500 ms |
| list query | bounded page; no query reads more than a few thousand rows to show a page |
| Core Web Vitals (field data, 75th percentile) | LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less (INP replaced FID as a Core Web Vital on 12 March 2024; 75th percentile split by mobile and desktop; verified 2026-12-20 against https://web.dev/articles/vitals and https://web.dev/blog/inp-cwv-march-12) |
| JavaScript per route | a fixed compressed-byte budget enforced in the build; pick it from today's size plus headroom |

Internal tools used on desktop by experts all day can trade first-load time for density and interaction speed; consumer budgets do not transfer as-is. Say which kind of product the budget is for.

## The attempt ledger

One row per attempt, kept in the report (and in the project's notes if the work continues):

| # | change | metric before | metric after | spread | kept? | why |
|---|---|---|---|---|---|---|
| 1 | add composite index (tenant, created) | p95 820 ms | p95 95 ms | ±20 ms | kept | plan switched from scan to index range |
| 2 | memoise row component | 14 ms render | 13.5 ms | ±2 ms | reverted | within noise |

Neutral results are reverted. A reverted attempt still goes in the ledger: it is the evidence that stops someone retrying it.

## Regression guards, cheapest first

1. A test asserting the number of queries an operation issues (catches N+1 directly).
2. A build-time size budget for bundles or assets.
3. A benchmark with a threshold, run by the card's checks, from the measured value plus headroom.
4. An end-to-end timing budget on the critical path, run on stable hardware only; noisy shared runners produce flaky guards.

Prove the guard can fail: run it against the old code or a deliberately slowed variant once.
