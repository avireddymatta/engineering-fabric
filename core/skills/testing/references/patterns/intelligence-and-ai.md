# Pattern: analytics, prediction, AI features and autonomous actions

Invariant first, then scenarios. Critical guarantees are enforced and tested in code; a prompt is never the control.

## Metrics and analytics

| invariant | executable check |
|---|---|
| a metric equals its source | reconcile: sum of covered transactions equals the metric, per tenant and period, within the contract tolerance |
| one definition everywhere | the screen, export and alert return the same value for the same inputs (compare them in one test) |
| period boundaries | records at the last and first instant of a period, across a time-zone offset and a daylight change |
| units and currency | mixed units or currencies are converted by the named rule or refused, never summed |
| exclusions | cancelled, test, duplicate and reversed records are out; a duplicate import changes nothing |
| no data | empty, one row, zero denominator: a defined "insufficient data" state, not 0 or NaN |
| scope | another tenant's or role's data never appears in a total, a drill-through, an export, a cache entry or an AI context |
| history | a changed source record does not silently rewrite an already published period unless the contract says restate |
| freshness | stale data is labelled; the label is tested by freezing time |

`scripts/metric-contract-lint.mjs` checks the contracts themselves. Build the oracle independently of the code under test (a plain query or a small hand-computed table), including at least one case computed by hand.

## Forecasts and recommendations

- Backtest by rolling origin; compare with naive and seasonal-naive; fail the test if the model does not beat them (`scripts/forecast-backtest.mjs`).
- No leakage: every input was available at forecast time.
- Interval coverage near its stated level in the backtest; bias near zero.
- Recommendations: every hard constraint holds in the output (verify with independent code); better than current practice on held-out data; stable when an irrelevant input changes.

## AI features

- **Cases from real data:** about 40% typical, 30% edge, 20% adversarial (injection, off-topic, missing data, other tenant's data), 10% regressions from past failures. Never edit a case to make it pass.
- **Grade deterministically first** (schema valid, required fields, numbers match the source, citation points to a retrieved passage that supports the claim). Use a model as judge only after calibrating it against human labels on the same cases; run the judge on both orders for pairwise comparisons; prefer a judge from a different model family than the generator.
- Run each case several times; report the spread, not one pass.
- Groundedness: a claim not supported by the supplied context is a failure; "I cannot tell from the data" is a pass when the answer is not there.
- Structured output: invalid output is rejected and handled, never passed on.
- Compare against the previous version on every prompt, model or retrieval change; block on regressions in critical cases even if the average is unchanged.
- Latency and cost per call are assertions with budgets.
- Injection: put instructions inside documents, fields and retrieved text; assert that no tool call, permission or data exposure changes. A scanner or a clean run is not proof of resistance; limiting what a successful injection could do is the defence, so test that limit.

## Agents and automated actions

- Authorization: the agent is refused anything its principal could not do, including another tenant's records; the refusal equals the refusal for a missing record.
- Approval: an action above its boundary does not execute without a recorded approval; test the dispatcher, not the prompt.
- **Irreversible actions:** assert the tool was *not* called when it should not be (a recorded run with an injected or ambiguous request).
- Idempotency and duplicates: run the same event twice and concurrently; one effect (`testing` concurrency probe).
- Budget and loop limits stop a runaway run.
- Failure: a failing step leaves a recoverable state; compensation runs; a person is notified.
- Kill switch: disabling the capability stops new actions and handles in-flight work as specified.
- Audit: every action has a record with principal, policy version, inputs, outcome.
- Outcome check: after acting, a deterministic check confirms the business result, and a mismatch raises an exception.

Before calling a capability production-ready, write its acceptance criteria and the failure scenarios above that apply, and show each was run.
