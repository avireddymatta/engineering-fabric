---
name: skill-authoring
description: Use when creating, editing, splitting, merging or reviewing a skill, a reference module, a worker brief template or other standing agent instructions in the skill library, or when a skill fails to trigger, triggers wrongly, or is ignored once loaded. Covers trigger descriptions, size and disclosure, lead and worker mode, sources and licences, and checking a skill. Not for one-off task prompts.
---

# Skill authoring: a trigger, a gate, one home per rule, checked before use

Axis gate: a wording fix inside one skill that changes no rule, trigger or size class needs only the lint run and a one-line note in that skill's SOURCES.md if a source is involved. Skip sections 2 to 5 and the references.
Mode: worker if this arrived as a brief. Write only the skill folders the brief names; run the lint; never install, publish or change the live configuration; report per the `worker-contract` skill.

## 1. Decide whether it should be a skill at all

- **A skill** carries judgment or a method that is not obvious, applies across projects, and recurs.
- **A check** (lint rule, test, hook, type) is better when the rule is mechanical: a regex or a validator enforces it every time; prose is remembered sometimes.
- **The project's own instructions** hold project facts: names, paths, commands, gates. A global skill never contains them; they reach it through the project card.
- **Nothing** when the model already does it by default. Test that before writing: run the task without guidance and look.

Before adding a skill, look for an existing one that does this job. Two skills that do one job are merged; one skill that does two jobs is split. Skill count is not a goal either way.

## 2. The description is a trigger

The description is the only part the model sees before deciding to load the skill. Rules and examples: `references/descriptions.md`.

- Auto skills start "Use when", name the situations and the words people actually type, and carry exactly one "Not for" clause naming the nearest neighbour. Length 200 to 450 characters (the coordinator: at most 350).
- At most one short clause says what the skill delivers. Never list its steps: a model that reads a step list in the description follows that instead of the body.
- Explicit-only skills (packs) set `disable-model-invocation: true`, cost nothing in the listing, and may use up to 600 characters.
- A description alone may not make a skill fire. In this library's own probe the coordinator was invoked on 2 of 6 code prompts by description alone and 6 of 6 with a one-line session hook (practical log, n = 9). Measure before assuming either way.

## 3. The body: gate, mode, steps, done

Every auto skill body follows the house shape (match `engineering-workflow`, `testing`, `verify-and-report`):

1. **Title line** that states the core rule in a few words.
2. **Axis gate**, one line: what to do at the lowest level and which sections to skip. Process is proportional; a trivial task reads the gate and stops.
3. **Mode line**: what changes when the task arrived as a brief (the `worker-contract` skill governs; workers never ask the user, never spawn, run only short checks).
4. **Steps or reference**, each step ending on a criterion the agent can check.
5. **Lead vs worker** table when the roles differ.
6. **Done means**: measurable boxes ("every claim names its evidence rung"), not feelings ("thorough").

Size: SKILL.md at most 150 lines and 1,800 words. Depth goes into `references/`, each file named from the step that needs it with the condition for reading it ("Read when two levels seem equally right"). Inline what every path needs; disclose what only some paths reach. Scripts and templates go into `scripts/` and `templates/` and are invoked through their interpreter (`bash scripts/x.sh`, `node scripts/x.mjs`).

## 4. One source of truth per rule

- Each rule lives in one skill; others point to it by name ("the `verify-and-report` skill"). A restated rule drifts.
- Generic rules live in the library; project rules live in the project and extend generic contracts by clause id, never by copying.
- Never tell the model to re-read instructions the host already injected (project instructions, memory index, permission rules). The card extracts them once.
- No project, product or client names, stacks or paths in a core skill; the lint rejects known ones and you catch the rest.
- Positive form first: state the target behaviour. A prohibition is right for a discipline the agent breaks under pressure, and for hard safety limits; pair it with the positive target. Form by failure type: `references/testing-a-skill.md`.
- Destructive commands appear only as prohibitions or explicit grants, never as advice.

## 5. Sources, licences and facts

Every skill folder has a SOURCES.md: upstream path, pinned commit, licence, what was taken, what changed and why; "original" where nothing was taken. Restate ideas in your own words; copy verbatim only scripts and templates whose licence allows it, list each with its notice. Never copy from a source without a licence file. Every external fact is either verified (a primary source you opened, cited with date) or marked "verify against current docs"; every claim about the agent host's behaviour is verified by observation or marked "to be tested". Details and the improve-not-concatenate rules: `references/sources-and-licences.md`.

## 6. Check it

| check | when | how |
|---|---|---|
| static lint | every change | `node <library>/scripts/lint-skills.mjs`; zero errors in your folders |
| load | after a set of changes | build the candidate plugin (`node <library>/scripts/build-candidate.mjs`) and start a normal session with it; confirm the skill is listed |
| trigger | new or changed description | a handful of should-fire and should-not prompts in a normal session; record counts in the practical log |
| behaviour | new or changed rule that shapes behaviour | a task that tempts the failure, run once without and once with the guidance; read the outputs |
| real use | before replacing anything live | use it on real tasks; write what happened in the practical log |

Method, pressure scenarios and how to read results: `references/testing-a-skill.md`. A few runs show whether something is obviously wrong; they are observations, never rates.

## Lead vs worker

| lead | worker |
|---|---|
| Decides merges, splits and what becomes a skill versus a check | Writes the folders named in the brief; reports overlaps it noticed |
| Runs load, trigger and behaviour checks in normal sessions | Runs the static lint only |
| Records observations in the practical log | Never edits the practical log, manifest or live configuration unless granted |

## Done means

- [ ] The lint reports zero errors for the changed folders.
- [ ] The description starts "Use when", has one "Not for", lists no steps, and fits its length budget.
- [ ] The body has the gate line, the mode line and measurable done-means; SKILL.md fits 150 lines and 1,800 words.
- [ ] Each rule has one home; nothing project-specific is in a core skill.
- [ ] SOURCES.md names every source with commit and licence, every verbatim file with its notice, and every correction made.
- [ ] Each external fact is verified with a dated source or marked "verify against current docs"; each host-behaviour claim is observed or marked "to be tested".
