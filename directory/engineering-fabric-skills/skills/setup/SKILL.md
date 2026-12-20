---
name: setup
description: Check how Engineering Fabric Skills fits an existing Claude Code setup and, only with the user's yes, add or remove its short orchestration block in a CLAUDE.md. Type /engineering-fabric-skills:setup once after installing, or when something conflicts or seems not to load.
disable-model-invocation: true
argument-hint: "[user | project | remove]"
---

# Engineering Fabric Skills setup: look first, change only with a yes

Mode: lead only. This skill changes nothing by itself. This edition has no scripts and no hooks, so every step below is done by reading and, with a yes, one edit.

## 1. Look (read-only)

Read these and summarise in plain words; fix nothing yet:

- the user's `~/.claude/CLAUDE.md` and the project's `CLAUDE.md`: is the orchestration block already there (it starts with `<!-- engineering-fabric:orchestration`)?
- the skills the user already has: any whose names duplicate an Engineering Fabric skill, and other plugins that also route skills at session start (two routers compete);
- whether skills can read their own reference files without a prompt each time; if not, say so and show the exact read-only permission rule, for the user to add.

## 2. Offer the block

The block (`references/orchestration.md`, 8 lines) makes the main agent choose skills itself and use the engineering coordinator for code changes. Show it, say where it would go (`~/.claude/CLAUDE.md` for every project, or the project's `CLAUDE.md`), and ask. On a yes, append it exactly as written, including both marker comments, and show the diff. `remove` deletes only the text between the two markers, markers included.

This block is a written instruction. It makes the coordinator more likely to be used; it does not force it. The full GitHub edition adds hooks that can block an edit made before the levels line; this edition cannot.

## 3. Never, without a separate yes

- disable, remove or move an existing skill or plugin (the report may suggest it; the user decides);
- add a permission rule: show the exact line and where it goes, and let the user add it;
- install a tool, enable telemetry or connect a service.

## Done means

- The findings were summarised, and conflicts named with a choice for each.
- The block was added or not, as the user chose, and the file diff was shown.
- Nothing else changed.
