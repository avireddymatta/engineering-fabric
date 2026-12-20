# Sources: engineering-workflow

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `obra-superpowers / skills/subagent-driven-development/SKILL.md` (section "Common Rationalizations") | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT, Copyright (c) 2025 Jesse Vincent | idea restated: a two-column table of tempting thoughts against what is true | written new for sizing decisions, and made two-sided (skipping a needed step, and over-processing a trivial one), because the library must stay proportional in both directions |
| project design notes | project-internal | original to this project | the six-dimension rubric, three decisions, tiers, floors, re-assessment, the card's keys | implemented as written; the rename-with-codemod example was re-scored S1 (one package), because the design's own rule (coordination = max(S, D)) gave level 2 for S2 while its example said level 1 |

Everything else in this folder is original.

Claim about the host: "project instructions, memory index and permission rules are injected into the lead and into subagents" is verified for Claude Code by self-observation, recorded in `docs/the project design notes. For other hosts it is to be tested.
