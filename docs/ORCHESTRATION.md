# How Engineering Fabric decides what to load

You do not pick skills. The model does, using three pieces.

1. **A short block in your `CLAUDE.md`** (installed by the `setup` skill, removable). It tells the model: before changing code, config, schema or tests, invoke `engineering-fabric:engineering-workflow`. Questions, explanations and other non-engineering requests are answered directly.
2. **The coordinator, `engineering-workflow`.** It rates the change on six dimensions (blast radius, reversibility, trust boundary, data, novelty, verifiability). The result is three levels: assurance (how much proof), coordination (how much planning) and discovery (how many questions). It holds one table that maps signals to skills ("touches access checks" to `security`, "adds a migration" to `database-change`) and says to re-assess when new facts appear.
3. **A pre-edit gate (hook).** If the model states an assurance level of 1 or more but has loaded no depth skill, or the text of an edit contains risk words (tenant or access, money, schema, AI or KPI) and the matching skill is not loaded, the first edit is denied once per session. The denial quotes the skill's "Before you write the change" card. Reading the card at write time changed results far more than loading the skill early.

Packs are found the same way: three router skills (design, documents, learning) are discoverable; their member skills run only when the router sends the model there.

## Workers

`worker-contract` is what a delegated agent follows: change only the named files, run short checks in the foreground, report with evidence, do not start other agents or touch shared state. `delegate-and-gate` is the lead's side: when to delegate, how to write a brief, how to check a report. What is native Claude Code behaviour, what is this project's policy and what is mechanically enforced is spelled out in the "What is enforced" table of the `worker-contract` skill. In short: Claude Code lets subagents start subagents by default; the worker agent definition omits the spawning tool; a hook denies shell commands that launch a `claude` process from a subagent (a tripwire that can be bypassed); everything else is policy that the lead checks. **There is no worker isolation or sandbox, and background-run results are not assumed to reach the lead.**

## Switches

| switch | effect |
|---|---|
| `FABRIC_GATE=off` | gate does nothing |
| `FABRIC_GATE_LOG=<file>` | append one line per gate decision |
| `FABRIC_WORKER_GUARD=off` | guard does nothing |
| remove the CLAUDE.md block | discovery falls back to skill descriptions, which is weaker |

## Known limits

- Discovery by description alone was weak in testing (about 2 of 6 tasks); the CLAUDE.md block raised it to 6 of 6. Samples are small.
- The gate is a text heuristic. It can miss a risk that uses none of its words, and it can fire on a harmless edit that mentions one.
- The gate fails open when it cannot read the session transcript.
