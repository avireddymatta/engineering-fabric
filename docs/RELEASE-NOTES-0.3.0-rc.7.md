# Engineering Fabric 0.3.0-rc.7

This version repairs a fault in 0.3.0-rc.6 and rc.5. **Please update from any earlier 0.3 candidate.** No new skill, agent or report.

## The fault

Fabric's security skill says that somebody else's record must be refused exactly like one that does not exist. With rc.5 and rc.6 the agent often did not open that skill for small changes, so the gap stayed open as with plain Claude: in the refund task in 0 of 3 runs closed with either version, in the approval task in 2 of 3 and 1 of 3. Version 0.2 closed both in 3 of 3 on the same day.

The skills were sound. The text every session starts with asked for a look at the skills only "before a change that matters", and a short function looked as if it did not. We had shortened that text without repeating the tests, and the README still showed results of 0.2.

**If you built something with an earlier 0.3 candidate** that looks up records of a customer, team or company: ask the agent to "use the security skill and check whether a foreign record and a missing one get the same refusal".

## What changed

- **Care follows what a change touches, not its size.** The guidance names the subjects that call for a skill together with the skill.
- **Work for the outcome, not the wording.** Before starting and before finishing the agent asks what else stops being true: other places, existing records, people, documents, the evidence behind a claim. What the outcome needs is done; what is large, final or the owner's decision is said at the top of the answer.
- **About the same length.** Narrower lines were taken out: 512 words, before 500.
- **The release check** now fails when this text or a skill description changed since the last comparison and nobody says so.

## What was checked

101 short sessions on 27 December 2026 with Sonnet 5.6 in Claude Code. All numbers, the method and what went wrong: [Evidence](EVIDENCE.md#version-030-rc7).

| | plain Claude | 0.3.0-rc.6 | **0.3.0-rc.7** |
|---|---|---|---|
| foreign record refused like a missing one, three tasks | 0 of 9 | 1 of 9 | **8 of 9** |
| migration says how to undo it | 0 of 3 | 3 of 3 | **3 of 3** |
| AI feature survives four kinds of failure | 0 of 3 | 3 of 3 | **3 of 3** |
| finds work nobody mentioned, four tasks | 10 of 10 | 10 of 10 | **10 of 10** |

## Known limits

- **The new principle shows no gain yet.** In the last row plain Claude was as good. The tasks were small; large projects were not tested.
- **One of nine runs still missed the gap.** It is an instruction, not a lock.
- **Cost:** 7 % more than 0.3.0-rc.6 over all tasks. Against plain Claude about half as much again on the small tasks, and 2.3 times as much on the AI feature.
- Not tried: other models, GitHub Copilot with a real model, helper agents (they do not see the guidance), testing work and incidents.
- The checks of "finished" made for 0.3.0-rc.6 were not repeated with this text. Those lines are almost unchanged.
- The limits of [0.3.0-rc.6](RELEASE-NOTES-0.3.0-rc.6.md#known-limits) still apply.

## Upgrade

The normal [update](INSTALL.md#check-update-switch-off-remove), then a new session; an open session keeps the old text. From 0.1 or 0.2: [upgrade steps](MIGRATION.md).
