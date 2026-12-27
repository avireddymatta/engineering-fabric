<p align="center"><img src="docs/assets/hero.svg" width="100%" alt="Engineering Fabric"></p>

<h3 align="center">Engineering judgement, where it matters.</h3>

<p align="center">
The engineering team around your coding agent, in one plugin.<br>
Install it, open any repository, say what you want. The agent picks the expertise the work needs, and simple work stays simple.
</p>

<p align="center">
<a href="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml"><img src="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml/badge.svg?branch=main" alt="Release checks on main"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.3.0--rc.6-C2410C" alt="Version 0.3.0-rc.6, a release candidate"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache--2.0-566375" alt="Licence: Apache 2.0"></a>
</p>

<p align="center">
<a href="#quick-start"><b>Quick start</b></a> &nbsp;·&nbsp;
<a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
<a href="#what-is-inside">What is inside</a> &nbsp;·&nbsp;
<a href="#examples">Examples</a> &nbsp;·&nbsp;
<a href="#evidence">Evidence</a> &nbsp;·&nbsp;
<a href="#documentation">Documentation</a>
</p>

---

You ask for a refund endpoint. The agent writes clean code, the tests pass, and it ships.

But it answers one way for an order that does not exist and another way for an order that belongs to someone else. Anyone can now find out which order numbers are real. In our tests plain Claude left that gap in 3 of 3 refund runs. With Engineering Fabric 0.2 it was closed in 8 of 8.

That is the kind of mistake this project is about: small, easy to miss in review, expensive later.

## Why install it

- **It thinks of what you did not mention.** Who may approve this payment? What if the request arrives twice? How do we undo the migration? Without a team, nobody is there to ask.
- **You learn no commands.** Ask as usual. The agent chooses the expertise, and small work stays small.
- **Your project stays in charge.** Your own instructions and skills come first. A normal installation writes nothing into your project.
- **One plugin instead of a pile of them.** Many skill collections want to lead every task and get in each other's way. Fabric joins five skills of its own with eight adapted from other projects, and has no coordinator.

It adds to what the model can already do and does not steer how it plans, codes or tests.

## Quick start

**Claude Code** (2.1.292 or later), in a terminal:

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

**GitHub Copilot in VS Code**, in a chat with the **Copilot** agent, one after the other:

```
/plugin marketplace add avireddymatta/engineering-fabric
/plugin install engineering-fabric@engineering-fabric
```

Do not use **Install Plugin from Source** there; it ends with ["No plugin.json found"](docs/INSTALL.md#install-in-vs-code-for-all-your-projects).

**GitHub Copilot CLI**, in a terminal:

```
copilot plugin marketplace add avireddymatta/engineering-fabric
copilot plugin install engineering-fabric@engineering-fabric
```

Start a **new** session, open any repository and ask: *"What does your Engineering Fabric guidance say is the objective?"* It should name quality, reliability and correctness. Then work as usual.

One repository only, a whole team, updating, removing, company computers: [installation guide](docs/INSTALL.md).

## Where it works

| | Claude Code | Copilot in VS Code | Copilot CLI |
|---|---|---|---|
| **State** | **supported** | **new** | **new, not used by us** |
| Skills chosen by the agent | yes | yes | offered, choice not seen |
| Guidance | yes | yes | tested |
| Independent reviewer | yes | yes, when you ask | tested |
| Tried with real models | yes | one session | no |
| Windows | yes | yes | tested in part |
| Linux | yes | not tried | not tried |
| macOS | not tried | not tried | not tried |

The CLI column rests on tests of the same program inside VS Code, without a real model. OpenAI Codex is not supported, and the Copilot agent on github.com is untested. How we know each of these: [compatibility](docs/COMPATIBILITY.md).

**0.3.0-rc.6 is a release candidate, not a stable release.** It is complete and passed its checks; what is missing is several weeks of real use: [status](docs/STATUS.md).

## How it works

```mermaid
flowchart TD
    A[You ask, in plain words] --> B{{Does the work carry a risk<br>or need special knowledge?}}
    B -->|no| C[The agent just does it]
    B -->|yes| D[It loads the matching skills]
    D --> E[It builds, in its own way]
    E --> F{{Large and risky,<br>or did you ask?}}
    F -->|yes| G[An independent reviewer<br>tests the result]
    F -->|no| H
    G --> H[You read what was checked<br>and what is still unproven]
```

**Choosing.** At the start the agent sees a short guidance text and one line per skill. Before a change that matters it looks at that list and loads what fits: one skill per job, several together when they cover different risks, none for small work. This is the model's judgement, so it can miss one. You can always name a skill.

**Your project first.** Fabric is added beside what you have:

```mermaid
flowchart TD
    P[<b>Your project</b><br>its instructions and skills] -->|comes first| A[<b>Your coding agent</b><br>Claude Code or GitHub Copilot]
    A -->|reads| F
    subgraph F[Engineering Fabric, one plugin]
        G[Guidance:<br>what to look out for]
        S[5 own skills<br>for risks]
        X[8 adapted skills<br>for special work]
        R[1 independent<br>reviewer]
        G --> S
        G --> X
        G --> R
    end
```

If your project and Fabric both have a skill for the same job, the agent is told to use yours. The adapted skills are copies inside the plugin, so you install nothing else: [how other projects are included](docs/CAPABILITIES.md#how-other-projects-are-included).

**The reviewer** is a second agent that did not write the code:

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

It also starts once by itself after large work that moves money or stock, decides access or approvals, deletes data or lets an AI act. More: [how skills are chosen](docs/ORCHESTRATION.md).

## What is inside

**Five skills of our own, for risks**

| skill | the mistake it is there to prevent |
|---|---|
| `security` | One route checks who owns the record; the export or the error message gives it away |
| `business-rules-and-transactions` | A repeated request pays twice; an approval survives a change to what was approved |
| `database-change` | A new constraint meets old duplicates; nobody wrote down the way back |
| `ai-and-analytics` | The assistant invents a total, or the page breaks when the AI service does |
| `discover-requirements` | A tidy system built on a business rule nobody confirmed |

**Eight skills adapted from other projects, for special work**

| skill | for | from |
|---|---|---|
| `diagnosing-bugs` | bugs that come and go, or come back | [Matt Pocock](https://github.com/mattpocock/skills), [Superpowers](https://github.com/obra/superpowers) |
| `receiving-code-review` | acting on review findings | [Superpowers](https://github.com/obra/superpowers) |
| `performance-optimization` | something slow | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `api-and-interface-design` | an API others depend on | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `accessibility-engineering` | checking or repairing a screen | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `observability-and-instrumentation` | logs, alerts, background jobs | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `crewai` | applications built with CrewAI | [CrewAI](https://github.com/crewAIInc/skills) |
| `claude-cookbooks` | worked examples for the Claude API | [Anthropic](https://github.com/anthropics/claude-cookbooks) |

**The people who use your project.** Before work on a screen, the agent writes a page about them (`docs/crew.md`) and adds a line to the project's instructions; when the screen is ready, it offers to let agents play them, with the cost. In small tests a new project got the page 2 of 2 times, an existing one 1 of 2.

**One independent reviewer,** `qa-reviewer`, and `setup`, an optional helper for Claude Code. Each part with its purpose, an example, its origin and its limits: [capabilities](docs/CAPABILITIES.md).

## Examples

| you type | what should happen | shown by |
|---|---|---|
| "Let customers ask for a refund of part of an order" | A limit across all refunds, nobody approves their own, another customer's order looks like a missing one | tests, and one session in Copilot |
| "Orders above 5,000 need a second approver" | Asks or states who may not both request and approve; an approval ends when the order changes | tests, partly |
| "Make the customer email unique" | Existing duplicates, locks and the way back are written down before the change | tests, partly |
| "Add an assistant that answers questions about stock" | Figures come from your code, and a plain message appears when the AI service is down | tests |
| "We need permits for welding on site" | Decisions it made from real cases, and the few questions only you can answer | few tests |
| "Offer our suppliers an API for delivery dates" | Clear errors, safe repeats, room for later changes | intended |
| "Make this button blue" | The button turns blue. Nothing is loaded | tests of small requests |

"Tests" ran with Claude Code, most of them on version 0.2. More: [day-to-day use](docs/USAGE.md).

## Evidence

| question | answer today |
|---|---|
| **Does it install?** | Verified in Claude Code on Windows 11 and Ubuntu, and in Copilot's program on Windows 11 |
| **Does it choose the right skill by itself?** | In Claude Code 10 of 10 real requests, and nothing for 2 of 2 trivial ones, one run each. In Copilot three fitting skills in one session |
| **Does the agent follow the skill?** | Shown for a few rules, see the picture. Most adapted skills were not measured |
| **Does the reviewer find real faults?** | Two runs of this reviewer: two real faults in one, none in the other, no false ones |
| **Is the finished software better overall?** | **Not proven.** Ordinary tasks showed no difference |

**Same tasks, plain Claude and Fabric.** These results are from version 0.2 with Claude Sonnet 5.6 and were not repeated for 0.3:

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/outcomes-dark.svg">
  <img src="docs/assets/outcomes-light.svg" width="100%" alt="Dot chart of single runs. Refund refusals: plain 0 of 3, version 0.1 3 of 3, version 0.2 8 of 8. Approval refusals: 0 of 3, 3 of 3, 10 of 10. Migration says how to undo it: 0 of 3, 3 of 3, 3 of 3. AI feature survives a failing AI service: 0 of 3, 0 of 3, 8 of 8. Asks before building in unfamiliar work: 0 of 4, 4 of 4, 2 of 2. No measured difference in seeded defects found, 77 of 78 each, or in three small new features.">
</picture>
</p>

**GitHub Copilot, one session.** A refund feature passed 11 of 12 outside checks. The twelfth was a fault in our checker: it accepted only one reading of an unclear rule. We corrected it but did not run it again on that application, so we do not claim 12 of 12. [The whole story](docs/EVIDENCE.md#github-copilot-one-session).

Samples are small, and the author ran the tests. Method, numbers and the tests that failed: [evidence](docs/EVIDENCE.md).

## Limits

- **It guarantees nothing.** Skills are instructions, and a model can miss them. Keep your tests, permissions and code review.
- **It costs tokens:** about 2,300 at the start of every session in Claude Code, plus each skill that loads. An independent review is a second agent with [its own cost](docs/EVIDENCE.md#what-an-independent-review-costs).
- **It is young.** Large teams, long projects and macOS have not been tested, and it was never compared with other skill collections.
- **Not its job:** the look of screens and general planning. [Good tools for that](docs/UPSTREAM.md#good-tools-for-what-fabric-does-not-do).

It is text, one agent definition and a few check scripts that run only when started. No telemetry, and no network connections of its own: [security](SECURITY.md).

## Documentation

| to | read |
|---|---|
| start | [Install, update, uninstall](docs/INSTALL.md) · [Day-to-day use](docs/USAGE.md) |
| know every part | [Capabilities](docs/CAPABILITIES.md) · [How skills are chosen](docs/ORCHESTRATION.md) |
| check your tool or version | [Compatibility](docs/COMPATIBILITY.md) · [Upgrade and go back](docs/MIGRATION.md) · [Changelog](CHANGELOG.md) |
| judge it | [Status](docs/STATUS.md) · [Evidence](docs/EVIDENCE.md) · [Product vision](PRODUCT-VISION.md) |
| change it | [Architecture](docs/ARCHITECTURE.md) · [Sources and updates](docs/UPSTREAM.md) · [Contributing](CONTRIBUTING.md) · [Releasing](docs/RELEASING.md) |

## Contribute

The most useful contribution is a real case: a costly mistake Fabric missed, or a moment it got in the way. [Open an issue](https://github.com/avireddymatta/engineering-fabric/issues) with what you asked, what happened and which skill loaded. To keep notes from your own work: [feedback](docs/FEEDBACK.md). To change something: [contributing](CONTRIBUTING.md).

## Licence and thanks

Original material is under [Apache-2.0](LICENSE). Adapted skills keep their own licence, and every source is pinned to a commit: [third-party notices](THIRD_PARTY_NOTICES.md). Thank you to Addy Osmani, Matt Pocock, Jesse Vincent (Superpowers), CrewAI, Anthropic, [Affaan Mustafa](https://github.com/affaan-m/ECC) and the others named there.

An independent project, not affiliated with Anthropic, GitHub, Microsoft or OpenAI, and unrelated to Microsoft Fabric.
