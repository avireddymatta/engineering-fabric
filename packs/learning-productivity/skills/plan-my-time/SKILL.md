---
name: plan-my-time
description: Personal task and time planning - collects everything on your plate, sorts it by importance and deadline, picks the few outcomes that matter this week, places them into the hours you actually have (fixed commitments first, deep work in your best hours, buffers), and runs a short daily plan and weekly review. Includes a diverge-then-converge step for choosing between options. Type /plan-my-time [day | week | review] when you want a realistic plan for your day or week.
disable-model-invocation: true
argument-hint: "[day | week | review | choose]"
---

# Plan my time

Plans for one person, in their real hours. Never assume the person's schedule, working hours, energy pattern or commitments: read them from their notes or memory, or ask once and keep the answer in their plan file.

## Week (`week`)

1. **Collect.** Everything open: tasks, deadlines, meetings, promises to others, personal commitments, recurring work. One list, one line each, nothing sorted yet.
2. **Fixed time first.** Put meetings, classes, travel, family and rest on the week as blocks. What is left is the real capacity; say the number of hours.
3. **Choose three outcomes.** The few results that would make the week a success, each checkable ("draft sent to X", not "work on draft"). If choosing is hard, run `choose` (below).
4. **Sort the rest.**

   | | due this week | not due this week |
   |---|---|---|
   | **matters** | schedule now | schedule a slot, protect it |
   | **matters less** | do quickly, batch, or hand off | drop, or park on a "later" list |

5. **Estimate and place.** Each scheduled item gets an estimate in hours, then a block. Deep, hard work goes in the person's best hours (as they described them); small tasks batch into one or two short blocks a day. Leave 20 to 30% of open time unplanned as buffer.
6. **Check the fit.** If estimates exceed capacity, say by how much and propose the cut. A plan that only fits by working late is not a plan.
7. Write it to `templates/weekly-plan.md` (in the person's own notes folder).

## Day (`day`)

Five minutes: today's fixed blocks; the one most important task and when it happens; up to three other tasks; what to say no to today. At day's end: what got done, what moves, one line on why.

## Review (`review`)

Weekly, fifteen minutes: outcomes hit or missed and why; estimate accuracy (planned against actual hours); what interrupted; one change for next week. Patterns over several weeks matter more than one bad week.

## Choose between options (`choose`)

When there are several possible goals, projects or approaches and no obvious pick. Method summary below; full steps in `references/diverge-converge.md`.

1. **Restate** the decision as one question: "How might I ... by ...?"
2. **Widen** (diverge): five to eight genuinely different options, using lenses such as the simplest version, the opposite, removing a constraint, borrowing from another field, doing nothing.
3. **Narrow** (converge): group into two or three directions; score each on value, effort and risk; name the assumption each depends on.
4. **Decide** with a test: the smallest step that checks the key assumption, with a date.

## Rules

- Outcomes over activity; checkable over vague.
- Protect sleep, rest and fixed personal time; they are capacity, not slack.
- Big tasks get split until the first step fits in one block.
- Deadlines are absolute dates.
- The plan is the person's. Suggest; do not lecture. If they override a recommendation, record it and move on.

## Done means

A plan that fits the stated hours, with three named outcomes, a buffer, and the cut list if anything did not fit.
