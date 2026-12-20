# Predictive, diagnostic and prescriptive work

Method notes restated from established practice (sources in `../SOURCES.md`). Pick only what the decision needs.

## Diagnostic: explain a change

1. Rule out data problems first: definition change, tracking change, late data, duplicates, a broken source.
2. Localise: which segment, period, step moved.
3. Split the movement exactly into **mix** (the makeup changed) and **rate** (the value within segments changed). Sum of parts equals the total change.
4. Line up the timeline against a change ledger (releases, price changes, policy, staffing).
5. Rank hypotheses, each with a testable implication; test the cheapest first.

## Causal wording, by the evidence you have

| evidence | wording it earns |
|---|---|
| randomized experiment, checks passed | "caused", "increased by" |
| quasi-experiment with its assumption tested (difference-in-differences, synthetic control, discontinuity) | "we estimate the change caused", assumption named |
| adjusted observational comparison | "is associated with, after adjusting for X; unmeasured differences may explain part" |
| raw correlation or before/after with no control | "coincided with" |

Before any causal claim write three lines: the treatment (what, for whom, when), the counterfactual (what stands in for "no change"), the identifying assumption. If the third cannot be written, the analysis is descriptive. Do not adjust for a variable caused by the treatment (mediator) or by both treatment and outcome (collider). A change that reached everyone at once with no comparison is the weakest case; say so.

## Experiments

Decide the single primary metric, guardrail metrics, minimum detectable effect, sample size and the stopping rule before starting. Check the split ratio matches the design (sample-ratio mismatch) before reading results. Correct for many comparisons. Report the effect with an interval, in business units.

## Forecasting

- A forecast (what we expect, with a range) is not a target (what we want) and not a plan (what we do). Keep them in separate columns.
- Baselines first: previous value, same period last season, average drift. A model that does not beat the seasonal baseline in a backtest is not used.
- Backtest by rolling origin at the horizon the decision uses. No random splits. Use only inputs known at forecast time.
- Report error in units (MAE) or a ratio of sums (WAPE), plus bias. Avoid percentage error where actuals approach zero.
- Give intervals and check them: an 80% interval should contain about 80% of actuals in the backtest. Widen with horizon.
- Mind structural breaks, hierarchies that must add up, and intermittent demand.
- After release, track realized error and bias per period; set a retraining or retirement trigger.
- Check with a rolling-origin backtest written in the project's tests (baselines, bias, leakage, sample size).

## Anomaly and exception detection

Start with a rule or a robust statistic over a seasonal baseline; add a model only if rules miss what matters. Measure false alarms: an alert nobody trusts is worse than none. Every alert states the metric, the expected range, the observed value and the first place to look.

## Prescriptive: recommendations and optimization

- Write the decision, the options, the objective, the hard constraints and the soft preferences before choosing a method.
- Rules or scoring suffice when options are few. Use mathematical optimization (linear, integer, constraint programming) when many choices share limited resources: allocation, scheduling, routing, inventory. A solver library beats a hand-rolled search; verify the library and version with `research-and-sources`.
- Validate: the solution satisfies every hard constraint (check it with independent code), beats the current practice on the same data, and responds sensibly when inputs change.
- Present the recommended action with its alternatives, the trade-off and the assumptions; the human or the policy decides.
- Record recommendation, decision and outcome to learn from.

## Privacy and fairness

Use the minimum data for the purpose; suppress small cells in aggregates; do not infer sensitive attributes; check that a model does not use a proxy for a protected attribute where that matters. Escalate legal questions to the user; this skill is not legal advice.
