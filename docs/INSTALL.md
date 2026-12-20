# Install, compatibility, update, uninstall

Requirements: Claude Code 2.1.292 or later for the one-step form (older: use the two-step form); Node 18+ for the hooks and tools. Windows, macOS and Linux paths are handled. Tested on Windows and, for the checks, Ubuntu CI.

## One-time setup (do this once per computer)

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```
Older Claude Code, or inside a session: `/plugin marketplace add avireddymatta/engineering-fabric`, then `/plugin install engineering-fabric@engineering-fabric`.

Then, in a Claude Code session, once: `/engineering-fabric:setup`. It is read-only until you say yes, reports conflicts with what you already have, and offers one block for your user `CLAUDE.md` that lets the main agent choose skills by itself. A plugin cannot write your `CLAUDE.md` for you (Claude Code does not allow it), so this is the one step that stays manual. Without the block the skills still work, but are found less reliably (see [EVIDENCE](EVIDENCE.md)).

## Every day after that

Open a project, run `claude`, ask for what you want. Name no skill. You do not repeat any setup per project: the plugin and the user-level block apply everywhere.

## Other modes

| mode | how |
|---|---|
| **Project level** (share with a team) | `claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric --scope project`. Claude Code records it in the project's `.claude/settings.json`. Each teammate runs the same command once per clone; committing the settings alone does not download anything. Add the orchestration block to the project's `CLAUDE.md` with `node <plugin folder>/skills/setup/scripts/orchestration.mjs add --target project --apply` |
| **Optional packs** | `claude plugin install engineering-fabric-design@engineering-fabric` (also `-docs`, `-learning`, `-style`). Only what you install is loaded |
| **One skill** | copy `core/skills/<name>` into `~/.claude/skills/` or `<project>/.claude/skills/`: no hooks, no namespace. Skills refer to each other by name; a missing one is skipped with a note. Installed plugin skills are called `/engineering-fabric:<skill>` |
| **Try without installing** | `claude --plugin-dir ./core` from a clone; nothing is written to your config |
| **Pinned** | `claude plugin marketplace add avireddymatta/engineering-fabric#v0.1.0` |

Verified from the GitHub source in throwaway configurations: marketplace add, install of all five plugins, the pinned `#v0.1.0` form, the one-step form, uninstall and marketplace removal, the setup script round trip, and `claude plugin validate` on the marketplace and every plugin.

## Compatibility with what you already have

Run `/engineering-fabric:setup` (or `node core/skills/setup/scripts/doctor.mjs --project .`). It reads, never writes, and reports:

- **Same-name skills.** Engineering Fabric skills are namespaced, so a standalone `security` skill does not collide, but the model then sees two similar descriptions. Keep the one you prefer. Nothing is removed for you.
- **Competing routers or pre-edit hooks.** Another plugin that injects an "invoke skills first" text, or a second copy of this gate, doubles the process. Run one.
- **Existing `CLAUDE.md`.** The block is appended in its own marked section and removed cleanly; the rest is untouched, a `.fabric-backup` copy is kept. Project instructions and project skills keep priority.
- **Hooks.** Two are added (see [ORCHESTRATION](ORCHESTRATION.md)). Existing hooks keep running. Plugin hooks load when the plugin is enabled; Claude Code shows the plugin warning at install.
- **Existing agents, MCP servers, permissions.** Untouched. CodeGraph, language servers or plain search are used if present, never installed.

## Reference files and permissions

Skills read their own `references/` folder, outside your project, so Claude Code may ask. To avoid prompts add one read-only rule yourself, scoped to the installed plugin folder; the doctor prints the exact line. Engineering Fabric never edits your permissions.

## Update

Third-party marketplaces do not update by themselves unless you turn auto-update on (the `/plugin` Marketplaces tab). Manually: `claude plugin marketplace update engineering-fabric` then `claude plugin update engineering-fabric@engineering-fabric`, and `/reload-plugins` in a session. Each release raises the version number, so an update is always visible. Pinned users stay on their tag until they change it.

## Uninstall and rollback

```
claude plugin uninstall engineering-fabric@engineering-fabric
node <plugin folder>/skills/setup/scripts/orchestration.mjs remove --target user --apply
claude plugin marketplace remove engineering-fabric
```
Run the `remove` step before uninstalling if you need the script (it lives in the plugin folder). Delete the read rule if you added one. Roll back a release by pinning the previous tag. Nothing else was created.
