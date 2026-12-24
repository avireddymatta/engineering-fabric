# Third-party notices

Engineering Fabric's own text is Apache-2.0 (see `LICENSE`). Eight skills and two SQL files are copied or adapted from other projects; further sources gave ideas that are restated in our own words. Each copied skill has its licence in its folder. `licenses/` holds the licence texts. The exact upstream commit for each source is pinned in `upstream/sources.json`. What was taken and changed is in each skill's `SOURCES.md`.

## Copied

| Upstream | Licence | Where it is used | Licence text |
|---|---|---|---|
| addyosmani/agent-skills | MIT, Copyright (c) 2025 Addy Osmani | `performance-optimization`, `api-and-interface-design`, `accessibility-engineering`, `observability-and-instrumentation` | `licenses/MIT-addyosmani-agent-skills.txt`, and in each folder |
| mattpocock/skills | MIT, Copyright (c) 2026 Matt Pocock | `diagnosing-bugs` | `licenses/MIT-mattpocock-skills.txt`, and in the folder |
| obra/superpowers | MIT, Copyright (c) 2025 Jesse Vincent | four files in `diagnosing-bugs/references`; `receiving-code-review`, rewritten | `licenses/MIT-obra-superpowers.txt`, and in the folders |
| crewAIInc/skills | MIT, Copyright (c) 2026 crewAI, Inc. | `crewai` | `licenses/MIT-crewaiinc-skills.txt`, and in the folder |
| anthropics/claude-cookbooks | MIT, Copyright (c) 2023 Anthropic | `claude-cookbooks` | `licenses/MIT-anthropics-claude-cookbooks.txt`, and in the folder |
| affaan-m/ECC | MIT, Copyright (c) 2026 Affaan Mustafa | `postgres-add-column.sql` and `postgres-column-rename.sql` in `core/skills/database-change/scripts`; ideas in `database-change` and `security` | `licenses/MIT-affaan-m-ecc.txt`, and beside the files |

## Ideas restated closely enough to credit with the licence text

| Upstream | Licence | Where | Licence text |
|---|---|---|---|
| addyosmani/agent-skills | MIT, Copyright (c) 2025 Addy Osmani | `security`, `database-change`, `discover-requirements` | `licenses/MIT-addyosmani-agent-skills.txt` |
| mattpocock/skills | MIT, Copyright (c) 2026 Matt Pocock | `discover-requirements`; expected values from outside the code, in `qa-reviewer` | `licenses/MIT-mattpocock-skills.txt` |
| obra/superpowers | MIT, Copyright (c) 2025 Jesse Vincent | `discover-requirements`; seeing a test fail first, in `qa-reviewer` | `licenses/MIT-obra-superpowers.txt` |

## Ideas only, nothing copied

MIT: DietrichGebert/ponytail, link7373/agentic-bi-team, onewave-ai/claude-skills. Apache-2.0: dbt-labs agent skills, mmccalla's coding-agent skill library, and two plugins from Anthropic's official plugin repository (named in `core/skills/security/SOURCES.md`).

borghei/Claude-Skills is under MIT with the Commons Clause, which restricts selling: ideas only, nothing copied.

## Earlier versions

0.1 and 0.2 also contained material from other projects, above all in the optional packs. Their notices and licence texts are in those tags.

This file is a good-faith inventory, not legal advice.
