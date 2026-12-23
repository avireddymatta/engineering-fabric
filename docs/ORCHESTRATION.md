# How Engineering Fabric decides what to load

Most requests need nothing from it. You do not pick skills; the model does, using two pieces.

1. **A short block in your `CLAUDE.md`** (about 320 tokens, installed by the `setup` skill, removable). It tells the model to work as it normally would, names the seven risks that have a skill, and says that an independent review is started only when you ask.
2. **Seven one-line skill descriptions.** Each names a risk: access, data changes, money and state, metrics and AI, screens and print, unfamiliar business areas, testing. The matching skill is loaded once, before editing. Its text is short and complete; longer guides sit in `references/` for the rare case that needs them.

If you ask for an independent test or review, the model starts **one `qa-reviewer` agent**. It is not automatic: in testing it added cost without a measured gain on tasks the model already did well. Ask for it on large work where a mistake is expensive. It starts from the request and the business rules, runs its own cases and returns only defects it can show.

There is no scoring step, no required report format and, in the core plugin, no hook.

## What is instruction and what is enforced

| kind | in the core plugin |
|---|---|
| Instruction: the model may not follow it | the block, every skill, and "change no project file" for the reviewer (it has write and shell tools) |
| Check you can run: fails when the rule is broken | the probe scripts in `testing` and `intelligence-native-engineering`, and your own tests |
| Enforced by the tool | the reviewer has no tool for starting agents; your own Claude Code permissions |

For a hard limit, use permissions or a separate working copy.

## Optional packs

Router skills (design, documents, learning) are found from the request; they send the model to one member skill. The style pack is explicit-only. `engineering-fabric-specialists` holds the longer engineering guides (planning, debugging, review, performance, releases, research, delegation) and these extra parts:

- **Worker agent and contract** for delegated work with a written brief. It has no tool for starting agents. There is no isolation or sandbox.
- **Worker guard** (hook): denies a shell command that launches a `claude` process from a subagent. A tripwire that can be got around. Off: `FABRIC_WORKER_GUARD=off`.
- **Pre-edit gate** (hook): off unless `FABRIC_GATE=on`. It pauses the first edit whose text contains risk words until a matching skill is loaded. In testing it gave false alarms and no measured gain. `FABRIC_GATE_LOG=<file>` records its decisions; it says once on stderr when it cannot read the session transcript.
- **The coordinator of version 0.1** (`engineering-workflow`) and three general skills, explicit-only, for people who want that process.

## Known limits

- Without the `CLAUDE.md` block, skills are found less often, above all by smaller models.
- Whether the model loads a skill is its own judgement. Nothing enforces it.
