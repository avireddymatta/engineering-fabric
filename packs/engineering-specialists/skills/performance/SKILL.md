---
name: performance
description: "Use when something is or may be slow or heavy: a page, query, endpoint, job, bundle or render; when a change adds a query per row, a large list, a cache or a hot loop; or when a budget is set or breached. Measure first, change one thing, keep or revert by the numbers, guard against regression. Not for schema migrations (the database-change skill) or capacity and rollout planning (the release-and-operations skill)."
---

# Performance: measure, change one thing, keep it only if the numbers say so

Axis gate: skip when no one has observed or measured slowness and the change adds no query per item, no unbounded list or loop, no cache and no new payload on a hot path. Optimising without a measurement is not this skill; it is a guess, and the answer is no.
Mode: worker if this arrived as a brief. Then you measure and change only what the brief names, record every attempt including reverted ones, and run only short, local measurements; load tests and anything against a shared environment are the lead's.

## 1. State the problem as a number

"Slow" is not a target. Write: the operation, the metric (p95 latency, time to first render, rows read, bundle bytes, memory), the current value, the target or budget, and the load it holds at (data size, concurrency, device). The card or the user sets budgets; where none exists, propose one and say it is a proposal. Defaults: `references/measurement.md`.

## 2. Measure before touching anything

- Reproduce on realistic data volume. A query that is fast on 50 rows says nothing about 5 million.
- Profile to find where the time goes: query plans, a CPU profile, a flame graph, the browser's performance panel, the network waterfall. Do not guess the hot spot from reading code.
- Run enough repetitions to know the noise. A change smaller than the run-to-run variance is not a result.
- Record the baseline with its method, so the after-measurement repeats it exactly.

## 3. Change one thing, then keep or revert

One change per measurement. After it:

| result | action |
|---|---|
| better beyond the noise, behaviour unchanged | keep; record the numbers |
| neutral (within noise) | **revert**: a neutral change is complexity with no benefit |
| worse, or correctness changed | revert |

Keep a short ledger of attempts: what, before, after, kept or reverted. It stops the next person retrying what failed. Correctness gates everything: a faster wrong answer is a regression. Format: `references/measurement.md`.

## 4. Where the time usually is

Check these first, in roughly this order of payoff:

- **Queries**: a query per row (N+1), a missing or unusable index, reading columns or rows nobody shows, an unbounded list, a count on a huge table, a transaction held open across slow work. `references/backend-and-queries.md`.
- **Network and payloads**: serial requests that could be one, over-fetching, no compression, no caching of immutable assets.
- **Connections and pools**: pool exhaustion looks like random slowness under load; instances times pool size must stay under the database's connection limit.
- **Algorithms**: repeated linear scans (quadratic loops), work redone per request that could be computed once, lists that only grow.
- **Frontend**: large bundles, render-blocking resources, layout shift, long tasks blocking input, re-rendering large lists, images without sizes. `references/frontend.md`.

Caches come after the cause is understood, not before. A cache keys on everything that changes the answer, tenant and viewer included; never caches errors; has a defined invalidation; and protects against a stampede when an entry expires.

## 5. Guard against regression

A fix that nothing protects comes back. Add the cheapest guard that would catch it: a test asserting the query count for an operation, a bundle size budget in the build, a benchmark with a threshold the card's checks run, or a performance budget in the end-to-end suite. Thresholds come from the measured value plus headroom, not from a round number.

## 6. Do not

- Optimise code no measurement points at.
- Trade correctness, readability or security for a gain inside the noise.
- Claim a speed-up from one run, a developer laptop for a mobile target, or an empty database.
- Add a cache to hide an N+1 or a missing index.
- Run load tests or profilers against shared or production systems without a grant naming the target.

## Lead vs worker

| lead | worker |
|---|---|
| Sets or proposes the budget; decides what to measure and on which data | Measures and changes only what the brief names |
| Runs load tests and long benchmarks on an environment it may use | Runs short local measurements in the foreground |
| Decides keep or revert when results are borderline | Reports every attempt, including reverted ones, with numbers |

## Done means

- [ ] Problem stated as metric, current value, target and load.
- [ ] Baseline measured with a written method and repetition count; noise known.
- [ ] Each change measured alone; kept only when better beyond the noise; the attempt ledger is in the report.
- [ ] Behaviour unchanged: the relevant tests pass after the change.
- [ ] A regression guard exists and was seen to fail on the old code or a deliberately slowed variant.
- [ ] What was not measured at realistic volume or on the target device is listed under Not run.
