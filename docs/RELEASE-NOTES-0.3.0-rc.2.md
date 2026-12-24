# Engineering Fabric 0.3.0-rc.2

Install one plugin, open any repository, say what you want. No setup command, no `CLAUDE.md`, no other plugin.

## What changed since 0.2

- **Complete by itself.** The plugin gives Claude its guidance at session start. Before, someone had to run setup so that it was written into a `CLAUDE.md`.
- **Eight skills from other projects** are inside, adapted, with their licences: hard bugs, review findings, performance, APIs, accessibility, monitoring, CrewAI and Claude API examples. [Who made them](CAPABILITIES.md#special-work-skills-adapted-from-other-projects).
- **A wrong rule is fixed.** Retiring a required database column: make it nullable, or give it a default, before the code stops writing it. The old text led to failing inserts.
- **`security`** also names logins, sessions, uploads and personal data.
- **Two clearer names:** `money-and-state` is now `business-rules-and-transactions`; `intelligence-native-engineering` is now `ai-and-analytics`.
- **The independent reviewer** holds the testing method itself. It starts when you ask, or once after a large change with serious consequences.
- **Removed, because we could show no gain:** the five optional packs, `ui-engineering` and `testing`.
- **About 2,300 tokens of always-on text** (0.2: about 1,030). It buys the eight skills and fuller guidance.

## What was checked

Checked on 24 December 2026 with Claude Code 2.1.357, in empty profiles without a personal `CLAUDE.md`, personal skills or other plugins. One exception: the two calibration sessions also had plugins that Claude Code added from the claude.ai account. They are not among the results below.

**Without model calls, on Windows 11 and Ubuntu 26.04, all passed**

- Installation with the public command (before publication, so Git read a local copy instead of GitHub). The installed files equal the committed ones and keep working when the source is gone.
- All 14 skills and the reviewer are listed. The guidance arrives once in a new conversation, is not repeated on resume or fork, and leaves the repository untouched. A project's own skills stay available.
- With hooks off, the skills remain and only the guidance is missing.
- Upgrade from 0.2, removal of the old block, rollback to 0.2, and uninstallation without leftovers.
- The start hook gave the same text in 20 of 20 starts: about 0.1 seconds on Windows, 0.01 on Ubuntu. It also works through PowerShell.
- After `/clear` (Ubuntu) and after compaction (Ubuntu, one short model session), the active conversation holds exactly one copy.

**With a model, one run each (12 Sonnet, 4 Opus, 2 Haiku sessions in total, calibration and compaction included)**

| Check | Result |
|---|---|
| Ten real requests that did not name a skill | The expected skill loaded in 10 of 10, with no unrelated ones |
| Two trivial requests | No skill loaded, done in 5 and 10 seconds |
| A fix in each of two existing applications with their own rules | 26 of 29 and 18 of 22 hidden checks, the same range as plain Claude earlier. In one, the project's own skill was used and no Fabric skill |
| Vendor registration, approval and a partner interface | Three skills together, one of them adapted. 34 of 35 hidden checks; plain Claude had 34, 35 and 35 without the partner interface |
| Independent reviewer | Started by itself in the largest task, ran its own hostile tests, reported no false defects and named what it did not test |

The missed check: Claude added a rule nobody had asked for (one registration per company) and listed it as an assumption.

**Not checked:** whether finished work is better. The published comparison with plain Claude is from 0.2, and no gain has been measured for the eight adapted skills, the new guidance or the reviewer's new trigger.

## Upgrade

Follow the [upgrade steps](MIGRATION.md) and let `/engineering-fabric:setup` remove the old block. If you use a removed part, stay on 0.2: `claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1`.

## Known limits

- Guidance can be missed by the model, and does not arrive where hooks are switched off or blocked.
- When you sign in, Claude Code can add plugins and skills from your claude.ai account. They work beside Fabric, but Fabric does not control them. The settings `syncClaudeAiPlugins` and `syncClaudeAiSkills` turn this off.
- Claude may add a business rule you did not ask for. Read the assumptions it lists.
- Tested with Claude Code on Windows 11 and Ubuntu 26.04. macOS is untested. The column-removal and rename steps were run on PostgreSQL 17.
- The scripts and code examples inside the adapted skills were read, not run.
