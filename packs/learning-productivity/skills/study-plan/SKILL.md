---
name: study-plan
description: Builds a study plan for a subject the learner is starting from zero - a goal they can test, a map of prerequisites, small modules in order, a weekly schedule that fits the hours they actually have, practice tasks, checkpoints and review dates - and keeps it as one file to update as they progress. Type /study-plan [subject] [goal or exam] [hours per week] when you want to learn something new in an organised way.
disable-model-invocation: true
argument-hint: "[subject] [goal or exam] [hours per week]"
---

# Study plan from zero

## 1. Pin the goal and the constraints

Fill these from the request, the learner's memory notes and any files they point to. Ask only for what is missing, in one batch, each with a suggested default:

| item | example of a testable answer |
|---|---|
| goal | "pass exam X", "build and deploy a small app in Y", "read papers in Z without a dictionary" |
| deadline | a date, or "none" |
| hours per week | a number the learner commits to, not a hope |
| starting point | what they already know that transfers (state it; do not assume it) |
| preferred formats | reading, video, hands-on, flashcards |
| language for explanations | the learner's choice |

Never invent the learner's background, schedule or past results. If unknown, ask or mark `[assumed: ...]`.

## 2. Map the subject

1. List the outcomes the goal requires (for an exam: the official syllabus or skills outline, fetched or supplied, with its date).
2. Order them by dependency: what must be understood before what. Show it as a short text diagram:

   ```
   basics -> core model -> tools -> applied tasks -> exam practice
   ```

3. Mark each outcome **new**, **partly known** or **known** from the starting point. Known items get a quick check, not lessons.

## 3. Cut it into modules

Each module: one outcome, small enough for one to three sessions.

- **Learn:** one primary source (official documentation or a named book chapter first; one video at most). Name it exactly; never invent a resource. If unsure a resource exists, say so.
- **Do:** a hands-on task that produces something checkable (a script that runs, a diagram, a solved problem set).
- **Check:** three to five questions answered without notes; these seed the `spaced-review` deck.
- **Explain:** one sentence the learner writes in their own words. If they cannot, the module is not done.

## 4. Fit it to the calendar

- Total hours = sum of module estimates plus 20% slack. Compare with hours per week times weeks to the deadline. If it does not fit, say so and offer the cut: what to drop, compress or move later.
- Sessions of 25 to 90 minutes. Hardest material where the learner says they think best.
- One review slot per week for older modules (see `spaced-review`). One checkpoint every two to four weeks: a timed mixed test or a small build.
- Last 15 to 20% of the time for practice under real conditions (past papers, mock exams, an end-to-end project).

## 5. Write the plan file

Use `templates/study-plan.md`. Keep it where the learner wants it (their notes folder or the current project). It is the single home for progress: tick modules, log checkpoint scores, record what was hard.

## 6. Keep it honest

- At each checkpoint: compare score and pace with the plan. Behind by more than a week: re-plan the remaining modules, do not just push dates.
- Two failed checks on one module: change the method (worked examples, a different source, teaching it back), not only the time.
- Exam facts (format, length, pass mark, syllabus version) come from the exam provider's current page, cited with date.

## Related

- Explaining a hard concept: the `explain-with-diagrams` skill.
- Review sessions and the deck: the `spaced-review` skill.
- Fitting study into the week with other work: the `plan-my-time` skill.
