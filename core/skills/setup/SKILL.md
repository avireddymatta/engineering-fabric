---
name: setup
description: Check how Engineering Fabric fits an existing Claude Code setup and, only with the user's yes, add or remove its short orchestration block in a CLAUDE.md. Type /engineering-fabric:setup once after installing, or when something conflicts or seems not to load.
disable-model-invocation: true
argument-hint: "[user | project | remove]"
---

# Engineering Fabric setup: look first, change only with a yes

This skill changes nothing by itself; the two scripts below default to a dry run.

## 1. Look (read-only)

Run `node "<this skill's folder>/scripts/doctor.mjs"` (add `--project <dir>` to include a project). It reports, without changing anything:

- skills in the user's setup whose names duplicate an Engineering Fabric skill, and other plugins that also route skills at session start (two routers compete);
- whether the orchestration block is already present in the user and project `CLAUDE.md`;
- whether that block is current, and whether older Engineering Fabric plugins that no longer exist are still installed;
- hooks: the plugin adds none; the report lists the ones you already have;
- the exact read-only permission rule that lets skills read their own reference files, if it is missing.

Summarise the report in plain words. Do not fix anything yet.

## 2. Offer the block

The block (`references/orchestration.md`, about 325 tokens) tells the main agent when a skill is worth loading and when to stay out of the way. An older block is replaced by it. Show it, say where it would go (`~/.claude/CLAUDE.md` for every project, or the project's `CLAUDE.md`), and ask. If the user agrees, run `node "<folder>/scripts/orchestration.mjs" add --target user|project` (dry run, shows the diff), then again with `--apply`. `remove` takes it out. The script touches only its own marked block.

## 3. Never, without a separate yes

- disable, remove or move an existing skill or plugin (the report may suggest it; the user decides);
- add a permission rule: show the exact line and where it goes, and let the user add it;
- install a tool, enable telemetry or connect a service.

## Done means

- The report was summarised, and conflicts named with a choice for each.
- The block was added or not, as the user chose, and the file diff was shown.
- Nothing else changed.
