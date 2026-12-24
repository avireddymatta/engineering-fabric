# engineering-fabric

The installed part of [Engineering Fabric](https://github.com/avireddymatta/engineering-fabric). Install in Claude Code: `claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric`; other tools are described there. See the skills in `skills/`; each has a `SOURCES.md` with origins and licences.

## What this plugin runs
- Thirteen skills the agent may choose, `setup` and one agent definition: plain text, loaded by your coding agent. No servers.
- `hooks/hooks.json`: one start-up hook that prints `hooks/guidance.md`. No model call, no network, no installed program.
- `rules/engineering-fabric.mdc`: the same text for GitHub Copilot, which reads it as a rule. Claude Code does not load it.
- `skills/ai-and-analytics/scripts`: two checks (metric definitions, forecast backtest) that run only when started.
- `skills/database-change/scripts`: SQL examples and read-only health queries. Nothing runs them for you.
- `skills/setup/scripts/*.mjs`: run only when you ask. `orchestration.mjs` removes the marked block of an earlier version from a `CLAUDE.md` after a dry run and keeps a backup; `doctor.mjs` only reads.
- `skills/accessibility-engineering/scripts` and the scripts of `diagnosing-bugs`: run only when started. The first downloads two npm tools.
- `skills/crewai` holds a few Python examples and checks. Nothing runs them for you.

An independent project, not affiliated with Anthropic and unrelated to Microsoft Fabric.
