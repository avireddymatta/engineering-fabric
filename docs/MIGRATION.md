# From 0.1 to 0.2, and back

**Why it needs care:** the 0.1 block in your `CLAUDE.md` tells the model to start with `engineering-workflow`. That skill is no longer in the core. Change the plugin and the block together.

## Upgrade

1. Back up `~/.claude/settings.json`, `~/.claude/CLAUDE.md`, `~/.claude/plugins/installed_plugins.json` and `~/.claude/plugins/known_marketplaces.json`.
2. Uninstall the 0.1 plugins (`claude plugin uninstall <name>@engineering-fabric` for each one in `claude plugin list`), then `claude plugin marketplace remove engineering-fabric`.
3. `claude plugin marketplace add <source>` (the repository, a tag, or a local release folder), then `claude plugin install engineering-fabric@engineering-fabric`. Install a pack only if you want it; `claude plugin disable <pack>@engineering-fabric` keeps one ready but off.
4. In a new session run `/engineering-fabric:setup` and accept the new block. It replaces the old one and keeps every other line.
5. Start a new session. Check with [USAGE.md](USAGE.md#did-it-load).

Project `CLAUDE.md` files may hold the old block too: run setup there with `project`.

## If you used a part that moved

`review`, `root-cause-debugging`, `spec-and-plan`, `performance` and the others now need the specialists pack and are called `/engineering-fabric-specialists:<skill>`. Full list: [CAPABILITIES.md](CAPABILITIES.md#what-happened-to-the-version-01-parts).

## Go back

Uninstall as in step 2, add the marketplace pinned with `#v0.1.0`, install the plugins you had, and put the old block back from your backup (setup keeps `CLAUDE.md.fabric-backup` next to the file).

## Remove completely

See [INSTALL.md](INSTALL.md#uninstall-and-rollback). Your own text stays exactly as it was.
