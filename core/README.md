# engineering-fabric (core)

Part of [Engineering Fabric](../README.md). Install: `/plugin install engineering-fabric@engineering-fabric`. See the skills in `skills/`; each has a `SOURCES.md` with origins and licences.

## What this plugin runs
- Skills and one agent definition: plain text, loaded by Claude Code. No hooks.
- `skills/testing/scripts`, `skills/intelligence-native-engineering/scripts` and `skills/ui-engineering/scripts`: checks that run only when started.
- `skills/setup/scripts/*.mjs`: run only when you ask. `orchestration.mjs` edits a marked block in a `CLAUDE.md` after a dry run and keeps a backup; `doctor.mjs` only reads.
- Not affiliated with Microsoft Fabric or endorsed by Anthropic.
