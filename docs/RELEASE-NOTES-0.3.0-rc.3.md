# Engineering Fabric 0.3.0-rc.3

Engineering Fabric now also works in GitHub Copilot, in its command line and in VS Code. In Claude Code nothing changes in daily use.

## What changed since 0.3.0-rc.2

- **GitHub Copilot gets the guidance.** Before, it got the skills and the reviewer only. Copilot ignores what our start-up hook prints, so the plugin now also holds the same text as a rule. The text is written once; a check fails when the two differ.
- **Installation in VS Code is corrected.** "Install Plugin from Source" ends with "No plugin.json found in repository". Two chat commands work: [GitHub Copilot in VS Code](INSTALL.md#install-in-vs-code-for-all-your-projects).
- **`setup`** says that it is for Claude Code only.
- **Installation guide** for each tool: all projects, one repository, a team, company computers, going back. The earlier step for sharing with a team in Claude Code did not record the marketplace for the others; it does now.
- **Every skill and the reviewer** are described one by one in [Capabilities](CAPABILITIES.md).
- **The documents** separate the purpose from the present state, and are checked against the source with every release.

The other 13 skills, the guidance text, the reviewer and the start-up hook are the same as in 0.3.0-rc.2.

## What was checked

Checked on 24 December 2026.

| check | result |
|---|---|
| Claude Code 2.1.357 and Copilot's program 1.0.125, each in an empty profile with a stand-in model, on Windows 11: installation, all skills, guidance exactly once, reviewer, uninstallation | all passed |
| Copilot in VS Code with a real model, one session on a second computer | fitting skills loaded by themselves; the feature passed 11 of 12 outside checks, and the twelfth was a mistake in our checker; the reviewer found two real faults and no false ones: [evidence](EVIDENCE.md#github-copilot-one-session) |
| Results for Claude Code with real models | from [0.3.0-rc.2](RELEASE-NOTES-0.3.0-rc.2.md#what-was-checked), not repeated |

## Upgrade

Claude Code: the normal [update](INSTALL.md#check-update-switch-off-remove). From 0.1 or 0.2: [upgrade steps](MIGRATION.md). To go back, pin `#v0.3.0-rc.2`.

## Known limits

- **One Copilot session is a first sign, not proof.** There was no comparison without Fabric.
- Not seen in Copilot: the reviewer starting by itself, and our skills beside many others. Copilot limits the space for skill descriptions, and plugins come last: [what to do](COMPATIBILITY.md#github-copilot).
- Copilot was tested on Windows 11 only. Its stand-alone command line was not installed; the same program inside VS Code was tested. The Copilot coding agent on github.com is untested, and Codex is not supported.
- macOS is untested everywhere.
- The limits of [0.3.0-rc.2](RELEASE-NOTES-0.3.0-rc.2.md#known-limits) still apply.
