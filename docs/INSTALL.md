# Install, compatibility, update, uninstall

> The commands below install the newest version on the main branch. **Coming from 0.1 or 0.2:** read [MIGRATION.md](MIGRATION.md) first. To stay on an earlier version, use the pinned form below. From a local folder: `claude plugin marketplace add <folder>`, then `claude plugin install engineering-fabric@engineering-fabric`; keep that folder, because Claude Code reads from it.

Requirements: Claude Code 2.1.292 or later for the one-step form (older: use the two-step form); Node 18+ for the setup script (22 for the release checks). Windows, macOS and Linux paths are handled. 0.2 was tested on Windows 11 and Ubuntu; for what was checked on 0.3 see its [release notes](RELEASE-NOTES-0.3.0-rc.1.md). **macOS is untested.**

## One-time setup (do this once per computer)

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```
Older Claude Code, or inside a session: `/plugin marketplace add avireddymatta/engineering-fabric`, then `/plugin install engineering-fabric@engineering-fabric`.

Then, in a Claude Code session, once: `/engineering-fabric:setup`. It is read-only until you say yes, reports conflicts with what you already have, and offers one block for your user `CLAUDE.md` that tells the main agent when a skill is worth loading. A plugin cannot write your `CLAUDE.md` for you (Claude Code does not allow it), so this is the one step that stays manual. Without the block the skills still work, but are found less reliably (see [EVIDENCE](EVIDENCE.md)).

## Every day after that

Open a project, run `claude`, ask for what you want. Name no skill. You do not repeat any setup per project: the plugin and the user-level block apply everywhere.

## Other modes

| mode | how |
|---|---|
| **Project level** (share with a team) | `claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric --scope project`. Claude Code records it in the project's `.claude/settings.json`. Each teammate runs the same command once per clone; committing the settings alone does not download anything. Add the orchestration block to the project's `CLAUDE.md` with `node <plugin folder>/skills/setup/scripts/orchestration.mjs add --target project --apply` |
| **One skill** | copy `core/skills/<name>` into `~/.claude/skills/` or `<project>/.claude/skills/`: no namespace. Skills refer to each other by name; a missing one is skipped with a note. Installed plugin skills are called `/engineering-fabric:<skill>` |
| **Try without installing** | `claude --plugin-dir ./core` from a clone; nothing is written to your config |
| **Pinned to a version** | `claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1` (or `#v0.1.0`), then install as in the two-step form. These tags also hold the former optional packs |

## Compatibility with what you already have

Run `/engineering-fabric:setup` (or `node core/skills/setup/scripts/doctor.mjs --project .`). It reads, never writes, and reports:

- **Same-name skills.** Engineering Fabric skills are namespaced, so a standalone `security` skill does not collide, but the model then sees two similar descriptions. Keep the one you prefer. Nothing is removed for you.
- **Competing routers or pre-edit hooks.** Another plugin that injects an "invoke skills first" text doubles the process. Run one.
- **Existing `CLAUDE.md`.** The block is appended in its own marked section and removed cleanly; the rest is untouched, a `.fabric-backup` copy is kept. Project instructions and project skills keep priority.
- **Hooks.** Fabric adds none. Existing hooks keep running.
- **Older Fabric plugins** that are still installed. They no longer exist and get no updates.
- **Existing agents, MCP servers, permissions.** Untouched. CodeGraph, language servers or plain search are used if present, never installed.

## Reference files and permissions

Skills read their own `references/` folder, outside your project, so Claude Code may ask. To avoid prompts add one read-only rule yourself, scoped to the installed plugin folder; the doctor prints the exact line. Without the rule Claude Code asks or refuses; the skill still works from its short text. Engineering Fabric never edits your permissions.

## Update

Third-party marketplaces do not update by themselves unless you turn auto-update on (the `/plugin` Marketplaces tab). Manually: `claude plugin marketplace update engineering-fabric` then `claude plugin update engineering-fabric@engineering-fabric`, and `/reload-plugins` in a session. Each release raises the version number, so an update is always visible. Pinned users stay on their tag until they change it.

## Uninstall and rollback

```
claude plugin uninstall engineering-fabric@engineering-fabric
node <plugin folder>/skills/setup/scripts/orchestration.mjs remove --target user --apply
claude plugin marketplace remove engineering-fabric
```
Run the `remove` step before uninstalling if you need the script (it lives in the plugin folder). Delete the read rule if you added one. Roll back a release by pinning the previous tag. Nothing else was created.

## Troubleshooting

| you see | cause and answer |
|---|---|
| The model looks for `engineering-workflow`, `testing` or `ui-engineering` and cannot find it | an older block is still in a `CLAUDE.md`. Run `/engineering-fabric:setup`; check the project's file too |
| No skill is ever loaded | often right. On a risky change, check `claude plugin list`, that the block is present, and that you started a new session |
| A change after install or update is not visible | start a new session, or `/reload-plugins` |
| "Permission denied" for a `references/` file | see "Reference files and permissions" above |
| Two skills with the same job | keep one. The project's own skill wins |
| Setup says the block is damaged or doubled | it changes nothing in that case. Repair the two marker lines by hand, then run it again |
