# Deliverables, sized to the work

Produce only what changes a decision. A small module gets a half page; a new application gets the full set. Never ship a map nobody will use.

| deliverable | contents | size guide |
|---|---|---|
| Business capability map | functions, workflows, roles, outcomes | table, one page |
| Question and decision map | role, question, decision, action, frequency, current source (`discovery.md`) | one row per real question |
| Metric contracts | `templates/metric-contract.md`, checked by `scripts/metric-contract-lint.mjs` | one per metric that will be shown |
| Intelligence opportunity map | level, method, value, data, risk, bucket (now, ready the architecture, later, do not build) (`opportunities-and-technology.md`) | one line per opportunity |
| Technology decisions | choice, nearest alternative, why, what would change it | only for non-obvious choices |
| Data readiness | have, missing, quality limits, history to start keeping | short table |
| Architecture notes | operations, events, read models, boundaries, non-AI path (`architecture.md`) | diagram or list |
| Governance and verification | permissions, policies, acceptance criteria, failure scenarios (`testing`) | checklist |
| Agent authority contracts | `templates/agent-authority.md` | one per autonomous capability |

Where to put them: the project's own home for specs and decisions (`spec-and-plan`, `docs-and-decisions`); never invent a new documentation tree. In a plan, intelligence work appears as ordinary tasks with acceptance checks, not as a parallel track.

For a conventional feature the whole output may be one line: "Contextual lens: no metric, history, event, AI or agent impact." For a feature that adds a number to a screen: one metric contract and the reconciliation test.
