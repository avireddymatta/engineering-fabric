# Architecture

```
engineering-fabric/
  .claude-plugin/marketplace.json   six plugins, relative sources
  core/                             plugin "engineering-fabric"
    skills/  agents/  hooks/
  packs/<pack>/                     plugins "engineering-fabric-design", "-docs", "-learning", "-style"
    skills/
  tools/        lint, gate test, provenance, upstream check, privacy scan
  upstream/     pinned sources and provenance
  licenses/     licence texts for third-party material
  examples/validation/  neutral fixtures, hidden checks, scenario runner
```

**The repository is the distribution.** There is no build step: the marketplace points at the folders as they are.

## Layers

| layer | what it is | host-specific? |
|---|---|---|
| skills (`SKILL.md`, `references/`, `templates/`, `scripts/`) | the method, in the Agent Skills format | no; plain markdown and small scripts |
| agent (`core/agents/worker.md`) | the delegated-worker definition | yes, Claude Code agent format |
| hooks (`core/hooks/*.mjs`, `hooks.json`) | the pre-edit gate and the worker guard | yes, Claude Code hooks |
| `setup` skill | compatibility report and the CLAUDE.md block installer | uses Claude Code paths |

The skills follow the Agent Skills layout, so another host that reads that layout can use them. Compatibility has been checked only with Claude Code; nothing is claimed for other hosts.

## Design rules

- A skill states when it applies (a gate line), has a worker mode and a lead mode, and ends with a "done means" checklist.
- The coordinator is capped at 80 lines and 800 words; `tools/lint-skills.mjs` enforces this and other size and shape limits.
- Each skill has a `SOURCES.md`: what was taken from where, at which commit, under which licence, and what was changed. `tools/build-provenance.mjs` parses them into `upstream/PROVENANCE.json`.
- Material that cannot be used under a clear licence is excluded, and ideas are restated rather than copied.
- Personal policy lives in the project's own contract card or in the user's CLAUDE.md, not in the skills.
