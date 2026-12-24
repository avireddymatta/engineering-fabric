<p align="center"><img src="docs/assets/hero.svg" width="100%" alt="Engineering Fabric"></p>

<h3 align="center">Engineering judgement, where it matters.</h3>

<p align="center">
The engineering team around your coding agent, in one plugin.<br>
Install it, open any repository, say what you want. The agent picks the expertise the work needs, and simple work stays simple.
</p>

<p align="center">
<a href="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml"><img src="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml/badge.svg?branch=main" alt="Release checks on main"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.3.0--rc.3-C2410C" alt="Version 0.3.0-rc.3, a release candidate"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache--2.0-566375" alt="Licence: Apache 2.0"></a>
</p>

<p align="center">
<a href="#install"><b>Install</b></a> &nbsp;·&nbsp;
<a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
<a href="#what-is-inside">What is inside</a> &nbsp;·&nbsp;
<a href="#examples">Examples</a> &nbsp;·&nbsp;
<a href="#evidence">Evidence</a> &nbsp;·&nbsp;
<a href="#limits">Limits</a>
</p>

---

You ask for a refund endpoint. The agent writes clean code, the tests pass, and it ships.

But it answers one way for an order that does not exist and another way for an order that belongs to someone else. Anyone can now find out which order numbers are real. In our tests plain Claude left that gap in 3 of 3 refund runs. With Engineering Fabric 0.2 it was closed in 8 of 8.

That is the kind of mistake this project is about: small, easy to miss in review, expensive later.

## Why install it

**For developers without a team behind them.** Nobody is there to ask who may approve the payment, what happens when a request arrives twice, or how to undo the migration. Fabric reminds the agent to think of it.

**It adds to the model and does not steer it.** A capable model already plans, codes, debugs and tests. A rule belongs here only if it prevents a costly mistake, brings expertise the request does not mention, or protects a decision that only you can take.

**One plugin instead of a pile of them.** Many skill collections want to lead every task, and together they get in each other's way. Fabric combines five skills of its own with eight adapted from other projects, and tells the agent that your project's own rules come first.

## How it works

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-dark.svg">
  <img src="docs/assets/flow-light.svg" width="660" alt="Flow: you ask; the model decides whether the work carries a risk or needs special knowledge. If not, nothing is loaded. If so, the matching skills are loaded before editing. The agent builds it its own way, checks follow the risk, an independent review runs when you ask or once after large, consequential work, and the result says what was verified and what is unproven.">
</picture>
</p>

There is no command to learn. The agent sees a short guidance text and one line per skill, and **chooses by itself**: one skill per job, several together when they cover different risks, none for small work. More: [how skills are chosen](docs/ORCHESTRATION.md).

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

**An independent reviewer.** The `qa-reviewer` agent tests finished work from your business rules and reports only defects it can show. It starts when you ask, or once after a large change with serious consequences.

It is text, one agent definition and a few check scripts that run only when started. The guidance arrives through one start-up hook in Claude Code and through a rule file in GitHub Copilot. No telemetry, no network connections of its own. Details: [capabilities](docs/CAPABILITIES.md) · [security](SECURITY.md).

## Install

| tool | skills | reviewer | guidance | status |
|---|---|---|---|---|
| **Claude Code** | yes | yes | yes | **Supported.** Tested with real models on Windows 11 and Ubuntu |
| **GitHub Copilot CLI and VS Code** | yes | yes | yes | **New.** Works in tests with Copilot's own program, and in one session with a real model in VS Code on Windows 11 |
| **Copilot coding agent on github.com** | not tried | not tried | not tried | **Unverified** |
| **OpenAI Codex** | by name only | no | after you approve the hook | **Not supported**, but it installs |

macOS is untested everywhere. What works, tool by tool, and how we know: [compatibility](docs/COMPATIBILITY.md).

**Claude Code** (2.1.292 or later), in a terminal:

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

**GitHub Copilot CLI:**

```
copilot plugin marketplace add avireddymatta/engineering-fabric
copilot plugin install engineering-fabric@engineering-fabric
```

**GitHub Copilot in VS Code:** type these in a chat with the **Copilot** agent, one after the other:

```
/plugin marketplace add avireddymatta/engineering-fabric
/plugin install engineering-fabric@engineering-fabric
```

Do not use **Install Plugin from Source** for this repository: it stops with "No plugin.json found".

Start a new session and ask: *"Which Engineering Fabric skills do you have?"* It works with or without a `CLAUDE.md` and never edits yours by itself. This is a release candidate.

**Update, in Claude Code**

```
claude plugin marketplace update engineering-fabric
claude plugin update engineering-fabric@engineering-fabric
```

**Uninstall, in Claude Code**

```
claude plugin uninstall engineering-fabric@engineering-fabric
claude plugin marketplace remove engineering-fabric
```

In Copilot CLI use the same commands with `copilot` instead of `claude`; in VS Code type `/plugin` in the chat to see them. Coming from 0.1 or 0.2, or want an earlier version back? [Upgrade and go back](docs/MIGRATION.md). Something odd? [Troubleshooting](docs/INSTALL.md#troubleshooting).

## Examples

| you type | what should happen | evidence |
|---|---|---|
| "Add refunds to the orders API" | A limit across all refunds, one effect for a repeat, and another customer's order looks exactly like a missing one | measured |
| "Add an assistant that answers stock questions" | Figures come from your code, and a plain message appears when the AI service is down | measured |
| "Make customer emails unique" | Existing duplicates, locks and the way back are written down before the change | partly measured |
| "We need permits for welding on site" | A few questions only you can answer, each with a recommendation, before any code | few runs |
| "Permits are finished. Have them independently tested" | A second agent starts from the rules and returns only defects it can show | illustration |
| "Make this button blue" | The button turns blue. Nothing is loaded | illustration |

<sub>Measured: tested with Claude on version 0.2. Illustration: intended behaviour, not tested on its own.</sub> More: [day-to-day use](docs/USAGE.md).

## Evidence

The same tasks, with plain Claude and with Fabric, scored by checks the model could not see. **These results are for version 0.2 with Claude Sonnet 5.6. The comparison was not repeated for 0.3.**

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/outcomes-dark.svg">
  <img src="docs/assets/outcomes-light.svg" width="100%" alt="Dot chart of single runs. Refund refusals: plain 0 of 3, version 0.1 3 of 3, version 0.2 8 of 8. Approval refusals: 0 of 3, 3 of 3, 10 of 10. Migration says how to undo it: 0 of 3, 3 of 3, 3 of 3. AI feature survives a failing AI service: 0 of 3, 0 of 3, 8 of 8. Asks before building in unfamiliar work: 0 of 4, 4 of 4, 2 of 2. No measured difference in seeded defects found, 77 of 78 each, or in three small new features.">
</picture>
</p>

- **Where it helped:** a few specific, costly gaps. **Where it did not:** ordinary tasks, small new features, finding defects in small applications.
- **0.3** was checked for installation and in 18 short sessions. The right skills loaded in 10 of 10 real requests, and none in 2 of 2 trivial ones. That is one run each, and no gain in finished work was shown.
- **GitHub Copilot:** one session in VS Code with a real model. It loaded two fitting skills by itself before the first edit, and the refund feature passed 11 of 12 outside checks; the twelfth was [a mistake in our checker](docs/EVIDENCE.md#github-copilot-one-session). There was no comparison without Fabric.
- **Samples are small, and the author ran the tests.** The refund task was also used to repair 0.2. Read them as strong hints.

Every number, the method and the test that failed: [evidence](docs/EVIDENCE.md).

## Limits

- **It guarantees nothing.** Skills are instructions, and a model can miss them. Keep your tests, permissions and code review.
- **It costs tokens:** about 2,300 at the start of every session, plus each skill that loads. On 0.2, ordinary work cost 4% more; one large workflow cost clearly more ([figures](docs/EVIDENCE.md#version-020-rc1)). An independent review is a second agent and adds [its own cost](docs/EVIDENCE.md#what-an-independent-review-costs).
- **No gain has been measured** for the eight adapted skills, and Fabric was never compared with other skill collections.
- **It is young.** Whole applications, teams and projects that run for weeks have not been tested.
- **It leaves the look of screens to your design system,** and planning to your coding agent. [Good tools for that](docs/UPSTREAM.md#good-tools-for-what-fabric-does-not-do).

## Documentation

| to | read |
|---|---|
| use it | [Day-to-day use](docs/USAGE.md) · [Capabilities](docs/CAPABILITIES.md) · [How skills are chosen](docs/ORCHESTRATION.md) |
| install, upgrade, go back | [Install](docs/INSTALL.md) · [Upgrade and go back](docs/MIGRATION.md) · [Compatibility](docs/COMPATIBILITY.md) · [Changelog](CHANGELOG.md) |
| know its purpose and how far it is | [Product vision](PRODUCT-VISION.md) · [Status](docs/STATUS.md) · [Evidence](docs/EVIDENCE.md) |
| change it | [Architecture](docs/ARCHITECTURE.md) · [Sources and updates](docs/UPSTREAM.md) · [Contributing](CONTRIBUTING.md) · [Releasing](docs/RELEASING.md) |

## Contribute

The most useful contribution is a real case: a costly mistake Fabric missed, or a moment it got in the way. [Open an issue](https://github.com/avireddymatta/engineering-fabric/issues) with what you asked, what happened and which skill loaded. To keep notes from your own work: [feedback](docs/FEEDBACK.md). To change something: [contributing](CONTRIBUTING.md).

## Licence and thanks

Original material is under [Apache-2.0](LICENSE). Adapted skills keep their own licence, and every source is pinned to a commit: [third-party notices](THIRD_PARTY_NOTICES.md). Thank you to Addy Osmani, Matt Pocock, Jesse Vincent (Superpowers), CrewAI, Anthropic, [Affaan Mustafa](https://github.com/affaan-m/ECC) and the others named there.

An independent project, not affiliated with Anthropic, GitHub, Microsoft or OpenAI, and unrelated to Microsoft Fabric.
