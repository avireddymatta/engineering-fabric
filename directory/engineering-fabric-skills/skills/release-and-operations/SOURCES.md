# Sources: release-and-operations

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing is copied verbatim. The three templates are original, written for this skill.

**Merge decided:** one skill replaces six upstream skills (shipping and launch, CI/CD, observability, deployment patterns, container patterns, dashboard building). Depth lives in four references and three templates.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/shipping-and-launch/SKILL.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas restated: pre-launch checklist areas; separate deploy from release; staged rollout; rollback thresholds (error rate above twice baseline, p95 more than 50% above, business metric down more than 5%; `:148-157`); flags with owner and expiry, cleaned up soon after rollout, no nesting, both states tested; rollback plan before rollout | **Errors corrected:** WCAG 2.1 AA (`:55`) updated to 2.2 AA (its own shared accessibility checklist already says 2.2). The rollback step "revert and push" (`:274`) is a shared-environment action: now user-granted, never a worker's. Fixed 5%-25%-50% stages and a 24-48 hour window (`:99`, `:130`) assume a large population: replaced by a table sized to the population, with numbers as proposals |
| addyosmani-agent-skills `skills/ci-cd-and-automation/SKILL.md` | same | MIT | ideas restated: no gate skipped; pass event data through environment variables; CI never holds production secrets for unreviewed code; clean checkouts lack ignored fixtures; build once, deploy the same artefact | **Changed:** "agent runs lint with fix and commits" (`:187`) needs the user's agreement and never acts on protected branches unreviewed. A migration-apply command shown as a pipeline step (`:128`) moved to "a deploy job that applies migrations is a deploy, granted, ordered by the migration plan". Action version tags not verified, so the rule is "pin to a commit" |
| addyosmani-agent-skills `skills/observability-and-instrumentation/SKILL.md`, `references/shared/observability-checklist.md` | same | MIT | ideas restated: start from on-call questions; metrics say that, traces where, logs why; structured logs with stable event names; mandatory correlation id; entry-point field when several entry points share a sink; RED and USE; no high-cardinality labels; percentiles not averages; OpenTelemetry; symptom alerts with two severities and a short runbook; test-fire every alert; prove telemetry by inducing the failure | kept nearly whole; reworded and tightened |
| affaan-m-ecc `skills/deployment-patterns/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas restated: rolling, blue-green and canary patterns; multi-stage container builds; production readiness list | **Errors corrected:** liveness, readiness and startup probes all pointed at the same `/health` endpoint (`:309-325`), so a dependency blip restarts every instance; now separated, with the orchestrator's own warning cited. A health check returning a hard-coded latency (`:297`) replaced by "report measured values". `npm prune --production` (`:99`) replaced by `--omit=dev` (marked verify). `prisma migrate resolve --rolled-back` presented as a rollback (`:382`) is bookkeeping only (verified in the Prisma v7 CLI reference); the rollback template says so |
| affaan-m-ecc `skills/docker-patterns/SKILL.md` | same | MIT | ideas restated: pinned base images, non-root user, multi-stage builds, health checks, Compose secrets, loopback-bound databases in local stacks | **Changed:** `npm prune --production` (`:94`) as above. Compose `secrets:` (`:262-268`) stated as working without Swarm. Volume removal and system prune shown as everyday commands (`:521-522`) are now "destructive housekeeping, only with a grant". Added: a Linux container does not prove other platforms; do not mount host credentials by default |
| affaan-m-ecc `skills/dashboard-builder/SKILL.md` | same | MIT | ideas restated: dashboards start from operator questions (healthy, bottleneck, what changed, what action); titles, units and thresholds on every panel; cut vanity panels | product-specific dashboard tooling dropped |
| original | n/a | n/a | grants section (each shared-environment action needs its own grant); workers never deploy; agents in an incident; templates `pre-launch-checklist.md`, `rollback-plan.md`, `runbook.md`; error-budget gate wording; flag kinds | the project design notes. An account-provided "engineering" plugin was considered as a harvest source and **not used**: its licence was not established |

## Claims about external technology

| claim | status |
|---|---|
| Liveness decides restarts, readiness removes from traffic, startup holds the others; wrong liveness probes cause cascading failures | verified: kubernetes.io "Liveness, Readiness, and Startup Probes", read 2026-12-20 |
| npm `--omit=dev` replaces `--production` | corrected 2026-12-20: https://docs.npmjs.com/cli/v11/commands/npm-install documents both and does not mark `--production` deprecated; the reference now says so |
| Compose `secrets:` without Swarm | verified 2026-12-20 in part against https://docs.docker.com/reference/compose-file/secrets/: `file` and `environment` sources, `environment` only in Docker Compose; the page does not mention Swarm, so "without Swarm" is not stated there |
| WCAG 2.2 is the current AA target | verified 2026-12-20: W3C Recommendation of 5 October 2023 (https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) |

## Claims about agent-harness behaviour

None.

## Validation 2026-12-20

No scripts in this folder. External claims checked: 7 (the four rows above, plus Kubernetes probe semantics re-read, GitHub Actions pinning / environment-variable / OIDC advice, three claims, against https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions). Verified 5, corrected 1 (npm flags), partly verified 1 (Compose secrets). Left as advice, not as external facts: the error-budget gate (the user's policy, no percentages claimed), rollout stage sizes, flag lifecycle; no DORA metric is stated in this folder, so none was checked. RED is stated as a mnemonic only and was not traced to a source.
