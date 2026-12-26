---
name: setup
description: Check how Engineering Fabric fits an existing Claude Code setup and, only with the user's yes, remove the CLAUDE.md block that earlier versions installed. Not needed for a new installation. Type /engineering-fabric:setup after an upgrade, or when something conflicts or seems not to load.
disable-model-invocation: true
argument-hint: "[user | project]"
---

# Engineering Fabric setup: look first, change only with a yes

For Claude Code only: the scripts look at its files. In another coding agent say so and stop; nothing needs to be set up there.

A new installation needs nothing from this skill: the plugin gives its guidance itself at session start. The scripts change nothing without `--apply` and need Node 18 or later.

## 1. Look (read-only)

Run `node "<this skill's folder>/scripts/doctor.mjs"` (add `--project <dir>` to include a project). It reports:

- skills in the user's setup whose names duplicate an Engineering Fabric skill, and other plugins that also route skills at session start (two routers compete);
- a block from an earlier version in the user or project `CLAUDE.md`, which is now a second copy or names skills that are gone;
- older Engineering Fabric plugins that no longer exist but are still installed;
- hooks: whether they are switched off, so that the guidance cannot arrive;
- with `--project`: whether the project's memory index is too long, has cut lines or links to missing notes, so that saved wishes do not reach the work;
- with `--project`: whether the project names a crew file, the people who use it;
- the exact read-only permission rule that lets skills read their own reference files, if it is missing.

Summarise the report in plain words. Do not fix anything yet.

## 2. Offer to remove an old block

If the user agrees, run `node "<folder>/scripts/orchestration.mjs" remove --target user|project` (dry run), then again with `--apply`. It touches only its own marked block and keeps a backup beside the file.

Only where hooks are switched off or forbidden: `add` puts the same guidance into the `CLAUDE.md` instead.

## 3. Offer to prepare the repository

If the report finds no crew file, offer the one-time setup in `../discover-requirements/references/real-users.md`. It adds one page and a few lines to the project's instructions, and keeps everything that is there.

## 4. Never, without a separate yes

- disable, remove or move an existing skill or plugin (the report may suggest it; the user decides);
- add a permission rule: show the exact line and where it goes, and let the user add it;
- install a tool, enable telemetry or connect a service.

## Done means

- The report was summarised, and conflicts named with a choice for each.
- An old block was removed or kept, as the user chose.
- Nothing else changed.
