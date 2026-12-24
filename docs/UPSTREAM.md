# Sources, alternatives and updates

What Fabric takes from other projects, which outside tools do the jobs it leaves out, and how to look for improvements.

## Skills copied and adapted

| source | licence | skills here |
|---|---|---|
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT | `performance-optimization`, `api-and-interface-design`, `accessibility-engineering`, `observability-and-instrumentation` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | `diagnosing-bugs` |
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | technique files in `diagnosing-bugs`; `receiving-code-review`, rewritten |
| [crewAIInc/skills](https://github.com/crewAIInc/skills) | MIT | `crewai` |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | MIT | `claude-cookbooks` |

We left out their coordinators, planning and test-first methods: they start on almost any work and compete with the coding agent's own planning and with a project's own skills.

## Where our own five skills come from

| source | licence | used in |
|---|---|---|
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | MIT | ideas in `security`, `database-change`, `discover-requirements` |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | MIT | two SQL files copied in `database-change`; ideas there and in `security` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | ideas in `discover-requirements` and the reviewer |
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | ideas in `discover-requirements` and the reviewer |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | MIT | one idea in `security` |
| [link7373/agentic-bi-team](https://github.com/link7373/agentic-bi-team), [onewave-ai/claude-skills](https://github.com/onewave-ai/claude-skills) | MIT | ideas in `ai-and-analytics` |
| [dbt-labs/dbt-agent-skills](https://github.com/dbt-labs/dbt-agent-skills), [mmccalla/coding-agent-skill-library](https://github.com/mmccalla/coding-agent-skill-library) | Apache-2.0 | ideas in `ai-and-analytics`, `security` |
| [borghei/Claude-Skills](https://github.com/borghei/Claude-Skills) | MIT with Commons Clause | ideas only; nothing may be copied |

Exact commits: `upstream/sources.json`. What was taken and changed, row by row: each skill's `SOURCES.md`. Licence texts: [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).

## Good tools for what Fabric does not do

Read on 24 December 2026, in part, not compared with Fabric by a test. The install lines are from each project's own page; **we did not run them**. Read a skill before you install it, take one at a time, and prefer project level.

| need | tool | install one skill | know before |
|---|---|---|---|
| code review, simplifying, security review, planning | your coding agent; in Claude Code: `/code-review`, `/simplify`, `/security-review`, plan mode | nothing to install | |
| breaking a screen with long names, no data or many rows | `break-ui` from [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT) | `npx skills@latest add emilkowalski/skills`, choose it | reports before it fixes |
| a new visual identity | `frontend-design` from [anthropics/skills](https://github.com/anthropics/skills) (licence in its folder) | as a Claude Code plugin | aims for a distinctive look; wrong where a design system exists |
| a design critique | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0) | `npx impeccable install` | downloads an engine and offers a hook; decline the hook |
| Word, PowerPoint, PDF, Excel | Anthropic's document skills | in Claude's own skill settings | |

## Known overlaps and conflicts

| if you use | then |
|---|---|
| **the whole Superpowers plugin** | choose one of the two. It is a complete method with its own start-up instructions, and both would try to lead |
| **the whole Addy Osmani plugin** | 26 descriptions (about 2,700 tokens, estimated) are always listed, and several of its skills are in Fabric already. Choose one of the two |
| **several skills for one job** | keep one. Your project's own skill wins |
| **UI UX Pro Max** | a catalogue of styles. Avoid it where a design system exists |

## When to adopt something from outside

When it is clearly better for a job you have, its licence allows it, you have read what it runs, and it does not fight what you already use. **No failure has to happen first**, and effort already spent on ours is not a reason to keep ours. If it replaces one of our skills, remove ours in the same change.

## Methods used in our own words

`ai-and-analytics` has a page on improving a prompt, forecast or search by experiment: fixed measure, one change, keep or revert. [karpathy/autoresearch](https://github.com/karpathy/autoresearch) works the same way; it has no licence file, so nothing was copied.

## Where versions, licences and changes are recorded

| what | where |
|---|---|
| every source, its exact commit and licence header | `upstream/sources.json`: 12 sources, all covered by the check below |
| copied file, commit, licence, and each change we made | `SOURCES.md` in the skill's folder |
| licence texts | `LICENSE` in the folder of each adapted skill; everything else in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) |
| last check | 24 December 2026: 11 unchanged; `affaan-m/ECC` moved, none of our skills affected |

Sources marked "reference only" were read or cited; nothing was copied from them. The check compares repositories. It does not notice when CrewAI, a model or a library changes while its source here stays the same: check version numbers and model names when you use those skills.

## Checking for improvements, when you want to

There is no schedule and nothing runs by itself.

| task | command |
|---|---|
| which sources have moved, and which skills use the changed files (read-only) | `node tools/upstream-check.mjs` (add `--source <id>` for one) |
| what an alternative changed | read its release notes or commits on GitHub |
| accept a reviewed commit for one source | `node tools/upstream-accept.mjs <source-id> --apply` (dry run without `--apply`; changes the pin only) |

Or ask your agent: *"Check the sources in docs/UPSTREAM.md for changes that matter to our skills. Report only."* Read the difference, take what is better, keep the changes listed in `SOURCES.md`, note the new commit there, then move the pin. A changed licence stops the update until it is reviewed. Never merge upstream text automatically. Finish with `node tools/validate-release.mjs` and an entry in the change log. Users receive the change only with a new version number.

Example: the 0.3 correction to the column removal rule was found this way.
