# CI pipelines and containers

## Pipelines

- **Gates**: the card's gates run on every change, from a clean checkout, in the same order every time; none is skipped or marked "allowed to fail" to get a release out. A flaky gate is fixed or quarantined with an owner, not ignored.
- **Clean checkouts differ from your machine**: ignored files (local fixtures, generated clients, environment files) are absent. A pipeline that passes only on a developer machine is not passing.
- **Untrusted input**: event data such as pull-request titles, branch names and commit messages is passed to scripts through environment variables and quoted, never interpolated into the script text.
- **Secrets**: jobs that run code from unreviewed contributions get no production secrets; deploy credentials are scoped to the deploy job and the environment, ideally short-lived federated credentials over stored keys.
- **Pinning**: third-party actions and reusable workflows pinned to a full commit (GitHub's security hardening guide, checked 2026-12-20, which also names the environment-variable route for untrusted input and OIDC for short-lived cloud credentials); tool versions pinned; dependency installs from the lockfile.
- **Automated fixes**: a pipeline that formats or fixes code and commits it back changes history; it needs the user's agreement and never runs on protected branches without review.
- **Migrations in pipelines**: a deploy job that applies migrations is a deploy. It runs only on the granted environment, after the build is verified, in the order the migration plan states (expand before code, contract after).
- **Artefacts**: build once, deploy the same artefact to every environment; configuration differs, the build does not.

## Containers

- **Base images pinned** to a specific version, ideally a digest; never `latest`. Update them deliberately and on a schedule.
- **Multi-stage builds**: build tools in a builder stage; the runtime stage holds only production dependencies (for npm, `--omit=dev`, documented in the npm 11 `npm install` page, checked 2026-12-20; that page still documents `--production` without marking it deprecated, so prefer `--omit=dev` for clarity, not because the other is removed) and the built output.
- **Non-root**: run as a numeric non-root user; drop all capabilities and add back only what is needed; disallow privilege escalation; read-only root filesystem with explicit writable temporary mounts where the application allows.
- **Secrets** are injected at runtime (orchestrator secrets, Compose `secrets:` mounted as files (sources `file` or `environment`; `environment` is Docker Compose only, per https://docs.docker.com/reference/compose-file/secrets/, checked 2026-12-20), or environment from a secret store), never baked into an image layer or build arguments.
- **Health checks** in the image or orchestrator point at the right probe (`observability.md`): liveness shallow, readiness with dependencies.
- **Local development stacks**: bind databases and caches to the loopback address, not all interfaces; do not mount host credential directories into containers by default.
- **Platform differences**: a Linux container does not prove behaviour on other operating systems (file paths, case sensitivity, line endings, native modules).
- **Destructive housekeeping** (removing volumes, pruning images, deleting namespaces) loses data or breaks other people's work on shared hosts: only with a grant naming it.

## Deploy patterns

| pattern | rollback | needs |
|---|---|---|
| rolling | redeploy the previous version | old and new versions compatible with the schema and each other during the roll |
| blue-green | switch traffic back | double capacity during the switch; shared database compatible with both |
| canary | route the canary share back to stable | traffic splitting and per-version metrics |
| feature flag (dark launch) | turn the flag off | flag evaluation server-side; both paths tested |

Whatever the pattern, the database stays compatible with both versions until the rollout is finished (expand/contract).
