# Rollback plan

Release: ______  Commit: ______  Previous good version: ______  Written by: ______  Date: ______

## Triggers (compared with the pre-release baseline)

| signal | baseline | trigger |
|---|---|---|
| error rate | | |
| latency p95 | | |
| business metric: ______ | | |
| integrity alarm: ______ | n/a | any occurrence |

**Decider:** ______ (backup: ______). Once a trigger fires, the decider rolls back first and investigates after.

## How to roll back

Choose the first that applies; each is a shared-environment action needing the decider's or the user's authority.

1. **Flag off**: flag ______ in environment ______. Expected effect within ______. Confirm by ______.
2. **Redeploy previous version**: exact command or pipeline run ______. Confirm by ______.
3. **Code revert and redeploy**: commit(s) ______. Confirm by ______.

## Data

| migration | class (reversible / code-only / irreversible) | what rollback does to it |
|---|---|---|
| | | |

- The schema stays expanded after a code rollback; old code must work against it (verified on: ______).
- Data written in the new shape since release: how it is kept or reconciled ______.
- Irreversible steps and their mitigation (restore point, copy of dropped data): ______ (user decision: ______).

A migration tool command that only marks a migration as rolled back in its bookkeeping is **not** a rollback step.

## After rollback

- [ ] Confirm the triggers returned to baseline
- [ ] Notify ______
- [ ] Open the incident review if users were affected
