# Opportunities and technology choice

Find opportunities from the decision map, not from a list of AI use cases. Another application's wins are not requirements here.

## The spectrum, by the question answered

| level | question | typical means | needs |
|---|---|---|---|
| Descriptive | what happened, what is happening | queries, KPIs, trends, status views | clean history, metric contracts |
| Diagnostic | why | variance and mix/rate splits, drill-through, cohort and process analysis, change ledger | dimensions, events, change history |
| Predictive | what is likely | baselines, regression, time series, classification | enough history, stable definitions |
| Prescriptive | what should be done | rules, scoring, constraints and optimization, scenario comparison | a model of options, costs and limits |
| Autonomous | can it act | governed workflow with approval and audit | everything above, plus authority rules |

Do not force a capability up the ladder. Many are best left descriptive.

## Technology ladder: take the lowest rung that meets the requirement

1. A query or view. 2. Deterministic business rules and thresholds. 3. Statistical methods (control limits, seasonality, robust z-scores). 4. Time-series baselines. 5. Mathematical optimization or operations-research methods for allocation, scheduling, routing, inventory. 6. Classical machine learning on structured data. 7. Language, vision or document models for unstructured input and natural-language interaction. 8. Retrieval over documents. 9. Agents that plan and call tools.

Move up only when the lower rung demonstrably fails the requirement. Record why. Never assume a language model, vector store, knowledge graph or agent is needed; many "AI features" are a threshold, a join and a good screen.

Use deterministic code wherever correctness must be guaranteed (money, quantities, permissions, state transitions). Use a model where the input is unstructured or the task is judgement under ambiguity, and keep a deterministic check after it.

## Score each candidate (one line each, honest, no false precision)

| axis | ask |
|---|---|
| value | which decision improves, for whom, how often, worth what (time, money, risk) |
| data | is the data there, how clean, how much history |
| correctness | how bad is a wrong answer, can it be checked automatically |
| explainability | can a user see why |
| cost | build, run, per-call, maintenance, review effort |
| reliability | what happens when it is wrong or unavailable |
| risk | privacy, authority, regulatory exposure |
| alternative | what a non-AI version would give |

Output four buckets: **now**, **ready the architecture now** (keep the history, the events, the contract), **later**, **do not build** with the reason. Reject novelty, vanity dashboards and AI whose benefit a rule would match.

## Decision record

For each chosen or rejected opportunity: the question, the option picked and the nearest alternative, the evidence for the choice, what would change the decision. Record significant ones where the project keeps its decisions. Verify current product or model claims against the official source; do not rely on memory for versions, prices or availability.
