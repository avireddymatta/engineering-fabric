# Changelog

All notable changes. Versions follow SemVer.

## 0.2.0-rc.1 (release candidate, 2026-12-23; see docs/RELEASE-NOTES-0.2.0-rc.1.md)

A smaller core, after a long comparison with the plain model.

- Core is seven short skills that load only on their risk, plus one `qa-reviewer` agent. No hooks. The always-present text is about a quarter of 0.1. `testing` and `qa-reviewer` start only when you ask: they gave no measured gain when started automatically.
- New: `money-and-state`. Rewritten: `testing` (as an expert tester), `security`, `database-change`, `intelligence-native-engineering`, `ui-engineering`, `discover-requirements`. Their earlier texts are kept in `references/full-guide.md`.
- New optional pack `engineering-fabric-specialists` with fourteen longer guides, the worker agent, the worker guard and the pre-edit gate. `engineering-workflow`, `implement-change`, `question-policy` and `verify-and-report` are explicit-only there.
- **If you upgrade:** run `/engineering-fabric:setup` once to replace the old `CLAUDE.md` block, which names a skill that is no longer in the core. Install the specialists pack if you relied on one of the moved skills.

- Documentation: new `USAGE`, `CAPABILITIES` and `MIGRATION`; architecture, evidence, install and security pages rewritten for 0.2. A test keeps the capability list equal to the source.
- New README with original graphics, drawn by `tools/build-readme-assets.mjs`; the evidence page now has all three setups side by side.
- Skill headers are valid YAML everywhere: descriptions containing a colon are now in quotes, and the lint rejects headers a strict parser would refuse.
- `setup` reports a `CLAUDE.md` block that is still from 0.1.
- `setup` replaces only a well-formed marked block and keeps every other byte; ambiguous markers change nothing. It accepts `--config` and refuses unknown flags.
- Probes refuse hosts and paths that are not the checked loopback host, and no longer pass when they tested nothing. Backtest compares on shared points. `find-polluter.sh` says when it could not test.
- Design pack: project-relative slide tokens and output; generators keep existing files without `--force`; assorted argument, encoding and escaping fixes.
- Release tools: lint and directory build work in paths with spaces or non-ASCII letters; provenance is rewritten only on a real change; regression tests run in `validate-release`.
- The pre-edit gate is now off by default (`FABRIC_GATE=on` turns it on) and ignores paths outside the project, temp folders, and document, HTML, CSS, SVG and slide files. `FABRIC_GATE_LOG` works.
- Worker guard: denies only a launch in command position (not the word as data) and covers more runners, wrappers and nested shells.
- Directory edition policy remediation: package-manager flag wording, four security-checklist bullets and the pre-launch checklist reworded; `setup` is read-only; README has no plugin install commands and states what the plugin runs; the build now lints for install, download and plugin-install commands. `core/` and the full edition are unchanged. See `docs/DIRECTORY-EDITION.md`.
- Directory edition: the README no longer mentions the icon (the portal refuses images it cannot check when text points to them); the build fails on any image or font other than the plugin icon, on text naming an image or font file, and on a README or manifest that points to the icon.

- Directory edition: `tools/build-directory.mjs` generates `directory/engineering-fabric-skills/` from `core/` (no hooks, no scripts) for the Anthropic directory, which accepts those only from Verified organizations. Comparison, install steps and limits: `docs/DIRECTORY-EDITION.md`. The 0.1.0 release and the full edition are unchanged.
- Directory edition ships no image: the portal refused the plugin icon as an image it cannot check even with no text pointing to it. The full edition keeps its icon.
- `validate-release` now fails if the generated directory edition is stale.

## 0.1.0 (release candidate; see docs/RELEASE-NOTES-0.1.0.md)

First public candidate, prepared from a private development library (history intentionally not carried over).

- Core plugin: coordinator, depth skills, worker contract, pre-edit gate and worker guard, `setup` skill.
- Four optional packs: design, documents, learning, communication style.
- Tools: lint, gate tests, provenance, upstream check and accept, privacy scan, release validation.
- Neutral validation scenarios and fixtures.
