<p align="center"><img src="docs/assets/hero.svg" width="100%" alt="Engineering Fabric"></p>

<h3 align="center">Engineering judgement, where it matters.</h3>

<p align="center">
Lightweight, risk-aware engineering guidance for AI coding agents. It helps prevent costly mistakes<br>
in security, data integrity, business workflows and AI features, and stays out of everyday work.
</p>

<p align="center"><sub>Shaped by about 1,670 recorded evaluation runs, hidden checks and blind review, including the results that went against it.</sub></p>

<p align="center">
<a href="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml"><img src="https://github.com/avireddymatta/engineering-fabric/actions/workflows/validate.yml/badge.svg?branch=main" alt="Release checks on main"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.2.0--rc.1-C2410C" alt="Version 0.2.0-rc.1, a release candidate"></a>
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

But it answers one way for an order that does not exist and another way for an order that belongs to someone else. Anyone can now find out which order numbers are real. In our tests plain Claude left that gap in 3 of 3 refund runs. With Engineering Fabric it was closed in 8 of 8.

That is the kind of mistake this project is about: small, easy to miss in review, expensive later. For everything else, your agent is already good, and Fabric leaves it alone.

## Why it exists

It is easy to keep adding skills to a coding agent. One plugin wants a plan before every change. Another wants tests first. A third wants an interview. Each is sensible alone. Together they overlap, contradict each other and fill the context before you have typed a word, and the agent still forgets to ask who is allowed to approve the payment.

Our first version made that mistake too. Version 0.1 had 25 core skills, a coordinator that ran before every change and a hook that paused risky edits. Then we measured it against Claude with nothing installed. It was good at a few specific things, made no established difference to the rest, and cost more.

So we kept what had earned its place and moved the rest out of the way.

| | 0.1 | 0.2 |
|---|---|---|
| Core skills | 25, led by a coordinator | 7 that load on their risk, plus setup |
| Hooks in the core | 2 | none |
| Independent review | often started by itself | only when you ask |
| Longer guides | always listed | an optional pack |

**The principle behind it:** a capable model already plans, codes, debugs and tests. A rule belongs here only if it prevents a costly mistake we saw the model make, or protects a decision that only you can take.

## How it works

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-dark.svg">
  <img src="docs/assets/flow-light.svg" width="660" alt="Flow: you ask; the model decides whether a listed risk is really in the change. If not, nothing is loaded. If so, one matching skill is loaded before editing. The agent builds it its own way, checks follow the risk, an independent review runs only when you ask, and the result says what was verified and what is unproven.">
</picture>
</p>

There is no command to learn. A short block in your `CLAUDE.md` and one line per skill tell the model which risks have a skill. The model does the rest, and most of the time the right answer is to load nothing.

## The seven skills

| Skill | The mistake it is there to prevent |
|---|---|
| **`security`** | One route checks who owns the record; the export or the error message gives it away<br><sub>**Clear gain** on refusals, with `money-and-state`</sub> |
| **`money-and-state`** | A repeated request pays twice; an approval survives a change to what was approved<br><sub>**Clear gain** on refusals; the other rules were not tested alone</sub> |
| **`database-change`** | A new constraint meets old duplicates; nobody wrote down the way back<br><sub>**Gain** on one task</sub> |
| **`intelligence-native-engineering`** | The assistant invents a total, or the page breaks when the AI service does<br><sub>**Clear gain** for AI features; none shown for metrics</sub> |
| **`discover-requirements`** | A tidy system built on a business rule nobody confirmed<br><sub>**Likely gain**, few runs</sub> |
| **`ui-engineering`** | The empty, error and double-click cases; print that cuts off<br><sub>Not tested alone</sub> |
| **`testing`** | Testing the happy path and calling it ready. Loads when you ask for testing<br><sub>**No gain** on small apps</sub> |

Two more parts run only when you call them: **`setup`** reports conflicts with what you already have and installs the short block, and the **`qa-reviewer`** agent tests finished work independently.

## The evidence

We ran the same tasks with plain Claude, with version 0.1 and with version 0.2, and scored them with checks the model could not see.

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/outcomes-dark.svg">
  <img src="docs/assets/outcomes-light.svg" width="100%" alt="Dot chart of single runs. Refund refusals: plain 0 of 3, version 0.1 3 of 3, version 0.2 8 of 8. Approval refusals: 0 of 3, 3 of 3, 10 of 10. Migration says how to undo it: 0 of 3, 3 of 3, 3 of 3. AI feature survives a failing AI service: 0 of 3, 0 of 3, 8 of 8. Asks before building in unfamiliar work: 0 of 4, 4 of 4, 2 of 2. No measured difference in seeded defects found, 77 of 78 each, or in three small new features.">
</picture>
</p>

<sub>Plain is Claude Code with nothing added. All runs shown used Claude Sonnet 5.6. The refund task was also used to repair 0.2: two earlier drafts missed it in 3 of 6 runs, and the 8 runs shown use the final wording. The approval task was not used that way.</sub>

### What it costs

| Work | Plain | 0.2 |
|---|---|---|
| Five ordinary tasks | baseline | **+4%**, same quality |
| A small refund or approval change | about $0.09 | about $0.14 |
| An AI feature | $0.65 | $0.70 |
| One large safety workflow | $2.76 on average | **$4.93 and $4.84** |

<sub>Average cost per run at list prices, used as a yardstick, not a bill. The large workflow ran on an earlier 0.2 draft, and its quality was not compared.</sub>

Do not install it to save money. What did shrink since 0.1 is the text your agent carries in every session:

<p align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/context-dark.svg">
  <img src="docs/assets/context-light.svg" width="100%" alt="Bar chart of always-on text. Version 0.1 with five plugins: 4,160 tokens. Version 0.2 core: 1,120 tokens.">
</picture>
</p>

That is 73% less **always-on text** than 0.1, not 73% fewer tokens in total.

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
- **The optional packs have no shown benefit** over plain Claude, including the design pack.
- **Independent review is not free value.** On small work it found nothing extra. On two large builds it found five real faults and one, without a comparison. Ask for it when a mistake would be expensive.
- **It is young.** Whole applications, teams and projects that run for weeks have not been tested with 0.2.

If your work rarely touches access, money, stored data or AI features, you probably do not need it.

## Install

You need [Claude Code](https://code.claude.com/docs) 2.1.292 or later. Tested on Windows 11 and Ubuntu. macOS is untested.

**1.** In a terminal:

```
claude plugin install engineering-fabric --marketplace avireddymatta/engineering-fabric
```

**2.** Once, in a Claude Code session:

```
/engineering-fabric:setup
```

Setup only reads until you say yes. It then adds one marked block to your `CLAUDE.md` and leaves every other line alone.

**3.** Start a new session and work as you always do.

To check it, run `claude plugin list`, or ask in a session: *"Which Engineering Fabric skills do you have?"*

This installs 0.2.0-rc.1, a release candidate. **Coming from 0.1?** The old block names a skill that has moved, so read [the upgrade steps](docs/MIGRATION.md) first. Also there: going back, and removing it completely. Something odd? See [troubleshooting](docs/INSTALL.md#troubleshooting).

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
  <img src="docs/assets/anatomy-light.svg" width="720" alt="Layers: your project comes first; then Claude Code, the agent; then the Engineering Fabric core with a short block, seven skills, setup and an on-request review; then five optional packs; then your other plugins, MCP servers and permissions, which are not changed.">
</picture>
</p>

The core is text, a few check scripts that run only when started, and one agent definition. No hooks, no telemetry, no network connections of its own. What is only instruction and what is really enforced: [docs/ORCHESTRATION.md](docs/ORCHESTRATION.md#what-is-instruction-and-what-is-enforced).

<details>
<summary><b>Optional packs</b></summary>

<br>

Each is a separate plugin. Install one when a job needs it: `claude plugin install <name>@engineering-fabric`

| Pack | Contents |
|---|---|
| `engineering-fabric-specialists` | Longer guides for planning, debugging, review, performance, releases and delegation, a worker agent and two hooks |
| `engineering-fabric-design` | Visual direction, tokens, styling, slides, banners |
| `engineering-fabric-docs` | Reports, proposals, decision memos |
| `engineering-fabric-learning` | Study plans, interview practice, explanations |
| `engineering-fabric-style` | Short replies and a compact review format |

All 44 skills, with what each one runs: [docs/CAPABILITIES.md](docs/CAPABILITIES.md).

</details>

<details>
<summary><b>Other coding agents</b></summary>

<br>

Tested with Claude Code only. The skills are plain `SKILL.md` folders in the Agent Skills format, so Codex, GitHub Copilot and others may be able to read them, but we have not tried. Setup, the agent and the hooks are specific to Claude Code.

</details>

## Documentation

| To | Read |
|---|---|
| Use it day to day | [Usage](docs/USAGE.md) · [All capabilities](docs/CAPABILITIES.md) |
| Install, upgrade, go back | [Install](docs/INSTALL.md) · [From 0.1 to 0.2](docs/MIGRATION.md) · [Changelog](CHANGELOG.md) |
| Check our claims | [Evidence](docs/EVIDENCE.md) · [Security](SECURITY.md) |
| Understand or change it | [Architecture](docs/ARCHITECTURE.md) · [How skills are chosen](docs/ORCHESTRATION.md) · [Extending](docs/EXTENDING.md) · [Contributing](CONTRIBUTING.md) |

**Want to help?** The most useful contribution is a real case: a costly mistake Fabric missed, or a moment it got in the way. [Open an issue](https://github.com/avireddymatta/engineering-fabric/issues) with what you asked, what happened and which skill loaded. To propose a rule, bring the failure it would have prevented.

## Acknowledgements

Engineering Fabric builds on ideas, and in places on code, from [Superpowers](https://github.com/obra/superpowers), [Agent Skills by Addy Osmani](https://github.com/addyosmani/agent-skills), [Matt Pocock's skills](https://github.com/mattpocock/skills), [Everything Claude Code](https://github.com/affaan-m/ECC), [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [Impeccable](https://github.com/pbakaus/impeccable), [Caveman](https://github.com/JuliusBrussee/caveman) and others. Every source is pinned to a commit with its licence: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Original material is under [Apache-2.0](LICENSE). Third-party material keeps its own licence. This is an independent project, not affiliated with Anthropic.
