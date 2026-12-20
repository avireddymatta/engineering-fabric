---
name: release-and-operations
description: Use when preparing a release or deploy, changing CI/CD pipelines, containers, health checks or environment configuration, adding feature flags, logs, metrics, traces or alerts, writing a runbook, or responding to an incident. Grant-gated deploys, staged rollout with a rollback plan, observability that answers on-call questions, templates. Not for schema migration design (the database-change skill) or speed tuning (the performance skill).
---

# Release and operations: ship in reversible steps, and see what production is doing

Axis gate: skip for a change that never leaves the developer's machine and adds no log, metric, flag, pipeline step or configuration. Anything that runs against a shared environment is assurance 2 and needs a grant.
Mode: worker if this arrived as a brief. **Workers never deploy, release, publish, change shared configuration or secrets, or trigger pipelines against shared environments.** You may edit pipeline files, container files, flags, instrumentation and runbooks in your file set and run them locally; anything that would act on a shared environment goes under Needs decision.

## 1. Grants

Read the card's `prefs:` and `denied:` keys. A deploy, a release, a publish, a production or staging data change, a secret rotation, a flag flip in a shared environment, a rollback and a restart each need an explicit user grant naming the action and the target. A grant for one is not a grant for the next. When there is no grant, prepare everything (the checklist, the plan, the commands) and stop.

## 2. Before a release

Walk `templates/pre-launch-checklist.md`; record each item as done, not applicable (with why), or open. Nothing in it is skipped silently. The core items:

- The card's full gates are green on the exact commit being released, not on a neighbour.
- Migrations are classified (reversible, code-only, irreversible) and ordered against the code deploy (the `database-change` skill).
- Configuration and secrets exist in the target environment by name; none are new in code.
- Observability for the change exists before the change goes out (section 4).
- The rollback plan is written (`templates/rollback-plan.md`) with its trigger thresholds and a named decider.

## 3. Roll out in stages, roll back on numbers

- **Separate deploy from release**: ship the code dark behind a flag, then turn it on for a widening audience. Flags have an owner, an expiry and a removal task; test both states; never nest them. `references/rollout-and-flags.md`.
- **Stages sized to the population.** Each stage holds long enough to see the metrics move; a small user base needs longer per stage, not shorter.
- **Rollback triggers set in advance**, compared with the pre-release baseline: error rate well above baseline, latency percentile well above baseline, or a business metric falling. The decision is mechanical once a trigger fires; investigation happens after rollback.
- **Rollback is a planned action**: a flag off, a redeploy of the previous build, or a code revert. Each needs the grant like any deploy. A database "rollback" that only edits migration bookkeeping undoes nothing.

## 4. Observability that answers questions

Start from the questions on-call will ask: is it working, for whom is it failing, since when, where in the chain, what changed. Then:

- **Logs** say why: structured, with a stable event name, a correlation id on every line, no secrets or personal data.
- **Metrics** say that and how much: request rate, errors and duration per endpoint; utilisation, saturation and errors per resource. Percentiles, never averages. No user, tenant or request ids as metric labels.
- **Traces** say where: spans across services and queues, with the correlation id propagated.
- **Alerts** fire on user-visible symptoms, have two severities (page now, look tomorrow), link a three-line runbook, and are test-fired once.
- **Health checks**: liveness checks only the process itself; readiness checks the dependencies it needs to serve. A liveness check that calls the database restarts every instance when the database blips.

Prove the telemetry by inducing the failure it is for and seeing it appear. `references/observability.md`.

## 5. Pipelines and containers

CI runs the card's gates on every change, from a clean checkout, without skipping any; untrusted event data reaches scripts only through environment variables; third-party actions are pinned; production secrets never reach jobs running unreviewed code. Containers: pinned base images, a non-root user, production dependencies only, health checks wired to the right probe. `references/ci-and-containers.md`.

## 6. Incidents

Mitigate first (roll back, turn the flag off, shed load), then diagnose. One person leads and keeps a timestamped log; one person communicates. Afterwards, a blameless review with a timeline, the cause, why detection took as long as it did, and actions with owners. `references/runbooks-and-incidents.md`, `templates/runbook.md`.

## Lead vs worker

| lead | worker |
|---|---|
| Holds the grants; asks the user before any shared-environment action | Never deploys, releases, publishes, flips shared flags or rotates secrets |
| Runs the pre-launch checklist and watches the rollout | Prepares pipeline, container, flag and instrumentation changes and tests them locally |
| Decides rollback when a trigger fires (or asks the named decider) | Writes the rollback plan and runbook drafts the brief asks for |

## Done means

- [ ] Every shared-environment action taken had a grant naming it; anything prepared but not run is listed with its exact command.
- [ ] Pre-launch checklist recorded item by item; no silent skips.
- [ ] Rollback plan written with numeric triggers, a decider and the exact rollback steps.
- [ ] New behaviour has logs, metrics and an alert where users would notice failure; telemetry proved by an induced failure.
- [ ] Liveness and readiness are separate; liveness does not call dependencies.
- [ ] Flags added have an owner, an expiry and both states tested.
