# Writing a description that triggers

Read when writing or changing a skill's `name` or `description`, or when a skill fires on the wrong prompts or not at all.

## What the description is for

The host lists every auto skill's name and description to the model on every turn; the body loads only after the model decides to use the skill. So the description has one job: let the model recognise, from the user's words and the task, that this skill applies now. Every character is paid on every turn, by every session.

Claude Code specifics (verified 2026-12-20 against https://code.claude.com/docs/en/skills): skill descriptions are loaded into context and the full body loads only when invoked; a skill with `disable-model-invocation: true` has its description kept out of context. Each entry's `description` plus `when_to_use` is cut at 1,536 characters in the listing. The whole listing has a character budget of 1% of the model's context window; when it overflows, Claude Code drops descriptions (names stay), least-invoked skills first, so put the key trigger words first. After auto-compaction it re-attaches the most recent invocation of each skill, keeping its first 5,000 tokens, within 25,000 tokens for all re-attached skills together; put the rules that must survive near the top of `SKILL.md`.

## Rules

1. **Start with "Use when"** and name situations, not topics: "Use when adding or changing tests, choosing what to test...", not "Testing best practices".
2. **Use the words people type.** Verbs and nouns from real requests ("fix", "rename", "flaky", "migration", "who calls"). Symptoms beat categories.
3. **One trigger per branch.** Synonyms for one situation are one branch; genuinely different situations are separate triggers.
4. **One "Not for" clause** naming the nearest neighbour skill, so the two do not compete: "Not for proving a finished change before calling it done (the verify-and-report skill)."
5. **At most one clause of outcome**, never the steps. Superpowers recorded a case where a description summarising "review between tasks" led the model to do one review instead of the two the body required; the body became a document the model skipped.
6. **Concrete beats loud.** Capital letters and "ALWAYS" do not substitute for the right nouns. Anthropic's skill-creator notes that models tend to under-trigger skills and suggests slightly assertive descriptions; in this library that is done by naming more real situations, within the length budget.
7. **Third person, no "I" or "you can".**
8. **Name:** lowercase letters, digits and hyphens, equal to the folder name, describing the job (`code-exploration`, not `helpers`).

## Budgets (enforced by the library lint)

| kind | description length | listing cost |
|---|---|---|
| coordinator | at most 350 characters | every turn |
| auto skill | 200 to 450 characters, "Use when", one "Not for" | every turn |
| explicit-only (pack) | at most 600 characters, `disable-model-invocation: true` | none: absent from the model's list |

## Diagnosing trigger problems

| symptom | likely cause | fix, then re-check |
|---|---|---|
| never fires | trigger words do not match how people ask; a broader neighbour wins | add the real phrasing; sharpen the neighbour's "Not for" |
| fires on everything | a generic trigger ("when writing code") | narrow to situations; move general advice into the coordinator or drop it |
| fires, then is ignored | the description already says enough, or the body is too long to attend to | remove steps from the description; move depth to references |
| two skills fire together | overlapping triggers | merge them, or give each a "Not for" naming the other |

Description-only discovery can be unreliable even when the wording is good. This library observed the coordinator invoked on 2 of 6 code prompts with a rewritten description and 6 of 6 with a one-line session-start hook added (practical log, 2026-12-20, n = 9, observations not rates). Hooks are a user decision.
