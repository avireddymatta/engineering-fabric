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

In progress; see the commit that completes this section.

**Not checked:** whether finished work is better. The published comparison with plain Claude is from 0.2, and no gain has been measured for the eight adapted skills, the new guidance or the reviewer's new trigger.

## Upgrade

Follow the [upgrade steps](MIGRATION.md) and let `/engineering-fabric:setup` remove the old block. If you use a removed part, stay on 0.2: `claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1`.

## Known limits

- Guidance can be missed by the model, and does not arrive where hooks are switched off or blocked.
- Tested with Claude Code on Windows 11 and Ubuntu 26.04. macOS is untested. The column-removal and rename steps were run on PostgreSQL 17.
- The scripts and code examples inside the adapted skills were read, not run.
