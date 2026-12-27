# Changelog

All notable changes. Versions follow SemVer. Entries of earlier versions name files and skills that may be gone; each version's own tag still has them.

## 0.3.0-rc.7 (release candidate, 2026-12-27; see docs/RELEASE-NOTES-0.3.0-rc.7.md)

Repairs a fault: in rc.5 and rc.6 small changes often loaded no skill, so a known security gap stayed open. **Please update from any earlier 0.3 candidate.**

- **Guidance:** what a change touches decides the care it needs, not its size, and the subjects that call for a skill are named with the skill. New principle: work for the outcome, not the wording. Narrower lines were removed; the length is about the same.
- **Release check:** fails when the guidance or a skill description changed since the last comparison with plain Claude, unless the README says so.
- **README and Evidence** show results of this version; those of 0.1 and 0.2 stay as history. New test task `t27`.

## 0.3.0-rc.6 (release candidate, 2026-12-27; see docs/RELEASE-NOTES-0.3.0-rc.6.md)

One correction from real work: "finished" was said while known faults were still on a list. No new skill.

- **Guidance:** before "finished" or "ready", known faults of the work are repaired, small ones too; otherwise the answer begins with "not finished". Wishes, rules that can be read two ways, deferred points and unproven ones are kept apart. Only the owner defers.
- `discover-requirements` (`real-users.md`): the second round of people tests ends the search, not the repairs.
- `qa-reviewer`: called again, it tests only the repairs and their neighbours, and reports every defect there and every earlier one still open.

## 0.3.0-rc.5 (release candidate, 2026-12-27; see docs/RELEASE-NOTES-0.3.0-rc.5.md)

Corrections from thirteen notes of real work in two applications. No new skill, and the guidance is a little shorter.

- **Guidance:** settle open points by following a real person through each answer, and ask only what cannot be undone; lead a large change and run what helpers return; offer once to have agents play the real users, and a better tool, with the cost; a wish that has to be repeated moves to a place where it is read. The sentence about the `CLAUDE.md` block of 0.1 and 0.2 is gone; `setup` still finds that block.
- `discover-requirements`: decides instead of asking where a choice can be changed later. New `references/real-users.md`: the one-time setup of a repository, new or existing (a page about its people, a few lines in its instructions), how agents play these people, and when to stop. It now also starts before work on a screen when a project names no crew file.
- `security`: the ways a secret reaches a log, and a marker to prove it is closed; what to do when the log was the only way in; every role before and after a change to a right. Password links are named in its description.
- `database-change`: a seed or setup step that runs again does not undo what people changed.
- `ai-and-analytics`: every read tool of an assistant has a test question, and which kinds of question to include.
- `api-and-interface-design`: 401 means "not signed in" and nothing else.
- `observability-and-instrumentation`: shorter by about 190 words; test a service as the user it runs as.
- `qa-reviewer`: takes its people from the project's crew file, tries a save whose answer is lost, and tests repairs once more.
- `setup`: reports a memory index that is too long, has cut lines or dead links, and a missing crew file; offers to prepare the repository.
- `crewai`: how to switch off usage data.

## 0.3.0-rc.4 (release candidate, 2026-12-26; see docs/RELEASE-NOTES-0.3.0-rc.4.md)

Corrections from the first notes of real work in two applications. The guidance is unchanged.

- `qa-reviewer` uses a screen like a person before it tests the rules, with reload, Back, a second tab, somebody else first and a failing second step. It reports missing steps ("Gaps"), and with each defect the two nearest cases a narrow repair would miss.
- `business-rules-and-transactions`: the half-done state of a two-step act is stored and shown everywhere.
- `observability-and-instrumentation`: a new alert is tested through retries and giving up, and clears only after a success. Tracing sample moved to the checklist; repeated red flags removed.
- `accessibility-engineering`: look for the keyboard focus after each action; arrow keys only inside menus and tabs.

## 0.3.0-rc.3 (release candidate, 2026-12-24; see docs/RELEASE-NOTES-0.3.0-rc.3.md)

**GitHub Copilot gets the guidance.** `core/rules/engineering-fabric.mdc` holds the same text as the start-up hook, and the release check keeps both equal. In Claude Code nothing changes.

- `tools/sync-guidance.mjs` makes that rule from `core/hooks/guidance.md`, the only place where the text is written.
- `tools/check-agents.mjs` installs the plugin in the real programs of Claude Code and Copilot, with a stand-in model and temporary profiles, and checks installation, skills, guidance and reviewer.
- `setup` says that it is for Claude Code only.
- New installation guide for each tool, with every scope tried in the real programs, and one entry per skill in `docs/CAPABILITIES.md`. README and architecture diagrams are now Mermaid.
- **Fixed:** the installation steps for Copilot in VS Code. The earlier way ended with "No plugin.json found in repository". The document check now refuses it.
- First session with a real model in GitHub Copilot: `docs/EVIDENCE.md`.

- New README: shorter, with the state of each coding agent and how to install, update and uninstall.
- `PRODUCT-VISION.md` holds the purpose only. How far we are, and what 0.3.0 needs, is in `docs/STATUS.md`.
- `docs/COMPATIBILITY.md`: what arrives in GitHub Copilot and Codex, now tested with their own programs instead of read in documentation.
- `docs/FEEDBACK.md`: an optional way to collect lessons from real work.
- Shorter pages without repetition. `docs/EXTENDING.md` is now part of `CONTRIBUTING.md`; `docs/GITHUB-METADATA.md` is part of `docs/RELEASING.md`.
- `SOURCES.md` of `performance-optimization` and `accessibility-engineering` name one copied file each that was missing from the list.
- `tools/check-docs.mjs`: the release check now also fails on wrong skill counts or names, other install commands, retired names, dead links and headings, and pages nobody links to.

## 0.3.0-rc.2 (release candidate, 2026-12-24; see docs/RELEASE-NOTES-0.3.0-rc.2.md)

One plugin that is complete by itself: install it and work.

- **No setup.** A start-up hook gives Claude the guidance that used to need a block in your `CLAUDE.md`. It prints one file; no model call, no network, no installed program.
- **Eight skills from other projects,** adapted and with their licences: `diagnosing-bugs`, `receiving-code-review`, `performance-optimization`, `api-and-interface-design`, `accessibility-engineering`, `observability-and-instrumentation`, `crewai`, `claude-cookbooks`.
- `security` now also covers logins, sessions, uploads and personal data in its description.
- `tools/check-package.mjs` fails if the plugin depends on anything outside itself.

- **Fixed:** the database guidance said a column can be removed by "stop writing, then drop". When the column is required and has no default, every insert fails as soon as the code stops writing it. It now says to make the column nullable, or give it a default, first. The same step is explicit when renaming. Found through the same correction in addyosmani/agent-skills; a regression test covers it.
- **Removed:** the five optional packs, the text-only directory edition, and the skills `ui-engineering` and `testing`. All stay available in the tag `v0.2.0-rc.1`; how: docs/MIGRATION.md.
- **Renamed:** `money-and-state` is now `business-rules-and-transactions`, and `intelligence-native-engineering` is now `ai-and-analytics`. The old names hid what they cover.
- **The guidance looks at every installed skill,** whatever its source: one per job, the project's own first, several together for different risks. For features many people or records depend on, it asks the model to think like a whole team first.
- `business-rules-and-transactions` asks who may not both request and approve. `ai-and-analytics` has a page on improving by experiment.
- `qa-reviewer` now carries the testing method itself. It starts when you ask, or once after a large change with serious consequences.
- The test probes moved to `tools/probes`: maintenance tools, not part of the installed plugin.
- `setup` is optional. It reports conflicts and older Fabric plugins, and removes the `CLAUDE.md` block of an earlier version.
- The longer guides no longer point to skills that do not exist; the release check now fails if they do.
- Provenance no longer records a source from which nothing was copied as "copied".
- `docs/UPSTREAM.md` lists sources, alternatives, how to install them one at a time, and known conflicts.
- Always-on text: about 2,300 tokens (0.2: about 1,030).
- **If you upgrade:** run `/engineering-fabric:setup` once to remove the old `CLAUDE.md` block. New users do not need it.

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
