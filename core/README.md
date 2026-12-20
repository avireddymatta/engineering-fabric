# engineering-fabric (core)

Part of [Engineering Fabric](../README.md). Install: `/plugin install engineering-fabric@engineering-fabric`. See the skills in `skills/`; each has a `SOURCES.md` with origins and licences.

## What this plugin runs
- Skills and one agent definition: plain text, loaded by Claude Code.
- Two `PreToolUse` hooks (`hooks/engineering-gate.mjs`, `hooks/worker-guard.mjs`): local Node scripts. They read the hook input and a small state file in your temporary folder, may answer allow or deny, and exit. No network calls, no child processes, no telemetry, no changes to your permissions or settings. Switch them off with `FABRIC_GATE=off` and `FABRIC_WORKER_GUARD=off`.
- `skills/setup/scripts/*.mjs`: run only when you ask. `orchestration.mjs` edits a marked block in a `CLAUDE.md` after a dry run and keeps a backup; `doctor.mjs` only reads.
- Not affiliated with Microsoft Fabric or endorsed by Anthropic.
