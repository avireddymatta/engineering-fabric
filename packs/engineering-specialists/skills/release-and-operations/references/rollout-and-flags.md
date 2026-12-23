# Staged rollout and feature flags

## Stages

A rollout moves exposure in steps; each step holds until its metrics are readable.

| population | suggested shape |
|---|---|
| large (many thousands of active users) | internal users, then about 1%, 10%, 50%, 100%; each step held until enough requests have passed to compare error rate and latency with confidence |
| small (dozens to hundreds of users, or few requests per hour) | internal users, then one named customer or site, then everyone; hold each step for a working period long enough that the main workflows actually ran |
| single-tenant or on-premises | a staging copy with production-like data, then the customer's own acceptance step, then production |

Percentages and hold times are the user's decision; the table is a starting proposal.

## Rollback triggers (set before the rollout)

Compare with the baseline measured before the release, over the same time window:

| signal | proposed trigger |
|---|---|
| error rate | above twice the baseline |
| latency (p95) | more than 50% above baseline |
| key business metric (orders, submissions, approvals completed) | down more than 5% |
| any data-integrity alarm | immediately |

Who decides and how fast is written in the rollback plan. When a trigger fires, roll back first; investigate after.

## Error budget gate (services with a service-level objective)

Remaining budget comfortably positive: release normally. Low: release only fixes and small changes, with closer watching. Exhausted: freeze feature releases until reliability work restores it. Exact percentages are the user's policy.

## Feature flags

- **Kinds**: release flags (temporary, hide unfinished work), operational flags (kill switches, kept), permission or plan flags (product logic, kept, belong in the domain model).
- **Every release flag** has an owner, a creation date, an expiry date, and a removal task created when the flag is created. Remove it within a short, fixed period after full rollout; a flag left in place is a permanent branch nobody tests.
- **Test both states** in automated tests while the flag exists.
- **No nesting**: a flag that only matters when another is on doubles the test matrix and hides dead combinations.
- **Default off** for new behaviour, evaluated server-side for anything that controls access or data.
- **Flag changes in shared environments are deploys**: they need a grant and leave an audit record.
- Kill switches are tested before they are needed.

## Database changes in a rollout

Schema changes are expand/contract so the old and new code both run during the rollout (the `database-change` skill). The contract step ships only after the rollout is complete and the rollback window has passed.
