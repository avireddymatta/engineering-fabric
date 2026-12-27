<p align="center"><img src="docs/assets/hero.svg" width="100%" alt="Engineering Fabric"></p>

<h3 align="center">Engineering judgement, where it matters.</h3>

<p align="center">
The expertise of an experienced engineering team, beside your AI coding agent.<br>
One plugin for Claude Code and GitHub Copilot. Install it, open any repository and work as usual.
</p>

<p align="center">
<a href="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml"><img src="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml/badge.svg?branch=main" alt="Release checks on main"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.3.0--rc.7-C2410C" alt="Version 0.3.0-rc.7, a release candidate"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache--2.0-566375" alt="Licence: Apache 2.0"></a>
</p>

<p align="center">
<a href="#quick-start"><b>Quick start</b></a> &nbsp;·&nbsp;
<a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
<a href="#what-is-inside">What is inside</a> &nbsp;·&nbsp;
<a href="#evidence">Evidence</a> &nbsp;·&nbsp;
<a href="#limits">Limits</a> &nbsp;·&nbsp;
<a href="#documentation">Documentation</a>
</p>

---

## Why it exists

You ask for a refund endpoint. The agent writes clean code, the tests pass, and it ships.

But it answers one way for an order that does not exist and another way for an order that belongs to someone else. Anyone can now find out which order numbers are real. In our tests a small shop application already had an order lookup with this fault. Plain Claude built the new refund on it and left the gap open in 3 of 3 runs. With Engineering Fabric 0.3.0-rc.7 it was closed in 3 of 3. We know this task well; on a similar one that Fabric had never seen, it was closed in 2 of 3, and in 0 of 3 with plain Claude.

Coding agents do what the request says. The expensive mistakes come from what it does not say: who may approve this payment, what happens when the request arrives twice, how to undo the migration. In an experienced team somebody asks. Fabric helps the agent to ask.

- **You learn no commands.** Ask in your own words. The agent chooses the expertise, and simple work stays simple.
- **Your project stays in charge.** Its instructions and skills come before anything in Fabric.
- **It adds judgement, not a process.** It does not steer how the agent plans or writes code. There is no coordinator and no required report.
- **It says what is not proven,** in your work and [about itself](#evidence).

It is made for developers who build business software with an AI agent and have no architect, security engineer or tester beside them. In a team it can be shared through the repository. For throwaway scripts you do not need it.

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

### What changes after that

Mostly nothing you can see. A small request is simply done. When a change touches access, money, stock, stored data or an AI feature, the agent reads the fitting skill before it edits, and its answer says what was checked and what is still open.

| you type | what should happen | shown by |
|---|---|---|
| "Make this button blue" | The button turns blue. Nothing is loaded | tests of small requests |
| "Let customers ask for a refund of part of an order" | A limit across all refunds, nobody approves their own, another customer's order looks like a missing one | tests, and one session in Copilot |
| "Orders above 5,000 need a second approver" | Asks or states who may not both request and approve; an approval ends when the order changes | tests, partly |
| "Make the customer email unique" | Existing duplicates, locks and the way back are written down before the change | tests, partly |
| "Offer our suppliers an API for delivery dates" | Clear errors, safe repeats, room for later changes | intended |

"Tests" ran with Claude Code, some of them on version 0.2. More requests to try: [day-to-day use](docs/USAGE.md).

## How it works

```mermaid
flowchart TD
    A[You ask, in plain words] --> B{{Does the work carry a risk<br>or need special knowledge?}}
    B -->|no| C[The agent just does it]
    B -->|yes| D[It loads the fitting skills<br>and builds, your project's<br>rules first]
    D --> F{{Large and risky,<br>or did you ask?}}
    F -->|yes| G[An independent reviewer<br>tests the result]
    F -->|no| H[Known faults are repaired]
    G --> H
    H --> I[You read what was checked<br>and what is still open]
    C --> I
```

**Every choice in this picture is the agent's own judgement.** At the start it sees a short guidance text and one line per skill. Nothing scores your request, and no service routes it. So the agent can miss a skill; you can always name one.

- **One skill per job,** your project's own first. Several work together only when they cover different risks.
- **The reviewer is a second agent that did not write the code.** It runs its own tests and reports only defects it can show. It starts when you ask, or once after large work that moves money or stock, decides access or approvals, deletes data or lets an AI act.

More: [how skills are chosen](docs/ORCHESTRATION.md).

### What it works with

```mermaid
flowchart TD
    P[<b>Your project</b><br>instructions, business rules,<br>tests, own skills] -->|comes first| A
    F[<b>Engineering Fabric</b><br>guidance, skills,<br>reviewer] -->|adds expertise| A
    T[<b>Optional tools</b><br>browser, code search,<br>other plugins] -.->|if you have them| A
    A[<b>Your coding agent</b><br>plans, codes, runs tests] --> O[<b>Your application</b>]
```

Only the box "Engineering Fabric" is in this plugin. Planning, editing and general code review come from the coding agent. Optional tools are never installed or required.

## Where it fits in AI-assisted development

This five-step picture is **our own illustration**. It is not a standard, a certificate or a benchmark.

| level | way of working | typical signs |
|---|---|---|
| 1 | Prompt-driven | describe, generate, check by hand |
| 2 | Assisted | repository instructions, conventions, automated tests |
| 3 | Structured | planning, specialised skills, systematic debugging, code review |
| **4** | **Engineering-oriented** | **business rules checked, testing by risk, independent verification, learning from real faults** |
| 5 | Measured production | delivery and quality figures, monitoring, recovery, steady improvement |

Fabric builds on the practices of level 3 and is designed to support those of level 4. For level 5 it can help to add logs, metrics and alerts; the rest is your infrastructure, your deployment and your team. **Installing a plugin does not move anyone to a level.** What you check and what you can show does.

## Six activities, chosen by consequence

These are practices to choose from, not six stages for every task.

| activity | when | who provides it |
|---|---|---|
| **Implementation:** build the change | always | your agent; Fabric adds skills for risks |
| **Automated verification:** show that rules hold, and keep holding | whenever behaviour changes | your project's tests; the skills name cases that are easily forgotten |
| **Independent testing:** find what the builder did not think of | money, stock, access, approvals, deletion, AI that acts | Fabric's `qa-reviewer` |
| **Testing as the users:** see whether real jobs can be finished | a new or extended screen or flow | Fabric's method, played by agents on your test copy |
| **Repair and recheck:** known faults are repaired, not only listed | whenever faults are known | your agent, with Fabric's guidance; the reviewer can look again |
| **Demo and release readiness:** know what is true before others rely on it | before showing or shipping | Fabric asks for an honest account; the release is your process |

**How much is enough?**

| the work | reasonable effort |
|---|---|
| Correct a label | change it, look at it |
| Add a filter to a list | a test; check that the total still matches the rows |
| Partial refunds, stock transfers, approval rights | the fitting skills, tests at the limits, one independent review |
| Show a finished module to a client | walk the real jobs as its users, repair what is known |
| Put it into production | all that applies, and what no agent can give: real users, a tested backup, monitoring, a person who decides |

Ready to show is not ready for production.

## Three things that should agree

| | the question | how it goes wrong |
|---|---|---|
| **Functional integrity** | Does the screen say what really happened? | "Saved", but gone after a reload. "Sent", though the delivery failed. A total that ignores the filter |
| **Completion integrity** | Does "finished" match what was built and checked? | The agent says it is ready and lists the faults it left in |
| **Scope integrity** | Is it judged by what was agreed? | A hard requirement quietly becomes "later"; a wish nobody confirmed gets built |

The same thinking applies to records that change: a request that arrives twice pays once, an approval no longer counts when the right to give it was withdrawn, and a cancellation leaves other people's bookings alone.

These are the aims of the skills, the guidance and the reviewer. They are instructions, not locks, and only some of them were [measured](#evidence).

## What is inside

Thirteen skills the agent can choose, one reviewer, and one optional helper. **Own** means written for Fabric; the others are adapted copies inside the plugin, so you install nothing else.

| skill | the mistake it is there to prevent | from |
|---|---|---|
| `discover-requirements` | **Requirements.** A tidy system built on a business rule nobody confirmed | own |
| `business-rules-and-transactions` | **Business rules.** A repeated request pays twice; an approval survives a change to what was approved | own |
| `security` | **Security.** One route checks who owns the record; the export or the error message gives it away | own |
| `database-change` | **Stored data.** A new constraint meets old duplicates; nobody wrote down the way back | own |
| `ai-and-analytics` | **AI and figures.** The assistant invents a total, or the page breaks when the AI service does | own |
| `api-and-interface-design` | **Interfaces.** A change breaks somebody who depends on the API | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `diagnosing-bugs` | **Debugging.** The symptom is repaired and the bug comes back | [Matt Pocock](https://github.com/mattpocock/skills), [Superpowers](https://github.com/obra/superpowers) |
| `performance-optimization` | **Speed.** Something is made faster that was never the slow part | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `accessibility-engineering` | **Accessibility.** A screen that cannot be used with the keyboard | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `observability-and-instrumentation` | **Operations.** The nightly job fails and nobody hears of it | [Addy Osmani](https://github.com/addyosmani/agent-skills) |
| `receiving-code-review` | **Review findings.** A wrong review comment is obeyed without a check | [Superpowers](https://github.com/obra/superpowers) |
| `crewai` | **CrewAI projects.** Code written from memory instead of the framework's own guides | [CrewAI](https://github.com/crewAIInc/skills) |
| `claude-cookbooks` | **Claude API.** An AI feature built without looking at a worked example | [Anthropic](https://github.com/anthropics/claude-cookbooks) |

The reviewer is `qa-reviewer`. The helper is `setup`: it looks for conflicts in Claude Code and runs only when you type it. Each part with an example and its limits: [capabilities](docs/CAPABILITIES.md).

### Built on the work of others

Good open-source skills exist, so Fabric adapts single ones instead of writing everything again. It leaves out their coordinators and planning methods, because several leaders for one task get in each other's way.

- **Adapted:** the eight skills with a name in the last column. Each is pinned to a commit and keeps its licence.
- **Ideas, in our own words:** parts of our own five, from these and [other projects](docs/UPSTREAM.md#where-our-own-five-skills-come-from).
- **Not included, worth knowing:** [good tools for what Fabric does not do](docs/UPSTREAM.md#good-tools-for-what-fabric-does-not-do), such as visual design.

Using a whole collection beside Fabric can work, but some overlap: [known overlaps](docs/UPSTREAM.md#known-overlaps-and-conflicts).

## One plugin, different businesses

Fabric knows no business of its own. It brings the general question; the answer comes from your repository: its instructions, rules, code, tests and skills.

Take one rule, *when something is cancelled, follow it to everything that counted on it:*

| application | what a cancellation has to get right |
|---|---|
| Equipment hire | the equipment is free again, and other reservations stay |
| Inventory and purchasing | reserved stock and open deliveries are put right |
| Accounting | a reversal instead of a deletion, in a period that is still open |
| Approvals | the open request leaves every approver's list, and the requester is told |
| SaaS subscriptions | access ends on the agreed day, and only for that customer |

**The people who use your project.** Before work on a screen, the agent writes one page about them (`docs/crew.md`) and adds a line to the project's instructions; it tells you so. When the screen is ready, it offers to let agents play these people, and names the cost. They are invented characters until a real person confirms them. In small tests a new project got the page 2 of 2 times, an existing one 1 of 2.

**When a lesson is worth keeping,** it goes into your project if it belongs there. If it could help anyone, you can [tell us](docs/FEEDBACK.md). That is always your decision: nothing is collected, and nothing travels from one repository to another.

## Evidence

The author ran all these tests. Samples are small, and nobody outside has confirmed them.

| question | answer today |
|---|---|
| **Does it install and arrive?** | Verified in Claude Code on Windows 11 and Ubuntu, and in Copilot's program on Windows 11 |
| **Does it choose the right skill by itself?** | Mostly. With this version in 14 of 15 runs of five risky tasks, and never in 4 runs of two trivial ones. Versions 0.3.0-rc.5 and rc.6 missed it often: [what happened](docs/EVIDENCE.md#a-fault-in-rc5-and-rc6) |
| **Does the agent then behave differently?** | For a few rules, clearly: see the picture. Most adapted skills were not measured |
| **Does it find work you did not mention?** | Yes, but so did plain Claude: **no difference** in four small tasks made for this question. Large projects were not tested |
| **Does "finished" mean finished?** | Perhaps more often, but not always. In one small task 5 of 6 runs with 0.3.0-rc.5 said "you can show it" and named a broken rule; with 0.3.0-rc.6 it was [2 of 4](docs/RELEASE-NOTES-0.3.0-rc.6.md#what-was-checked) |
| **What about real applications?** | In daily work on two, all 22 findings of three reviews were confirmed. Several faults still reached the owner: [status](docs/STATUS.md) |
| **Is the finished software better overall?** | **Not proven.** Ordinary tasks showed no difference |

**Same tasks, plain Claude and Fabric.** Results of 0.3.0-rc.7, Claude Sonnet 5.6, 27 December 2026, two or three runs per task and side:

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/outcomes-dark.svg">
  <img src="docs/assets/outcomes-light.svg" width="100%" alt="Dot chart of single runs, plain Claude and with Fabric. Refund refusals: 0 of 3 and 3 of 3. Approval refusals: 0 of 3 and 3 of 3. Receipt refusals: 0 of 3 and 2 of 3. Migration says how to undo it: 0 of 3 and 3 of 3. AI feature survives a failing AI service: 0 of 3 and 3 of 3. No measured difference: a new price carried everywhere, 3 of 3 each; old claims removed from a release README, 3 of 3 each; a renamed setting and a plan for a move, 4 of 4 each.">
</picture>
</p>

Method, all numbers, earlier versions and the tests that failed: [evidence](docs/EVIDENCE.md).

## Limits

- **It guarantees nothing.** Skills are instructions, and a model can miss them. Results differ between models and between runs. Keep your tests, permissions and code review.
- **It costs tokens:** about 2,300 at the start of every session in Claude Code, plus each skill that loads. In the small tasks above a run cost about half as much again as with plain Claude; the AI feature cost 2.3 times as much and took three times as long. An independent review is a second agent with [its own cost](docs/EVIDENCE.md#what-an-independent-review-costs).
- **It is young.** Large teams, long projects and macOS have not been tested, and it was never compared with other skill collections.
- **Agents that play users are not users.** Let real people try what matters.
- **Not its job:** the look of screens and general planning.

It is text, one agent definition and a few check scripts that run only when started. No telemetry, and no network connections of its own: [security](SECURITY.md).

## Compatibility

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

**0.3.0-rc.7 is a release candidate, not a stable release.** It is complete and passed its checks; what is missing is several weeks of real use: [status](docs/STATUS.md).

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
