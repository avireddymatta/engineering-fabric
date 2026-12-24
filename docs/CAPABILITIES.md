# Capabilities: what is inside and how it works

Engineering Fabric 0.3 is one Claude Code plugin with 6 skills, 1 reviewer agent and no hooks. It is mostly plain text that Claude reads at the right moment. Nothing runs in the background.

**Does it download other public skills? No.** Installing it copies this plugin only. It does not fetch, install or connect anything else, then or later.

## How it works

1. **You install the plugin.** Claude Code now knows its skills and its agent.
2. **You run `/engineering-fabric:setup` once.** It checks for conflicts with what you already have. If you say yes, it adds a short block to your `CLAUDE.md`.
3. **You ask for work as usual.** You do not name a skill. In every session Claude sees only the block and one line for each skill and the agent, about 860 tokens in all.
4. **Claude decides whether a risk is really there.** Most tasks load nothing. If the work touches, say, a refund, it reads the `money-and-state` skill once, before editing.
5. **Claude does the work with its own judgement.** The skill adds a few rules about mistakes that are costly and easy to miss. A few longer guides are opened only for unusual cases.
6. **If you ask for an independent review,** Claude starts the `qa-reviewer` agent. It never starts by itself.

Example: *"Let customers cancel part of an order and get a refund."* Claude loads `money-and-state`. The rules remind it that refunds together cannot exceed what was paid, that the same request sent twice pays once, and that another customer's order is refused exactly like one that does not exist.

Skills are instructions, not locks: Claude can miss one. Keep your own tests, permissions and code review. More: [ORCHESTRATION.md](ORCHESTRATION.md).

## What is inside

| plugin | folder | skills | Claude chooses | you type the name |
|---|---|---|---|---|
| `engineering-fabric` | `core` | 6 | 5 | 1 |

### Five risk skills, chosen by Claude

| skill | loads when the work touches | say, for example | what it guards against |
|---|---|---|---|
| `security` | who may see or do something, somebody's record, outside input | "Let area managers see orders of their depots" | an export, a list or an error message that gives away another person's data |
| `money-and-state` | money, stock, hours, approvals, status, repeated requests | "Add partial refunds" | paying twice, passing a limit, an approval that survives a change |
| `database-change` | tables, migrations, constraints, stored data | "Make the email unique" | breaking existing rows, blocking a live table, no way back |
| `intelligence-native-engineering` | a metric or forecast, or an AI feature that uses application data | "Add an assistant that answers stock questions" | invented figures, AI acting without a check, a page that fails when the AI service does |
| `discover-requirements` | a business area with unspoken rules, or a decision only the owner can take | "We need hot work permits" | a tidy system built on a rule nobody confirmed |

### Two parts you start yourself

| part | how | what it does |
|---|---|---|
| `setup` (skill) | type `/engineering-fabric:setup` | reports conflicts and older versions; adds, replaces or removes the `CLAUDE.md` block, only after a yes |
| `qa-reviewer` (agent) | "Get an independent review of this" | tests finished work in its own context: good, bad, breaking, boundary and people cases, starting from your request and business rules. It reports only defects it can show |

The reviewer is told not to change project files, but it has file and shell tools, so this is an instruction and not a lock.

### Small scripts

They need Node 18 or later, except the SQL files, and run only when you or Claude start them.

| where | what |
|---|---|
| `setup/scripts` | the conflict report and the block installer |
| `intelligence-native-engineering/scripts` | a check of metric definitions and a forecast backtest |
| `database-change/scripts` | PostgreSQL examples and health queries |

The test probes in `tools/probes` are for maintaining Fabric and are **not installed** ([what they do](../tools/probes/README.md)).

## Internal and external skills

| kind | what it is | how you get it |
|---|---|---|
| **Internal** | the 6 skills and the agent above | installed with the plugin |
| **Outside ideas, already inside** | our skills restate good ideas from public projects. Two SQL example files are copied, with their licence. All of it is already in this repository | nothing to do; [sources and licences](UPSTREAM.md#where-the-five-skills-come-from) |
| **Outside tools we suggest** | separate projects for work Fabric leaves out: hard bugs, public APIs, visual design, documents | you choose and install each one yourself; [the list](UPSTREAM.md#good-tools-for-what-fabric-does-not-do) |
| **Built into Claude Code** | planning, `/code-review`, `/simplify`, `/security-review` | already there |
| **Your own** | skills you or your project already have | untouched; your project's instructions win |

Our copies do not follow the public projects by themselves. A maintainer can run a read-only check to see what changed there, reads it, and takes only what is useful. You receive that as a new Fabric version.

## What the tests showed

Version 0.2 was compared with plain Claude in small tests. **0.3 was not compared again;** its skill texts are nearly the same.

| part | result |
|---|---|
| `security`, `money-and-state` | clear gain in refusing what must be refused; the other money rules were not tested alone |
| `database-change` | gain on one task |
| `intelligence-native-engineering` | clear gain for AI features; none shown for metrics |
| `discover-requirements` | likely gain, few runs |
| `qa-reviewer` | found real faults on two large builds; no gain shown on small ones. Its 0.3 text has not been tried on a real build |

Details and limits: [EVIDENCE.md](EVIDENCE.md). What earlier versions had and how to get it back: [MIGRATION.md](MIGRATION.md#what-was-removed-in-03-and-how-to-get-it-back).
