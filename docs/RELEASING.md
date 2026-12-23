# Releasing

Versions follow SemVer. Pre-1.0 releases may change skill names.

1. Update `CHANGELOG.md`.
2. Set the version in `core/.claude-plugin/plugin.json`.
3. If a README figure changed: edit `DATA` in `tools/build-readme-assets.mjs`, run it, and update `docs/EVIDENCE.md`. Then `node tools/validate-release.mjs` (lint, regression tests, self-tests, references, provenance, privacy scan, packaging).
4. `claude plugin validate .` and `claude plugin validate core`.
5. Run the privacy scan with your private terms file kept outside this repository: `node tools/validate-release.mjs --terms <file> --allow-extra <file>` and `node tools/scan-private.mjs --terms <file> --history`.
6. Tag `vX.Y.Z` and push the tag. Users pin a tag in their marketplace entry.

## The simplest routine for a new release
1. Change files on a branch, open a pull request, let CI pass (`validate` and `secrets`).
2. Bump the version in `plugin.json` (users only see an update when it changes) and add a `CHANGELOG.md` entry. Then `node tools/validate-release.mjs`.
3. Merge, tag `vX.Y.Z`, push the tag, publish the GitHub release from `docs/RELEASE-NOTES-X.Y.Z.md`.
4. Upstream ideas: `node tools/upstream-check.mjs`, review what moved, take it selectively with `tools/upstream-accept.mjs` (dry run first). Never auto-merge upstream text.
5. Targeted checks: run `examples/validation/run-scenario.mjs` only for the skills you changed.
6. Rollback: users pin the previous tag; the maintainer re-tags a fix as a patch release. Do not move or delete a published tag.
7. Commit identity: use your GitHub noreply address (`git config user.email <id>+<login>@users.noreply.github.com`).
