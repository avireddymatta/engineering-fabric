# Metric contracts and semantic modelling

Define a metric once, in one place, before anyone calculates it. Screens, exports, alerts, forecasts and AI answers all read that one definition. Two numbers for the same name is a defect.

## Contract fields (template: `templates/metric-contract.md`; check: `scripts/metric-contract-lint.mjs`)

| field | answers |
|---|---|
| id, name | a stable key and the label users see |
| business definition | one sentence a user would agree with |
| decision it serves | the question and action from the decision map |
| formula | exact calculation, numerator and denominator spelled out |
| source of truth | the authoritative tables or events; never a prior aggregate |
| grain and dimensions | one row per what; which breakdowns are allowed |
| time rule | which date counts (event, posted, approved), period boundaries, time zone, late-arriving data |
| unit and currency | unit, scale, rounding, currency and rate date if converted |
| inclusions, exclusions | cancelled, test, internal, duplicate, reversed records |
| edge cases | zero denominator, no data, partial period, negative values |
| freshness | how stale it may be and how that is shown |
| access | who may see it and at what level of detail; tenant scope |
| owner | the business person who rules on the definition |
| target and thresholds | configurable per client; default and where it is stored |
| reconciliation | the transaction-level total it must equal, and the tolerance |

## Rules

- Ratios store numerator and denominator, not just the ratio, so periods add up and drill-down works.
- Money is whole minor units plus a currency code; conversions name the rate and its date.
- Count what the process states define: "completed" means a defined state, not a guess.
- Never compute a metric differently in the UI, the export and the alert. One query, view or function; callers reuse it.
- A metric that can legitimately differ per client has a base definition and named, configurable variants. Do not fork silently.
- A change to a definition is a versioned change: say what the history now means (restated or not).
- Insufficient data is a state shown to the user ("needs 14 days of history"), not a zero.

## Semantic layer, only when justified

One query function or view per metric is enough for a small application. Add a semantic layer (a modelled set of entities, dimensions and measures served from one place) when several consumers (screens, exports, an assistant, an external BI tool) must agree or when users need to slice by many dimensions. Established analytics-engineering practice for this: keep entities, dimensions and measures declared once, test them, document them, and have every consumer query the declaration instead of raw tables.
