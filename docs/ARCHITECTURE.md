# Architecture

For people who want to understand or change Fabric. What it offers to users: [Capabilities](CAPABILITIES.md).

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/anatomy-dark.svg">
  <img src="assets/anatomy-light.svg" width="720" alt="Layers: your project comes first; then your coding agent; then Engineering Fabric with its guidance, thirteen skills and a QA reviewer; then your other plugins, MCP servers and permissions, which are not changed.">
</picture>
</p>

**The principle.** Engineering Fabric complements and amplifies the model's own intelligence. It must not needlessly constrain its reasoning, creativity, autonomy or speed. A strong model already plans, codes, debugs and tests well, so a rule belongs here only when it prevents a costly mistake the model was seen to make, or protects something only the owner can decide.

| aim | how it is done | what it does not promise |
|---|---|---|
| Complete by itself | guidance, skills and reviewer are all in the plugin; no setup, no `CLAUDE.md` | in Claude Code, hooks must be allowed |
| Selective help | thirteen one-line descriptions name the work they are for; small work loads nothing | loading is the model's judgement |
| Little always-on text | about 2,300 tokens, measured in Claude Code | |
| Learning the business first | `discover-requirements`: look, walk one real case, ask once | it does not know your rules or the law; it labels assumptions |
| Business rules and transactions | `business-rules-and-transactions`: limits, repeats, stale approvals, no partial change | not a replacement for constraints and tests |
| Access and database safety | `security`, `database-change` | no certification |
| AI inside applications | figures from code, the model proposes, code checks, a person confirms | |
| Independent testing | `qa-reviewer`, when you ask, or once after large, consequential work | no gain on small work |
| Honest completion | one line in the guidance: claim only what was seen, name what is unproven | not enforced |
| Progressive disclosure | the decisive rules are in the skill; long guides in `references/` for rare cases | models often do not open references |
| Your project first | the project's instructions and skills win | |

What is instruction, what is a check and what is enforced: [ORCHESTRATION.md](ORCHESTRATION.md#what-is-instruction-and-what-is-enforced).

## Layout

```
engineering-fabric/
  .claude-plugin/marketplace.json   one plugin, relative source
  core/                             the plugin, and all that is installed
    hooks/    one start-up hook and the guidance it prints
    rules/    the same guidance for GitHub Copilot
    skills/   five of our own, eight adapted from other projects, and setup
    agents/   qa-reviewer
  docs/         these documents
  tools/        lint, regression tests, document checks, provenance, upstream check, privacy scan
  tools/probes/ test probes for maintenance and development; not installed
  upstream/     pinned sources and provenance
  licenses/     licence texts for third-party material
  examples/validation/  neutral fixtures, hidden checks, scenario runner
```

**The repository is the distribution.** There is no build step: the marketplace points at the folders as they are.

## Layers

| layer | what it is | host-specific? |
|---|---|---|
| skills (`SKILL.md`, `references/`, `templates/`, `scripts/`) | the method, in the Agent Skills format | no; plain markdown and small scripts |
| agent (`core/agents/qa-reviewer.md`) | the independent tester, with its whole method | Claude Code's agent format, which GitHub Copilot also reads |
| guidance (`core/hooks/`, `core/rules/`) | principles, how to choose skills, what wins | the text no; the hook is for Claude Code, the rule for GitHub Copilot |
| `setup` skill, optional | compatibility report, removes the block of earlier versions | uses Claude Code paths |

What each tool does with each layer, and how we know: [Compatibility](COMPATIBILITY.md).

## What is deliberately not here

Planning, code review, the look of screens, documents, learning and reply style. Your coding agent or your project already does these: [UPSTREAM.md](UPSTREAM.md#good-tools-for-what-fabric-does-not-do). Whole outside plugins are not pulled in as dependencies either: Claude Code supports that, but it would bring their coordinators, which compete with each other.

## Design rules

- Prefer a better outside capability over our own. No failure has to happen first: a clear advantage is enough to adopt it, and a consequential defect is fixed at once. "Three times" only orders routine maintenance ([Feedback](FEEDBACK.md#how-it-is-reviewed)).
- A core skill earns its place by a measured or repeatedly seen benefit, loads only on its risk, and holds its decisive rules in `SKILL.md` in under about 800 tokens. Models were seen not to open reference files during coding.
- Size and shape limits are enforced by `tools/lint-skills.mjs`.
- Each skill has a `SOURCES.md`: what was taken from where, at which commit, under which licence, and what was changed. `tools/build-provenance.mjs` parses them into `upstream/PROVENANCE.json`.
- Material without a clear licence is never copied. Skills from other projects are copied at a fixed commit, with their licence in the folder, and changed only where they conflict with the rest.
- Personal policy lives in the project's or the user's own instructions, not in the skills or the guidance. `tools/check-package.mjs` fails on a path to one person's computer.
