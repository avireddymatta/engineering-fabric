# engineering-fabric

Part of [Engineering Fabric](../README.md). Install: `/plugin install engineering-fabric@engineering-fabric`. See the skills in `skills/`; each has a `SOURCES.md` with origins and licences.

## What this plugin runs
- Thirteen skills Claude may choose, `setup` and one agent definition: plain text, loaded by Claude Code. No servers.
- `hooks/hooks.json`: one start-up hook that prints `hooks/guidance.md`. No model call, no network, no installed program.
- `skills/ai-and-analytics/scripts`: two checks (metric definitions, forecast backtest) that run only when started.
- `skills/database-change/scripts`: SQL examples and read-only health queries. Nothing runs them for you.
- `skills/setup/scripts/*.mjs`: run only when you ask. `orchestration.mjs` removes the marked block of an earlier version from a `CLAUDE.md` after a dry run and keeps a backup; `doctor.mjs` only reads.
- `skills/accessibility-engineering/scripts` and the scripts of `diagnosing-bugs`: run only when started. The first downloads two npm tools.
- `skills/crewai` holds a few Python examples and checks. Nothing runs them for you.
- Not affiliated with Microsoft Fabric or endorsed by Anthropic.
