# Architecture

**The principle.** Engineering Fabric complements and amplifies the model's own intelligence. It must not needlessly constrain its reasoning, creativity, autonomy or speed. A strong model already plans, codes, debugs and tests well, so a rule belongs here only when it prevents a costly mistake the model was seen to make, or protects something only the owner can decide.

| aim | how 0.2 does it | what it does not promise |
|---|---|---|
| Selective, risk-based help | seven one-line descriptions name a risk; ordinary work loads nothing | loading is the model's judgement |
| Little always-on text | about 1,120 tokens measured (0.1: about 4,160) | |
| Learning the business first | `discover-requirements`: look, walk one real case, ask once | it does not know your rules or the law; it labels assumptions |
| Money and state integrity | `money-and-state`: limits, repeats, stale approvals, no partial change | not a replacement for constraints and tests |
| Access and database safety | `security`, `database-change` | no certification |
| AI inside applications | figures from code, the model proposes, code checks, a person confirms | |
| Independent testing | `qa-reviewer`, only when asked | no gain on small work |
| Honest completion | one line in the block: claim only what was seen, name what is unproven | not enforced; one false claim was seen in 0.1 |
| Progressive disclosure | the decisive rules are in the skill; long guides in `references/` for rare cases | models often do not open references |
| Your project first | the project's instructions and skills win | |

What is instruction, what is a check and what is enforced: [ORCHESTRATION.md](ORCHESTRATION.md#what-is-instruction-and-what-is-enforced).

## Layout

```
engineering-fabric/
  .claude-plugin/marketplace.json   six plugins, relative sources
  core/                             plugin "engineering-fabric"
    skills/  agents/
  packs/<pack>/                     plugins "engineering-fabric-specialists" (also agents/ and hooks/), "-design", "-docs", "-learning", "-style"
    skills/
  tools/        lint, regression tests, gate test, provenance, upstream check, privacy scan
  upstream/     pinned sources and provenance
  licenses/     licence texts for third-party material
  examples/validation/  neutral fixtures, hidden checks, scenario runner
```

**The repository is the distribution.** There is no build step: the marketplace points at the folders as they are.

## Layers

| layer | what it is | host-specific? |
|---|---|---|
| skills (`SKILL.md`, `references/`, `templates/`, `scripts/`) | the method, in the Agent Skills format | no; plain markdown and small scripts |
| agents (`core/agents/qa-reviewer.md`, `packs/engineering-specialists/agents/worker.md`) | the independent tester and the delegated worker | yes, Claude Code agent format |
| hooks (`packs/engineering-specialists/hooks/*.mjs`, `hooks.json`) | the pre-edit gate and the worker guard | yes, Claude Code hooks |
| `setup` skill | compatibility report and the CLAUDE.md block installer | uses Claude Code paths |

The skills follow the Agent Skills layout, so another host that reads that layout can use them. Compatibility has been checked only with Claude Code; nothing is claimed for other hosts.

## Design rules

- A core skill earns its place by a measured or repeatedly seen benefit, loads only on its risk, and holds its decisive rules in `SKILL.md` in under about 800 tokens. Models were seen not to open reference files during coding.
- Size and shape limits are enforced by `tools/lint-skills.mjs`.
- Each skill has a `SOURCES.md`: what was taken from where, at which commit, under which licence, and what was changed. `tools/build-provenance.mjs` parses them into `upstream/PROVENANCE.json`.
- Material that cannot be used under a clear licence is excluded, and ideas are restated rather than copied.
- Personal policy lives in the project's own contract card or in the user's CLAUDE.md, not in the skills.
