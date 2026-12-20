# Pre-launch checklist

Release: ______  Commit: ______  Target environment: ______  Date: ______  Grant from: ______

Mark each line **done**, **n/a (why)** or **open**. An open line blocks the release unless the user accepts it in writing here.

## Code and gates
- [ ] The card's full gates green on this exact commit (link or output)
- [ ] Tests cover the new behaviour, including refusals and failure paths
- [ ] No debug code, temporary bypasses or test credentials left in
- [ ] Review completed for the change set, including the security checklist for high-risk paths

## Data
- [ ] Migrations listed, each classified reversible / code-only / irreversible
- [ ] Migration order relative to the code deploy written (expand before, contract after)
- [ ] Migrations rehearsed on a copy with realistic volume; duration and locks recorded
- [ ] Backup or restore point confirmed for irreversible steps (user decision recorded)

## Configuration and secrets
- [ ] New configuration keys exist in the target environment, by name
- [ ] Secrets present in the secret store; none in code, images or logs
- [ ] Feature flags: names, default states, owner, expiry

## Security
- [ ] Access rules for new routes written and tested across tenants or users
- [ ] Dependency changes reviewed; code that dependencies run at install time has been read
- [ ] Headers, cookies and CORS settings unchanged or reviewed

## Observability
- [ ] Logs with event names and correlation ids for the new paths
- [ ] Metrics and an alert for the user-visible failure of the new behaviour
- [ ] Dashboard shows the release marker; baseline numbers captured before release
- [ ] Runbook updated for new alerts

## Accessibility and user-facing
- [ ] New screens checked against the project's accessibility target (WCAG 2.2 AA where none is set)
- [ ] Empty, loading and error states present
- [ ] Release notes or user communication prepared where behaviour changes

## Rollout
- [ ] Rollout stages and hold times written
- [ ] Rollback plan complete (`rollback-plan.md`), triggers numeric, decider named
- [ ] People who must be reachable during rollout confirmed
