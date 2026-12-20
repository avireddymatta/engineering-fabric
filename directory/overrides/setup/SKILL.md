---
name: setup
description: Check how Engineering Fabric Skills fits an existing Claude Code setup and show the short optional orchestration block for the user to add to their own CLAUDE.md. Read-only; changes nothing. Type /engineering-fabric-skills:setup once after installing, or when something conflicts or seems not to load.
disable-model-invocation: true
argument-hint: "[user | project | remove]"
---

# Engineering Fabric Skills setup: read, report, let the user decide

Mode: lead only. This skill is read-only. It writes no file, changes no setting and installs nothing. If the user wants the block added or removed, they make that edit themselves.

## 1. Look (read-only)

Read these and summarise in plain words:

- the user's `~/.claude/CLAUDE.md` and the project's `CLAUDE.md`: is the orchestration block already there (it starts with `<!-- engineering-fabric:orchestration`)?
- the skills the user already has: any whose names duplicate an Engineering Fabric skill, and other plugins that also route skills at session start (two routers compete);
- whether skills can read their own reference files without a prompt each time; if not, say so and describe the read-only permission rule they could consider, for them to decide and add.

## 2. Show the optional block

The block (`references/orchestration.md`, 8 lines) makes the main agent choose skills itself and use the engineering coordinator for code changes. Show it and say where the user could paste it: their own `~/.claude/CLAUDE.md` for every project, or a project's `CLAUDE.md`. The user copies it in by hand. Do not write it for them.

For `remove`, tell the user to delete the text between the two marker comments, markers included.

This block is a written instruction. It makes the coordinator more likely to be used; it does not force it. This edition has no hooks, so nothing blocks an edit made before the levels line.

## 3. Never

- edit any file, including a CLAUDE.md or a settings file;
- disable, remove or move an existing skill or plugin (the report may suggest it; the user decides);
- add or change a permission rule;
- install a tool, enable telemetry or connect a service.

## Done means

- The findings were summarised, and conflicts named with a choice for each.
- The block was shown, and the user was told where it would go.
- Nothing was changed.
