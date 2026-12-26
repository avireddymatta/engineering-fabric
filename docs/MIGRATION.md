# Upgrade and go back

For Claude Code. New installations need nothing from this page. In GitHub Copilot a normal [update](INSTALL.md#check-update-switch-off-remove-in-vs-code) is enough.

**Why it needs care:** 0.1 and 0.2 put a block in your `CLAUDE.md`. It names skills that are gone. Since 0.3 the plugin gives its guidance itself, so the block should go.

## Upgrade from 0.1 or 0.2

1. Back up `~/.claude/settings.json`, `~/.claude/CLAUDE.md`, `~/.claude/plugins/installed_plugins.json` and `~/.claude/plugins/known_marketplaces.json`.
2. Uninstall every Fabric plugin in `claude plugin list`, packs included: `claude plugin uninstall <name>@engineering-fabric`. Then `claude plugin marketplace remove engineering-fabric`.
3. `claude plugin marketplace add <source>` (the repository, a tag, or a local release folder), then `claude plugin install engineering-fabric@engineering-fabric`.
4. In a new session run `/engineering-fabric:setup` and let it remove the old block. It keeps every other line. Until then the agent reads both texts, and the old one names skills that are gone.
5. Start a new session. Check with [USAGE.md](USAGE.md#did-it-load).

Project `CLAUDE.md` files may hold an old block too: run setup there with `project`.

## Upgrade from 0.3.0-rc.2

The normal [update](INSTALL.md#check-update-switch-off-remove) is enough. In Claude Code only the version changes; the new parts are for GitHub Copilot.

## Upgrade from a local folder or an earlier 0.3

Installing again does not replace an old registration. If `claude plugin marketplace list` shows a folder on your computer instead of GitHub, do steps 1 and 2 above first, then:

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

Old copies in `~/.claude/plugins/cache/engineering-fabric` are not loaded. If you had put copies of the adapted skills in `~/.claude/skills`, setup reports the same names; compare them with the plugin's, then remove yours.

## Go back

Uninstall as in step 2, add the marketplace with the tag you had, install, and restore the old block from your backup, or run that version's setup:

```
claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1
claude plugin install engineering-fabric@engineering-fabric
```

Setup keeps `CLAUDE.md.fabric-backup` next to the file. 0.2 needs its block; 0.3 does not.

## What was removed in 0.3, and how to get it back

Everything is unchanged in the tag `v0.2.0-rc.1`.

| removed | why | instead |
|---|---|---|
| `engineering-fabric-specialists`, `-design`, `-docs`, `-learning`, `-style` | no gain shown over plain Claude | Claude itself, or [other tools](UPSTREAM.md#good-tools-for-what-fabric-does-not-do) |
| `ui-engineering` | never shown to help on its own; a project's design system is the better guide | your project's design system |
| `testing` | found no more defects than plain Claude (77 of 78 each) | ask for an independent test: the method is now in `qa-reviewer` |
| the directory edition (`directory/`) | frozen at 0.1; the submission was withdrawn | none |
| the test probes in `testing/scripts` | moved, not removed | `tools/probes` in this repository |

**To use a pack again:** install 0.2 as above; its packs come from the same tag. Do not mix a 0.2 pack with 0.3.

**To copy one skill:** `git clone --branch v0.2.0-rc.1 https://github.com/avireddymatta/engineering-fabric`, then copy the skill's folder, with its `SOURCES.md` and any licence file, into your project's `.claude/skills/`.

**To bring a part back into this repository:** `git checkout v0.2.0-rc.1 -- packs/<name>`.

## Renamed in 0.3

| 0.2 | 0.3 | why |
|---|---|---|
| `money-and-state` | `business-rules-and-transactions` | it covers limits, approvals, cancellations and repeated requests in any field, not only finance |
| `intelligence-native-engineering` | `ai-and-analytics` | says what it is |

If your own notes or a project's `CLAUDE.md` use an old name, change it there.

## Remove completely

See [INSTALL.md](INSTALL.md#check-update-switch-off-remove). Your own text stays exactly as it was.
