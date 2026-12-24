# Engineering Fabric 0.3.0-rc.1

One plugin, five risk skills, one independent reviewer. No hooks, no packs.

## What changed since 0.2

- **A wrong rule is fixed.** Retiring a required database column: make it nullable, or give it a default, before the code stops writing it. The old text led to failing inserts.
- **Removed, because we could show no gain:** the five optional packs, `ui-engineering` and `testing`.
- **Two clearer names:** `money-and-state` is now `business-rules-and-transactions`; `intelligence-native-engineering` is now `ai-and-analytics`.
- **The block considers every installed skill,** not only ours, and asks for whole-team thinking on features that matter.
- **The independent reviewer** now holds the testing method itself. It starts when you ask, or once after a large change with serious consequences.
- **About 1,200 tokens of always-on text** (an estimate; 0.2: about 1,030). The block says more, on purpose.
- **[Sources and alternatives](UPSTREAM.md):** good tools for what Fabric no longer does.

## What was checked

Installation, setup (add, replace, remove), references, licences, packaging and the migration rule, all without a model. **The comparison with plain Claude was not repeated.** The published results are from 0.2; the skills are close to that text, with clearer names, a few added rules and one correction. The new block and the new trigger for the reviewer have not been tested on finished work. The reviewer's new text has not been tried on a real build.

## Upgrade

Follow the [upgrade steps](MIGRATION.md), then run `/engineering-fabric:setup` once. If you use a removed part, stay on 0.2: `claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1`.

## Known limits

Tested with Claude Code on Windows 11 and Ubuntu 26.04 (install, upgrade and rollback; no model runs on Ubuntu). The column-removal and rename steps were run on PostgreSQL 17. macOS is untested.
