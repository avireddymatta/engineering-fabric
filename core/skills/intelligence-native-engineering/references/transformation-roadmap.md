# Transforming an existing application (explicit request only)

Read the application before judging it (`discovery.md`). Keep the assessment evidence-based and the roadmap incremental; do not propose a rebuild.

## Assessment (what exists, verified)

1. Business capabilities and workflows. 2. Existing analytics (reports, dashboards, exports, who uses them, what users still do in spreadsheets). 3. Existing automation and AI. 4. Data: history kept or lost, events captured, quality, scope rules. 5. Architecture limits that block analytics (no history, logic in the UI, no stable ids, no events). 6. Question and decision map.

Rate maturity per capability (Standard, Intelligent, Autonomous), not for the whole application.

## Roadmap, in this order

1. **Foundations**: start keeping history and events; fix definitions; add reconciliation. Cheap and compounding.
2. **Out-of-the-box analytics** for each line of business: role views, KPIs with targets, trends, comparisons, drill-through, exception lists, from metric contracts.
3. **Embedded insight** in operational screens.
4. **On-demand AI** where justified: summaries, search, drafting, extraction, natural-language questions over governed metrics.
5. **Proactive monitoring**: thresholds, anomaly detection, alerts with cause and next step.
6. **Predictive and prescriptive**: forecasts and recommendations that beat baselines in a backtest.
7. **Governed autonomy**: narrow, approved, reversible actions with audit and a stop.
8. **Later and experimental**: listed, not committed.

## Per recommendation

Business justification; expected value; feasibility; data needed; dependencies; architecture impact; complexity; risk; running cost; priority; acceptance criteria that can be measured and tested.

Deliver in slices that each give a user something usable. Each slice names its verification (`proving-ai-and-metrics.md`) and what it makes possible next.
