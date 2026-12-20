# Discovery: the business, the application, the questions

Read before recommending anything. Sources, best first: the running application and its data model; code and migrations; integration contracts; requirements and process documents; people. Label every finding **verified** (you read it) or **assumed** (you inferred it). An assumption that a recommendation depends on goes on the open-questions list.

## Application and business profile (one page, not a report)

| ask | where to look |
|---|---|
| What the business does, for whom, what outcome | docs, README, product copy, onboarding text |
| Roles and what each is accountable for | roles and permissions tables, route guards, approval flows |
| Workflows and their states | status enums, transition code, workflow definitions |
| Rules and constraints | validators, policies, check constraints, config |
| Existing reports, dashboards, exports, alerts | report modules, scheduled jobs, saved views |
| Existing automation and AI | jobs, webhooks, queues, model or prompt calls, agent tools |
| Data: what is stored over time, what is overwritten, what is lost | schema, audit tables, soft deletes, snapshots |
| Where the business measures itself today | spreadsheets users export to, recurring requests for "a report" |

Do not import another application's KPIs or use cases. A different application gets a fresh discovery.

## The business question and decision map

One row per question a person actually asks. Start from responsibilities, not from tables.

| role | question | decision it informs | action available | how often | today answered by |
|---|---|---|---|---|---|

Rules:
- A question with no decision and no action is curiosity. Park it.
- A decision made monthly does not need a live dashboard.
- "Why" questions point to diagnostic work; "what next" to predictive; "what should I do" to prescriptive. Mark which.
- Ask the user only for what the code and documents cannot tell: targets, thresholds, who owns a definition. Use `question-policy`.

## Output

The map above plus three short lists: verified facts, assumptions, open questions. Hand the map to the metric contracts (`metric-contracts.md`).
