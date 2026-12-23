# How Engineering Fabric decides what to load

Most requests need nothing from it. You do not pick skills; the model does, using two pieces.

1. **A short block in your `CLAUDE.md`** (about 325 tokens, installed by the `setup` skill, removable). It tells the model to work as it normally would, names the risks that have a skill, and says that an independent review is started only when you ask.
2. **Five one-line skill descriptions.** Each names a risk: access, data changes, money and state, metrics and AI, unfamiliar business areas. The matching skill is loaded once, before editing. Its text is short and complete; longer guides sit in `references/` for the rare case that needs them.

If you ask for an independent test or review, the model starts **one `qa-reviewer` agent**. It is not automatic: in testing it added cost without a measured gain on tasks the model already did well. Ask for it on large work where a mistake is expensive. It starts from the request and the business rules, runs its own cases and returns only defects it can show.

There is no scoring step, no required report format and no hook.

## What is instruction and what is enforced

| kind | here |
|---|---|
| Instruction: the model may not follow it | the block, every skill, and "change no project file" for the reviewer (it has write and shell tools) |
| Check you can run: fails when the rule is broken | the two scripts in `intelligence-native-engineering`, and your own tests |
| Enforced by the tool | the reviewer has no tool for starting agents; your own Claude Code permissions |

For a hard limit, use permissions or a separate working copy.

## Known limits

- Without the `CLAUDE.md` block, skills are found less often, above all by smaller models.
- Whether the model loads a skill is its own judgement. Nothing enforces it.
