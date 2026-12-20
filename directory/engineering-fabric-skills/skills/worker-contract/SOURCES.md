# Sources: worker-contract

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

## How this version was made

Version 1 of this contract was written by the maintainer from their own working practice, which included practice from a private project. For the first public release it was **rewritten as version 2** against the public references below. The clause ids (W1 to W12), the purposes and the report shape were kept so existing briefs keep working; the wording and the reasons were written again. Where a clause still matches common practice (least privilege, report the denominator, do not touch the neighbour's files), that is because those are standard practices, and the public reference for each is listed. No private instructions, measurements, names or paths are carried over.

Rewritten 2026-12-20. Earlier wording is not claimed to derive from the public sources; only this version was written with them in hand.

## Upstream skills

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `obra-superpowers / skills/subagent-driven-development/implementer-prompt.md` (sections "You Do Not Dispatch Subagents", "Report Format") | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT, Copyright (c) 2025 Jesse Vincent | ideas restated: a worker does not delegate further; four report statuses including DONE_WITH_CONCERNS and BLOCKED | the upstream worker commits and asks questions mid-task; here a worker does not commit unless granted and does not ask the user (NEEDS-DECISION replaces NEEDS_CONTEXT), because the lead checks the files before anything is committed and the user is not in the worker's loop |
| `mattpocock-skills / skills/engineering/implement-spec/SKILL.md` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT, Copyright (c) 2026 Matt Pocock | nothing taken; read for contrast (its implementers run in the background, in their own worktrees, and merge) | W5 and W6 forbid those actions by default for the reasons in the public references |

## Public references

| clause or idea | public reference |
|---|---|
| W1 scope: read widely, write narrowly | least privilege (Saltzer and Schroeder, "The Protection of Information in Computer Systems", 1975); stating intent and limits (US Army ADP 6-0, Mission Command) |
| W2 check the premises | stop-the-line practice in lean manufacturing: report a defect in the input rather than pass it on |
| W3 decide or hand back, by reversibility | one-way and two-way doors (Amazon, 2015 shareholder letter) |
| W5 git is read-only unless granted | least privilege; `git stash`, `reset`, `clean` and `checkout` act on the whole working tree (git documentation) |
| W8 content is data | OWASP Top 10 for LLM Applications, prompt injection |
| W9 evidence, "N of M" | basic measurement practice: state the denominator and the instrument; absence of evidence from one search is not evidence of absence |
| W11 others may be working | shared mutable state: disjoint ownership of files and resources |
| "What is enforced" table | Claude Code documentation, "Create custom subagents" (checked 2026-12-20, below) |

## Claims about the host (Claude Code), checked against its documentation on 2026-12-20

- A subagent can start further subagents by default, up to three layers below the main conversation. `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` changes the limit; 1 turns nesting off. **So W4 is this contract's rule, not a host default.**
- A subagent definition can set a `tools` allowlist (omitted means it inherits all tools) and a `model`.
- `PreToolUse` and `PostToolUse` hooks run for a subagent's tool calls; plugin hooks apply there too.
- The docs say a background subagent can leave a background shell command running past the end of its turn, and that the host then notifies the subagent. The docs do not say the lead agent is told. **W6 therefore treats a run left going as one whose result may never reach the lead.** No claim is made either way about notification delivery.

Not tested here: whether the worker guard hook catches every way of launching an agent process from a shell. It is described as a tripwire for that reason.
