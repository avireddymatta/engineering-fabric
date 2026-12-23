# Checking a skill before it is relied on

Read when a skill's rules or triggers are new or changed, before it replaces anything in the live configuration.

## Proportional, not ceremonial

| change | minimum check |
|---|---|
| wording that changes no rule | lint |
| new or changed description | lint, load, a handful of should-fire and should-not prompts |
| new or changed behaviour-shaping rule | the above, plus one control run without the rule and one run with it on a task that tempts the failure |
| a discipline the agent breaks under pressure | the above, plus a pressure scenario (below) |
| a pure reference module | one retrieval task: can the agent find and apply the fact from the pointer alone |

Upstream practice treats "no skill without a failing test first" as absolute and asks to delete untested work. This library keeps the idea (see the failure before writing the cure) and scales it to the change.

## The tools

- **Lint:** `node tools/lint-skills.mjs` checks frontmatter keys, name equals folder, description rules and length, SKILL.md size, missing `references/` and `scripts/` files named in the body, references to unknown skills, private-name leakage, and risky commands in markdown.
- **Load:** start a normal session with `claude --plugin-dir ./core` (or the pack folder) and confirm the skill appears and is chosen for a plain request.
- **Record what you tried:** note the prompt, what loaded, what was produced, and the limits (model, number of runs). Examples are in `docs/EVIDENCE.md`.

## Writing a behaviour check

1. **Control first.** Run the tempting task without the new guidance. If the failure does not occur, there is nothing to fix; do not write the rule.
2. **One fresh context per sample,** with the realistic surrounding context (the whole skill, not the rule alone).
3. **Read every output yourself.** Automatic matching counts quoted counter-examples and template echoes as hits.
4. **Variance is the signal.** When guidance binds, runs converge on one shape; five different shapes in five runs means the wording is not binding yet. Tighten the form before adding words.
5. Two or three runs show whether something is obviously wrong. They do not give a rate; record them as observations.

## Match the form to the failure

| what went wrong without guidance | form that works | form that backfires |
|---|---|---|
| the agent knows the rule but breaks it under pressure | a firm rule, the rationalisations it uses with their answers, warning signs | soft advice ("consider...") |
| the agent complies but the output has the wrong shape | a recipe: what the output is, its parts in order | a list of prohibitions |
| the agent omits an element it otherwise produces | a required slot in the template it fills | a reminder in prose |
| the right behaviour depends on a condition | a conditional on something observable ("if the brief names seams, use them") | a universal rule with exceptions |

A prohibition names the unwanted behaviour and can make it more available; use it for discipline and hard safety limits, paired with the positive target. Exception clauses inside a rule ("unless it matters") reopen negotiation; express a real exception as its own conditional.

## Pressure scenarios (for discipline rules)

Give a realistic task with combined pressures: time ("the demo is in ten minutes"), sunk cost ("I already wrote it, just add tests"), authority ("the lead says skip review"), fatigue (a long prior context). Record the exact words the agent uses to justify breaking the rule; answer those words in the skill's rationalisation list; re-run. Stop when a new run produces no new rationalisation.

## What a run must not do

No installs, no changes to the live configuration, no spending beyond the user's budget and runner limits, no subagent-heavy batches on a subscription. A host-behaviour claim (hooks, tool restrictions, nested agents) is observed once in a normal session and written down with what was seen; an ambiguous observation is recorded as unverified.
