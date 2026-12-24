# How Engineering Fabric decides what to load

Most requests need nothing from it. You do not pick skills; the model does, using two pieces.

1. **A short block in your `CLAUDE.md`** (about 610 tokens, installed by the `setup` skill, removable). It tells the model to work as it normally would and to look at the whole skill list, whatever the source, before a change that matters: one skill per job, the project's own first, several together when they cover different risks. For a feature that many people or records depend on, it asks the model to think like a whole team first: missing rules, who may do what, stored data, repeats, failure, the screen, connections.
2. **Five one-line skill descriptions.** Each names a risk: access, data changes, business rules, AI and analytics, unfamiliar business areas. The matching skills are loaded once, before editing. Its text is short and complete; longer guides sit in `references/` for the rare case that needs them.

The model starts **one `qa-reviewer` agent** when you ask for an independent test, or once after a large change that moves money or stock, decides access or approvals, deletes data or lets a model act. In testing it found real faults on two large builds and nothing extra on small ones, so small work never starts it. It starts from the request and the business rules, runs its own cases and returns only defects it can show.

This is selective coordination by guidance. There is no coordinator that runs first, no scoring step, no required report format and no hook. In a small test on 24 December 2026 (24 ordinary requests, mostly one run each), models picked fitting skills from about 90 installed ones even without the block, and loaded none for trivial requests. The wording of the block has changed since, and whether it improves finished work is not measured.

## What is instruction and what is enforced

| kind | here |
|---|---|
| Instruction: the model may not follow it | the block, every skill, and "change no project file" for the reviewer (it has write and shell tools) |
| Check you can run: fails when the rule is broken | the two scripts in `ai-and-analytics`, and your own tests |
| Enforced by the tool | the reviewer has no tool for starting agents; your own Claude Code permissions |

For a hard limit, use permissions or a separate working copy.

## Known limits

- Without the `CLAUDE.md` block, skills are found less often, above all by smaller models.
- Whether the model loads a skill is its own judgement. Nothing enforces it.
