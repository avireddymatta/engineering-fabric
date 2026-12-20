---
name: learning-productivity
description: Use when the user wants to learn something, prepare for an interview, review what they studied, have something explained from zero, or plan their time and tasks. Routes to the right learning or planning skill in the pack. Not for engineering work on a codebase.
argument-hint: "[what you want to learn or plan]"
---

# Learning and productivity: which skill

This router is found from the request. Its members are explicit-only: the Skill tool will not load them. Load the one you chose by reading its SKILL.md in the sibling folder (next to this skill's own, named after the member) and follow it. If the file is not there, the pack is not installed: say so, help in plain form, and install nothing.

| you want to | skill | you get |
|---|---|---|
| learn a new subject or pass an exam | `study-plan` | a testable goal, a prerequisite map, modules with exact sources, a schedule that fits your hours, checkpoints |
| understand one concept, system or piece of code | `explain-with-diagrams` | plain words, defined terms, a text diagram, a step flow, a worked example, a self-check |
| remember what you studied | `spaced-review` | question cards in a Markdown deck, one-at-a-time quizzing, five-box scheduling |
| prepare for a job interview | `interview-prep` | a gap table, a bank of your true stories, round-by-round preparation, drills with feedback |
| plan your day or week, or choose between options | `plan-my-time` | a plan that fits your real hours, three outcomes, buffers, a weekly review, a diverge-then-converge choice |

## How they connect

```
study-plan --modules--> explain-with-diagrams --self-check--> spaced-review
     |                                                          ^
     +--------------------hours per week--> plan-my-time        |
interview-prep --gaps--> study-plan        interview-prep --facts that slip--+
```

## Shared rules

1. **Nothing invented about you.** Your background, schedule, results and stories come from you or your notes. Unknowns are asked once or marked as assumptions.
2. **Nothing invented about the world.** Sources are named exactly; exam rules, versions and prices carry the date they were true.
3. **Your files are the home.** Plans, decks and story banks are Markdown files in a folder you choose; each skill updates them in place.
4. **Plain words, short flows, text diagrams.** Every term defined on first use.
5. **Honest feedback.** A generous grade or an over-full plan only moves the problem later.