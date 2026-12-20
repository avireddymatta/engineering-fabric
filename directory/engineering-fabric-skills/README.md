# Engineering Fabric Skills (directory edition)

Adaptive engineering skills for AI coding agents: an engineering coordinator that sizes each change, depth skills for requirements, architecture, security, data, APIs, UI, testing and debugging, intelligence-native application engineering, and a worker agent with a written contract. Plain text only: skills, one agent definition, one icon.

This folder is **generated** from the full edition's `core/` by the build tool in the repository's `tools` folder. Do not edit it by hand; change `core/` or `directory/` in the repository and rebuild.

## Two editions

| | Directory edition (this plugin) | Full GitHub edition |
|---|---|---|
| Skills, worker agent, references, templates | 24 of the 25 skills and the worker agent | same |
| Automatic skill choice | from each skill's description; optional written block, shown by `/engineering-fabric-skills:setup` for you to paste in | same |
| "Levels line before the first edit" | an instruction the model follows | instruction, plus a pre-edit hook that can block an edit |
| Worker stays in its file set and never starts agents | written rules in the worker contract | written rules, plus a hook that can refuse the action |
| Runnable checks (money, concurrency, refusals, transitions, forecast backtest, metric lint, doc drift, accessibility, polluter search) | written checklists that you turn into the project's own tests | scripts you can run |
| Provenance tables, the skill-writing skill, SQL files, four version-specific references (Prisma, SQL Server and EF Core, PostgreSQL facts, React/Vite/Tailwind) | left out to stay under the directory's 500 KiB text limit | included |
| Setup doctor and block installer | the setup skill only reads and shows the block; you paste it in yourself | scripts with dry run and backup |
| Optional packs (design, documents, learning, style) | not included | separate plugins |

Instructions are not enforcement. In this edition, every safeguard is a written rule the model is asked to follow; nothing blocks an action. Treat tenant, money and access guarantees as needing real tests and reviews in your own project.

## What this plugin runs, sends and fetches

Nothing. It contains Markdown and JSON only: no hooks, no scripts, no MCP or LSP servers, no dependencies, no network calls, no telemetry. It stores no data and asks for no credentials. It never installs packages, downloads code, installs other plugins or changes your settings. The `setup` skill is read-only and has to be started by you.

The skills do tell the model how to do engineering work, and some of that work (running your project's tests, using git) is done with your normal Claude Code tools under your permission settings. The skills say to ask before installing, publishing, sending data outside the session or touching shared environments.

## Install

Install `engineering-fabric-skills` from the Claude directory. A fuller edition with hooks and runnable check scripts is published in the source repository: https://github.com/avireddymatta/engineering-fabric (its README has the steps). Use one edition, not both: they contain the same skills.

Not affiliated with Microsoft Fabric or endorsed by Anthropic. Apache-2.0. Origins and licences per skill are in each skill's `SOURCES.md`.
