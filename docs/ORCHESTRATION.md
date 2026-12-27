# How skills are chosen

You do not pick skills; the model does, using two pieces. Both come with the plugin.

1. **The guidance** (`core/hooks/guidance.md`, about 1,000 tokens). It puts quality first, tells the model to look at the whole skill list before a change that matters, and to take one skill per job: the project's own first, several together when they cover different risks. For a feature that many people or records depend on, it asks the model to think like a whole team first.
2. **One line per skill.** Thirteen skills the agent may choose, each naming the work it is for. The text of a skill is read only when it is loaded.

The model starts **one `qa-reviewer` agent** when you ask for an independent test, or once after a large change that moves money or stock, decides access or approvals, deletes data or lets a model act; then once more on the repairs. When a new screen, flow or assistant is ready to try, it offers once to have agents play its real users, and says what that costs. In testing it found real faults on two large builds and nothing extra on small ones, so small work never starts it.

```mermaid
sequenceDiagram
    participant Y as You
    participant A as Agent
    participant R as Reviewer
    Y->>A: "Have this independently tested"
    A->>R: the request and the rules
    R->>R: runs its own tests
    R-->>A: only defects it can show
    A->>A: checks and fixes them
    A-->>Y: what was found and what is open
```

This is selective coordination by guidance. No coordinator runs first, there is no scoring step and no required report format.

## How the guidance arrives

This is how it works in **Claude Code**. GitHub Copilot reads the same text as a plugin rule, which stays in its instructions for the whole session: [Compatibility](COMPATIBILITY.md#github-copilot).

Claude Code does not load a `CLAUDE.md` from a plugin, so the plugin has one start-up hook. It prints the file and does nothing else: no model call, no network, no installed program.

| moment | guidance |
|---|---|
| new session, `/clear` | given once |
| a long conversation is shortened (compaction) | given again, because the summary may drop it |
| resumed or forked session | not given again; it is in the saved conversation |
| subagent | not given; the agent is told to name the skills and rules it needs. A subagent hook would add a copy every time the agent continues |

## What is instruction and what is enforced

| kind | here |
|---|---|
| Instruction: the model may not follow it | the guidance, every skill, and "change no project file" for the reviewer (it has write and shell tools) |
| Check you can run: fails when the rule is broken | the two scripts in `ai-and-analytics`, and your own tests |
| Enforced by the tool | the reviewer has no tool for starting agents; your own permission settings |

For a hard limit, use permissions or a separate working copy.

## What the plugin cannot do

- **Guarantee a choice.** Whether the model loads a skill is its own judgement.
- **Arrive when hooks are off.** With `disableAllHooks`, a company policy that allows only managed hooks, or `claude --bare`, the guidance is missing. The skills still work, and `/engineering-fabric:setup` can put the text into a `CLAUDE.md` instead.
- **Switch off another plugin,** or the skills of a competing one. It can only say which skill to prefer.
- **Grant permissions** or install frameworks and tools.
- **Update itself** unless you turn on auto-update for its marketplace.
