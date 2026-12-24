# Capabilities: what is inside and how it works

Engineering Fabric 0.3 is one Claude Code plugin with 14 skills, 1 reviewer agent and one small start-up hook. It is mostly plain text that Claude reads at the right moment. Nothing runs in the background.

**One installation is everything.** No setup command, no change to your `CLAUDE.md`, no other plugin. It does not download or connect anything else, then or later.

## How it works

1. **You install the plugin** and start a new session.
2. **At the start, the plugin gives Claude its guidance**: care for quality first, look at the whole skill list, think like a whole team where it matters, let the project's own rules win. The hook prints one text file and does nothing else. It does so once per conversation, again after `/clear` and after Claude Code shortens a long conversation. A resumed session still has it.
3. **You ask for work as usual.** You do not name a skill. Claude sees the guidance and one line per skill, about 2,300 tokens in all.
4. **Claude decides what the work needs.** Small work loads nothing. A refund loads `business-rules-and-transactions`; a supplier approval may load three or four skills for different risks.
5. **Claude does the work with its own judgement.** A skill adds rules about mistakes that are costly and easy to miss.
6. **An independent review** by the `qa-reviewer` agent starts when you ask, or once after a large change with serious consequences.

This is guidance, not a lock: Claude can miss a skill or a rule. Keep your own tests, permissions and code review. More: [ORCHESTRATION.md](ORCHESTRATION.md).

## What is inside

| plugin | folder | skills | Claude chooses | you type the name |
|---|---|---|---|---|
| `engineering-fabric` | `core` | 14 | 13 | 1 |

### Risks: our own skills

| skill | loads when the work touches | say, for example | what it reminds Claude to check |
|---|---|---|---|
| `security` | who may see or do something, somebody's record, logins, outside input, personal data | "Let area managers see orders of their depots" | an export, a list or an error message that gives away another person's data |
| `business-rules-and-transactions` | limits, balances, approvals, status steps, cancellations, repeated requests, in any field | "A changed leave request must be approved again" | doing something twice, passing a limit, approving your own request, an approval that survives a change |
| `database-change` | tables, migrations, constraints, stored data | "Make the email unique" | breaking existing rows, blocking a live table, no way back |
| `ai-and-analytics` | a metric or forecast, an AI feature on application data, or making one measurably better | "Add an assistant that answers stock questions" | invented figures, AI acting without a check, a page that fails when the AI service does |
| `discover-requirements` | a business area with unspoken rules, or a decision only the owner can take | "We need hot work permits" | a tidy system built on a rule nobody confirmed |

### Special work: skills adapted from other projects

| skill | loads for | from |
|---|---|---|
| `diagnosing-bugs` | a bug that comes and goes, returns, or survived a first fix | Matt Pocock, with techniques from Superpowers |
| `receiving-code-review` | review findings that are about to be acted on | Superpowers, rewritten shorter |
| `performance-optimization` | something slow, or a speed target | Addy Osmani |
| `api-and-interface-design` | an API, webhook or integration others depend on | Addy Osmani |
| `accessibility-engineering` | checking or repairing the accessibility of a screen | Addy Osmani |
| `observability-and-instrumentation` | logs, metrics, alerts, background jobs | Addy Osmani |
| `crewai` | building with the CrewAI framework: 15 official guides behind one entry | CrewAI |
| `claude-cookbooks` | worked examples for AI features on the Claude API: 17 examples | Anthropic |

They are copies at a fixed commit, with their licence and a list of what we changed in each skill's `SOURCES.md`. AutoResearch's way of improving by experiment is in `ai-and-analytics`, in our own words.

**What does not come with them:** CrewAI itself, Python, a Claude API key, a database or browser tools. A project that uses those brings its own.

### The reviewer and setup

| part | how | what it does |
|---|---|---|
| `qa-reviewer` (agent) | "Get an independent review of this", or by itself once after large, consequential work | tests finished work in its own context: good, bad, breaking, boundary and people cases, starting from your request and business rules. It reports only defects it can show |
| `setup` (skill, optional) | type `/engineering-fabric:setup` | reports conflicts, and removes the `CLAUDE.md` block of an earlier version after a yes |

The reviewer is told not to change project files, but it has file and shell tools, so this is an instruction and not a lock.

### Left to others

Planning, `/code-review` and `/simplify` are built into Claude Code. How screens look is decided by your project's design system. Your project's own skills and instructions always win.

### Small scripts

They run only when you or Claude start them. The guidance and the skills need none of them.

| where | what | needs |
|---|---|---|
| `setup/scripts` | the conflict report and removal of an old block | Node 18 |
| `ai-and-analytics/scripts` | a check of metric definitions and a forecast backtest | Node 18 |
| `database-change/scripts` | PostgreSQL examples and health queries | PostgreSQL |
| `accessibility-engineering/scripts` | automated page checks; downloads two npm tools, so Claude is told to ask first | Bash, npx |
| `diagnosing-bugs` | a template for steps a person must do, and a finder for tests that spoil each other | Bash |

## What the tests showed

Version 0.2 was compared with plain Claude in small tests. **0.3 was not compared again.**

| part | result |
|---|---|
| `security`, `business-rules-and-transactions` | clear gain in refusing what must be refused; the other rules were not tested alone |
| `database-change` | gain on one task |
| `ai-and-analytics` | clear gain for AI features; none shown for metrics |
| `discover-requirements` | likely gain, few runs |
| `qa-reviewer` | found real faults on two large builds; no gain shown on small ones. Its 0.3 text has not been tried on a real build |
| the eight adapted skills | chosen for their content; **no gain measured** |

Details and limits: [EVIDENCE.md](EVIDENCE.md). What earlier versions had: [MIGRATION.md](MIGRATION.md#what-was-removed-in-03-and-how-to-get-it-back).
