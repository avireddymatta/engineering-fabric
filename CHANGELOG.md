# Changelog

All notable changes. Versions follow SemVer.

## Unreleased

- Directory edition policy remediation: package-manager flag wording, four security-checklist bullets and the pre-launch checklist reworded; `setup` is read-only; README has no plugin install commands and states what the plugin runs; the build now lints for install, download and plugin-install commands. `core/` and the full edition are unchanged. See `docs/DIRECTORY-EDITION.md`.
- Directory edition: `tools/build-directory.mjs` generates `directory/engineering-fabric-skills/` from `core/` (no hooks, no scripts) for the Anthropic directory, which accepts those only from Verified organizations. Comparison, install steps and limits: `docs/DIRECTORY-EDITION.md`. The 0.1.0 release and the full edition are unchanged.
- `validate-release` now fails if the generated directory edition is stale.

## 0.1.0 (release candidate; see docs/RELEASE-NOTES-0.1.0.md)

First public candidate, prepared from a private development library (history intentionally not carried over).

- Core plugin: coordinator, depth skills, worker contract, pre-edit gate and worker guard, `setup` skill.
- Four optional packs: design, documents, learning, communication style.
- Tools: lint, gate tests, provenance, upstream check and accept, privacy scan, release validation.
- Neutral validation scenarios and fixtures.
