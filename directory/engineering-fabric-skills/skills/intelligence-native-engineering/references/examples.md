# Worked examples (illustrations of the method, never requirements)

Each shows the contextual output at three sizes. Different applications get different answers; do not copy these into another project.

## 1. Conventional feature, AI adds nothing
Request: flag unpaid orders older than 30 days. Lens: one metric input (a date rule) and no history, event, AI or agent impact. Output: "Contextual lens: no intelligence impact." One pure function, boundary tests (30 and 31 days, paid, today). No model, no new dependency, no dashboard. The rule is also a candidate metric ("overdue count") only when someone needs the number; then it gets one contract.

## 2. A number on a screen (small, contextual)
Request: show average approval time on the approvals page. Output: one metric contract (which timestamps, which states count, excluded cancelled, what shows with no approvals), one query used by the page and any export, a reconciliation test against the raw events, an "insufficient data" state. The design question to ask first: what will the manager do differently when it is high? If nothing, do not build it.

## 3. New module with analytics by design
Request: a purchase-request module. Develop mode, proportionate: question and decision map (a manager asks where requests wait and which suppliers are slow; the action is reassign or escalate), keep events with actor, time and prior state from day one, three metric contracts, a role view with an exceptions list, scoped read queries. Not now: forecasts, models, a warehouse. Ready the architecture: events, stable ids, effective-dated approval limits.

## 4. Forecast
Request: forecast next week's demand for ordering stock. Opportunity bucket "now", level predictive. Seasonal baseline first and backtest at the ordering horizon; ship a model only if it beats the baseline; show a range, bias and the date of the last backtest; scope by tenant; the person decides the order. Check with a rolling-origin backtest against the baseline.

## 5. AI assistant acting on business data
Request: an assistant that approves small requests. The model proposes; a deterministic operation approves under the user's own identity with the normal checks; a limit and an audit entry live in code; text inside a request (a title, a note) cannot change what is allowed; if the model is down the request waits for a person. Test the dispatcher, the limit, the injected title and the outage, not the prompt.

## 6. Transformation request on an existing application
Request: "assess our application for analytics and AI". Transform mode: verified profile and maturity per capability, decision map, data readiness (what history is missing), roadmap in slices: history and definitions first, role views next, AI only where the scoring supports it.
