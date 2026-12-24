<p align="center"><img src="docs/assets/hero.svg" width="100%" alt="Engineering Fabric"></p>

<h3 align="center">Engineering judgement, where it matters.</h3>

<p align="center">
The engineering team around your coding agent, in one plugin. Install it, open any repository, say what you want.<br>
Claude picks the expertise the work needs, and simple work stays simple.
</p>

<p align="center"><sub>Shaped by about 1,670 recorded evaluation runs, hidden checks and blind review, including the results that went against it.</sub></p>

<p align="center">
<a href="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml"><img src="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml/badge.svg?branch=main" alt="Release checks on main"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.3.0--rc.2-C2410C" alt="Version 0.3.0-rc.2, a release candidate"></a>
<a href="docs/INSTALL.md"><img src="https://img.shields.io/badge/for-Claude_Code-16202E" alt="For Claude Code"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/licence-Apache--2.0-566375" alt="Licence: Apache 2.0"></a>
</p>

<p align="center">
<a href="#install"><b>Install</b></a> &nbsp;·&nbsp;
<a href="#how-it-works">How it works</a> &nbsp;·&nbsp;
<a href="#the-evidence">Evidence</a> &nbsp;·&nbsp;
<a href="#what-it-does-not-do">Limits</a> &nbsp;·&nbsp;
<a href="#what-you-would-type">Examples</a> &nbsp;·&nbsp;
<a href="#documentation">Docs</a>
</p>

---

You ask for a refund endpoint. The agent writes clean code, the tests pass, and it ships.

But it answers one way for an order that does not exist and another way for an order that belongs to someone else. Anyone can now find out which order numbers are real. In our tests plain Claude left that gap in 3 of 3 refund runs. With Engineering Fabric 0.2 it was closed in 8 of 8.

That is the kind of mistake this project is about: small, easy to miss in review, expensive later. For everything else, your agent is already good, and Fabric leaves it alone.

## Why it exists

It is easy to keep adding skills to a coding agent. One plugin wants a plan before every change. Another wants tests first. A third wants an interview. Each is sensible alone. Together they overlap, contradict each other and fill the context before you have typed a word, and the agent still forgets to ask who is allowed to approve the payment.

Our first version made that mistake too. Version 0.1 had 25 core skills, a coordinator that ran before every change and a hook that paused risky edits. Then we measured it against Claude with nothing installed. It was good at a few specific things, made no established difference to the rest, and cost more.

So we kept what had earned its place, and dropped the optional packs, the screen skill and the testing skill, because we could show no gain from them. Then we looked at what others do better. Version 0.3 brings eight skills from Superpowers, Addy Osmani, Matt Pocock, CrewAI and Anthropic into the same plugin, adapted so that they work together.

| | 0.1 | 0.2 | 0.3 |
|---|---|---|---|
| Our own skills | 25, led by a coordinator | 7 | **5** |
| Skills adapted from other projects | none | none | **8** |
| Optional packs | 4 | 5 | none |
| Hooks | 2 | none in the core | 1, which prints the guidance |
| Setup after installing | none | one command | **none** |
| Independent review | often started by itself | only when you ask | when you ask, or once after large, consequential work |

**The principle behind it:** quality, reliability and correctness are the objective; efficiency is a constraint. A capable model already plans, codes, debugs and tests. A rule belongs here only if it prevents a costly mistake, brings expertise the request does not mention, or protects a decision that only you can take.

## How it works

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-dark.svg">
  <img src="docs/assets/flow-light.svg" width="660" alt="Flow: you ask; the model decides whether a listed risk is really in the change. If not, nothing is loaded. If so, the matching skills are loaded before editing. The agent builds it its own way, checks follow the risk, an independent review runs when you ask or once after large, consequential work, and the result says what was verified and what is unproven.">
</picture>
</p>

There is no command to learn. The plugin gives Claude a short guidance text when a session starts, and one line per skill. Claude does the rest, and for small work the right answer is to load nothing.

## The skills

| Skill | The mistake it reminds the model to check for |
|---|---|
| **`security`** | One route checks who owns the record; the export or the error message gives it away<br><sub>**Clear gain** on refusals, with `business-rules-and-transactions`</sub> |
| **`business-rules-and-transactions`** | A repeated request pays twice; an approval survives a change to what was approved<br><sub>**Clear gain** on refusals; the other rules were not tested alone</sub> |
| **`database-change`** | A new constraint meets old duplicates; nobody wrote down the way back<br><sub>**Gain** on one task</sub> |
| **`ai-and-analytics`** | The assistant invents a total, or the page breaks when the AI service does<br><sub>**Clear gain** for AI features; none shown for metrics</sub> |
| **`discover-requirements`** | A tidy system built on a business rule nobody confirmed<br><sub>**Likely gain**, few runs</sub> |

**Adapted from other projects:** `diagnosing-bugs`, `receiving-code-review`, `performance-optimization`, `api-and-interface-design`, `accessibility-engineering`, `observability-and-instrumentation`, `crewai` and `claude-cookbooks`. We chose them for their content; no gain has been measured. Who made them and what we changed: [Capabilities](docs/CAPABILITIES.md#special-work-skills-adapted-from-other-projects).

The **`qa-reviewer`** agent tests finished work independently: good, bad, breaking and boundary cases, starting from your business rules. It starts when you ask, or once after a large change with serious consequences.

All of this is guidance. Only your tests, database constraints and permissions enforce a rule.

## The evidence

We ran the same tasks with plain Claude, with version 0.1 and with version 0.2, and scored them with checks the model could not see. **The results below are about 0.2; this comparison was not repeated for 0.3.** Our five skills are close to the 0.2 text; the guidance has changed more, and the eight adapted skills are new. For 0.3 we checked installation and ran 18 short sessions: the right skills were chosen, but no gain in the finished work was shown. [What was checked](docs/RELEASE-NOTES-0.3.0-rc.2.md#what-was-checked).

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/outcomes-dark.svg">
  <img src="docs/assets/outcomes-light.svg" width="100%" alt="Dot chart of single runs. Refund refusals: plain 0 of 3, version 0.1 3 of 3, version 0.2 8 of 8. Approval refusals: 0 of 3, 3 of 3, 10 of 10. Migration says how to undo it: 0 of 3, 3 of 3, 3 of 3. AI feature survives a failing AI service: 0 of 3, 0 of 3, 8 of 8. Asks before building in unfamiliar work: 0 of 4, 4 of 4, 2 of 2. No measured difference in seeded defects found, 77 of 78 each, or in three small new features.">
</picture>
</p>

<sub>Plain is Claude Code with nothing added. All runs shown used Claude Sonnet 5.6. The refund task was also used to repair 0.2: two earlier drafts missed it in 3 of 6 runs, and the 8 runs shown use the final wording. The approval task was not used that way.</sub>

### What it costs

Measured on 0.2:

| Work | Plain | 0.2 |
|---|---|---|
| Five ordinary tasks | baseline | **+4%**, same quality |
| A small refund or approval change | about $0.09 | about $0.14 |
| An AI feature | $0.65 | $0.70 |
| One large safety workflow | $2.76 on average | **$4.93 and $4.84** |

<sub>Average cost per run at list prices, used as a yardstick, not a bill. The large workflow ran on an earlier 0.2 draft, and its quality was not compared.</sub>

Do not install it to save money. It adds about **2,300 tokens** to every session (0.2: about 1,030). A skill's own text is added only when it loads.

<details>
<summary><b>How we tested, and how far to trust it</b></summary>

<br>

- **1,674 recorded runs** from 21 to 23 December 2026: 832 small probes of mechanisms, mostly which skill gets chosen, and 842 task runs including follow-up turns. 128 of them belong to the 0.2 round.
- **Scoring:** scripted checks hidden from the model, and judges who did not know which setup made the work. The judges are Claude models too.
- **Models:** mostly Sonnet 5.6. Some Opus. Haiku only on 0.1.
- **Small samples.** Most comparisons have 2 to 8 runs per setup. Treat the dots as strong hints, not as rates.
- **Not independent.** The author of Fabric ran the tests.
- **28 defects** in scripts and hooks were found on the way and fixed, each with a regression test.

Everything, including the tests that failed: [docs/EVIDENCE.md](docs/EVIDENCE.md).

</details>

## What it does not do

- **It does not make Claude a better programmer.** On ordinary tasks, new features and finding defects in small apps we measured no gain.
- **It guarantees nothing.** Skills are instructions, and a model can miss them. Keep your tests, permissions and code review.
- **It was never compared with other skill collections**, only with plain Claude. For screens and documents, use those: [a short list](docs/UPSTREAM.md#good-tools-for-what-fabric-does-not-do).
- **Independent review is not free value.** On small work it found nothing extra. On two large builds it found five real faults and one, without a comparison. Ask for it when a mistake would be expensive.
- **It is young.** Whole applications, teams and projects that run for weeks have not been tested.
- **It needs hooks to be allowed.** If they are switched off, the skills work but the guidance does not arrive.

## Install

You need [Claude Code](https://code.claude.com/docs) 2.1.292 or later. Tested on Windows 11 and Ubuntu. macOS is untested.

In a terminal:

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

That is all. Open any repository, start `claude` and say what you want. It works with or without a `CLAUDE.md`, and never edits yours.

To check it, run `claude plugin list`, or ask in a session: *"Which Engineering Fabric skills do you have?"*

This installs 0.3.0-rc.2, a release candidate. **Coming from an earlier version?** It left a block in your `CLAUDE.md` that is no longer needed: [upgrade steps](docs/MIGRATION.md). Also there: going back, and removing it completely. Something odd? See [troubleshooting](docs/INSTALL.md#troubleshooting).

## What you would type

| You type | What should happen |
|---|---|
| "Add refunds to the orders API" | A limit across all refunds, one effect for a repeat, and another customer's order looks exactly like a missing one<br><sub><b>Measured</b></sub> |
| "Managers approve purchase requests" | Another company's request is refused like a missing one. The change is refused if the request has moved on<br><sub><b>Partly measured</b></sub> |
| "Make customer emails unique" | Existing duplicates, locks and the way back are written down before the change<br><sub><b>Partly measured</b></sub> |
| "Add an assistant that answers stock questions" | Figures come from your code, and a plain message appears when the AI service is down<br><sub><b>Measured</b></sub> |
| "We need permits for welding on site" | A few questions only you can answer, each with a recommendation, before any code<br><sub><b>Measured, few runs</b></sub> |
| "Cancelled orders should release their stock" | The cancellation is followed to reservations, totals and reports<br><sub><b>Illustration</b></sub> |
| "Permits are finished. Have them independently tested" | A second agent starts from the rules and returns only defects it can show<br><sub><b>Illustration</b></sub> |
| "Make this button blue" | The button turns blue. Nothing is loaded<br><sub><b>Illustration</b></sub> |

<sub><b>Measured</b> means we tested it, with the results above. <b>Partly measured</b> means some of it was tested or was not met in every run. <b>Illustration</b> means intended behaviour we did not test on its own.</sub>

More, including existing applications and requirement documents: [docs/USAGE.md](docs/USAGE.md).

## What gets installed

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/anatomy-dark.svg">
  <img src="docs/assets/anatomy-light.svg" width="720" alt="Layers: your project comes first; then Claude Code, the agent; then the Engineering Fabric core with its guidance, thirteen skills and a QA reviewer; then your other plugins, MCP servers and permissions, which are not changed.">
</picture>
</p>

It is text, a few check scripts that run only when started, and one agent definition. One hook prints the guidance text at session start. No telemetry, no network connections of its own. What is only instruction and what is really enforced: [docs/ORCHESTRATION.md](docs/ORCHESTRATION.md#what-is-instruction-and-what-is-enforced).

<details>
<summary><b>Other coding agents</b></summary>

<br>

Built for and tested with Claude Code. We installed it in Codex and all 14 skills were found; there the start-up guidance needs your approval and the reviewer is missing. According to their documentation, GitHub Copilot CLI and Copilot in VS Code can install it and choose the skills, but the guidance does not arrive. Nobody has done real work with it outside Claude Code yet.

Tool by tool, with what you can do about the gaps: [Other coding agents](docs/COMPATIBILITY.md).

</details>

## Documentation

| To | Read |
|---|---|
| Use it day to day | [Usage](docs/USAGE.md) · [All capabilities](docs/CAPABILITIES.md) |
| Install, upgrade, go back | [Install](docs/INSTALL.md) · [Upgrade and go back](docs/MIGRATION.md) · [Other coding agents](docs/COMPATIBILITY.md) · [Changelog](CHANGELOG.md) |
| Know what it is for, and how far it is | [Product vision](PRODUCT-VISION.md) · [What a stable release needs](docs/STABLE-RELEASE-READINESS.md) · [Feedback from real work](docs/FEEDBACK.md) |
| Check our claims | [Evidence](docs/EVIDENCE.md) · [Security](SECURITY.md) |
| Understand or change it | [Architecture](docs/ARCHITECTURE.md) · [How skills are chosen](docs/ORCHESTRATION.md) · [Sources and alternatives](docs/UPSTREAM.md) · [Extending](docs/EXTENDING.md) · [Contributing](CONTRIBUTING.md) |

**Want to help?** The most useful contribution is a real case: a costly mistake Fabric missed, or a moment it got in the way. [Open an issue](https://github.com/avireddymatta/engineering-fabric/issues) with what you asked, what happened and which skill loaded. To propose a rule, bring the failure it would have prevented.

## Acknowledgements

Engineering Fabric includes adapted skills and ideas from [Agent Skills by Addy Osmani](https://github.com/addyosmani/agent-skills), [Everything Claude Code](https://github.com/affaan-m/ECC), [Matt Pocock's skills](https://github.com/mattpocock/skills), [Superpowers](https://github.com/obra/superpowers), [CrewAI](https://github.com/crewAIInc/skills), [Anthropic's Claude Cookbooks](https://github.com/anthropics/claude-cookbooks) and others. Every source is pinned to a commit with its licence: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Original material is under [Apache-2.0](LICENSE). Third-party material keeps its own licence. This is an independent project, not affiliated with Anthropic.
