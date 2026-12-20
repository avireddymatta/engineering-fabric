# Engineering Fabric Skills (directory edition)

Adaptive engineering skills for AI coding agents: an engineering coordinator that sizes each change, depth skills for requirements, architecture, security, data, APIs, UI, testing and debugging, intelligence-native application engineering, and a worker agent with a written contract. Plain text only: skills, one agent definition, one icon.

This folder is **generated** from the full edition's `core/` by the build tool in the repository's `tools` folder. Do not edit it by hand; change `core/` or `directory/` in the repository and rebuild.

## Two editions

| | Directory edition (this plugin) | Full GitHub edition |
|---|---|---|
| Skills, worker agent, references, templates | 24 of the 25 skills and the worker agent | same |
| Automatic skill choice | from each skill's description; optional written block via `/engineering-fabric-skills:setup` | same |
| "Levels line before the first edit" | an instruction the model follows | instruction, plus a pre-edit hook that can block an edit |
| Worker stays in its file set and never starts agents | written rules in the worker contract | written rules, plus a hook that can refuse the action |
| Runnable checks (money, concurrency, refusals, transitions, forecast backtest, metric lint, doc drift, accessibility, polluter search) | written checklists that you turn into the project's own tests | scripts you can run |
| Provenance tables, the skill-writing skill, SQL files, four version-specific references (Prisma, SQL Server and EF Core, PostgreSQL facts, React/Vite/Tailwind) | left out to stay under the directory's 500 KiB text limit | included |
| Setup doctor and block installer | the setup skill reads and, with your yes, makes one edit | scripts with dry run and backup |
| Optional packs (design, documents, learning, style) | not included | separate plugins |

Instructions are not enforcement. In this edition, every safeguard is a written rule the model is asked to follow; nothing blocks an action. Treat tenant, money and access guarantees as needing real tests and reviews in your own project.

## Install

Directory edition: install `engineering-fabric-skills` from the Claude directory.

Full GitHub edition:

```
/plugin marketplace add avireddymatta/engineering-fabric
/plugin install engineering-fabric@engineering-fabric
```

Install one edition, not both: they contain the same skills.

Not affiliated with Microsoft Fabric or endorsed by Anthropic. Apache-2.0. Origins and licences per skill are in each skill's `SOURCES.md`.
