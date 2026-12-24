# Engineering Fabric 0.1.0

> **History.** Describes 0.1.0 only. Files, skills and packs named here may no longer exist; they are in the tag `v0.1.0`. Current: [README](../README.md).

First public release. One ecosystem for AI coding agents: a coordinator that sizes each change and loads only the skills it needs, depth skills, bounded workers, evidence-based reporting, and four optional packs.

## What is in it

| plugin | what |
|---|---|
| `engineering-fabric` (core) | the coordinator and 24 other skills (security, data, APIs, UI, testing, debugging, release, intelligence-native engineering and more), the worker contract and worker agent, the pre-edit gate and worker guard, and a `setup` skill that reports compatibility and installs one reversible CLAUDE.md block |
| `engineering-fabric-design` | design studio: UI direction, tokens, styling, brand, slides (some scripts need your explicit yes) |
| `engineering-fabric-docs` | work documents: reports, design docs, status reports, decision memos, proposals |
| `engineering-fabric-learning` | study plans, explanations, spaced review, interview preparation |
| `engineering-fabric-style` | terse reply and review formats |

## Install

```
/plugin marketplace add <owner>/engineering-fabric#v0.1.0
/plugin install engineering-fabric@engineering-fabric
/engineering-fabric:setup
```

Everything is opt-in and removable. Nothing edits your permission settings. See `docs/INSTALL.md`.

## Known limits

- Tested with Claude Code only. Nothing is claimed for other hosts.
- The evidence is small: one run per scenario, one model, small neutral fixtures (`docs/EVIDENCE.md`). One scenario scored 11 of 18 and is unresolved. No guarantee of correctness, and no claim of token or cost savings.
- The gate is a text heuristic and fails open. The worker guard is a tripwire, not a sandbox.
- Held back for licence reasons: eight domain modules and a font catalogue (`docs/FUTURE-ADDITIONS.md`).
- Third-party material and its licences: `THIRD_PARTY_NOTICES.md`.
