# Install, compatibility, update, uninstall

Requirements: Claude Code; Node 18+ (hooks and tools). Windows, macOS and Linux paths are handled; the hooks and tools are Node only.

## Modes

| mode | how | when |
|---|---|---|
| **Full, user level** | `/plugin marketplace add avireddymatta/engineering-fabric`, `/plugin install engineering-fabric@engineering-fabric`, then `/engineering-fabric:setup` | the normal choice: every project gets it |
| **Project level** | `claude plugin install engineering-fabric@engineering-fabric --scope project` (shared with the repo through `.claude/settings.json`) | a team wants it for one repo |
| **Optional pack** | `/plugin install engineering-fabric-design@engineering-fabric` (also `-docs`, `-learning`, `-style`) | only if you want that pack |
| **Single skill** | copy `core/skills/<name>` into `~/.claude/skills/` or `<project>/.claude/skills/` | you want one skill, no hooks, no namespace. Skills refer to each other by name; a missing one is skipped with a note |
| **Try without installing** | `claude --plugin-dir ./core` from a clone | evaluate first; nothing is written to your config |

Verified: local-path marketplace, `--plugin-dir`, user-scope install and uninstall, `claude plugin validate` on the marketplace and every plugin. The GitHub source form uses the same mechanism and will be confirmed on the first public release.

## Compatibility with what you already have

Run `/engineering-fabric:setup` (or `node core/skills/setup/scripts/doctor.mjs --project .`). It reads, never writes, and reports:

- **Same-name skills.** Engineering Fabric skills are namespaced (`engineering-fabric:security`), so a standalone `security` skill does not collide, but the model then sees two similar descriptions. Keep the one you prefer. Nothing is removed for you.
- **Competing routers.** Another plugin that injects an "invoke skills first" text at session start (some methodology plugins do) can double the process. Pick one.
- **Existing `CLAUDE.md`.** The block is appended in its own marked section and removed cleanly; the rest of the file is untouched, a `.fabric-backup` copy is kept. Project instructions and project skills keep priority: the block says so.
- **Hooks.** Two are added (see [ORCHESTRATION](ORCHESTRATION.md)). Existing hooks keep running.
- **Existing agents.** The `worker` agent is namespaced; yours are untouched. Any agent definition with a "no nested agents" tool list works as a worker.
- **Code intelligence tools.** CodeGraph, a knowledge graph, language servers or plain search are used if present and never required or installed.

## Reference files and permissions

Skills read their own `references/` folder, which lies outside your project, so Claude Code may ask. To avoid prompts, add one read-only rule yourself, scoped to the installed plugin folder; the doctor prints the exact line. Engineering Fabric never edits your permissions.

## Update

`/plugin marketplace update engineering-fabric` then `/plugin update engineering-fabric@engineering-fabric`. Versions are tagged; to pin, install a tagged ref. Roll back by installing the previous tag.

## Uninstall

`/plugin uninstall engineering-fabric@engineering-fabric`, then `node core/skills/setup/scripts/orchestration.mjs remove --target user --apply` (use the path of the installed plugin) to take the block out of `CLAUDE.md`. Delete the read rule if you added one. Nothing else was created.
