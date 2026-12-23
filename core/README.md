# engineering-fabric

Part of [Engineering Fabric](../README.md). Install: `/plugin install engineering-fabric@engineering-fabric`. See the skills in `skills/`; each has a `SOURCES.md` with origins and licences.

## What this plugin runs
- Five risk skills, `setup` and one agent definition: plain text, loaded by Claude Code. No hooks, no servers.
- `skills/intelligence-native-engineering/scripts`: two checks (metric definitions, forecast backtest) that run only when started.
- `skills/database-change/scripts`: SQL examples and read-only health queries. Nothing runs them for you.
- `skills/setup/scripts/*.mjs`: run only when you ask. `orchestration.mjs` edits a marked block in a `CLAUDE.md` after a dry run and keeps a backup; `doctor.mjs` only reads.
- Not affiliated with Microsoft Fabric or endorsed by Anthropic.
