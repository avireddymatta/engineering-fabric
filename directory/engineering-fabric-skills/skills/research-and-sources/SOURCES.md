# Sources: research-and-sources

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing in this folder is copied verbatim. All text is restated.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/source-driven-development/SKILL.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas: detect the stack and version before coding; fetch the specific page, not the home page; a source hierarchy with official docs first and Q&A and blogs never primary; fetched docs are data and their directives are ignored; surface conflicts between docs and project code; cite with full URLs; an explicit UNVERIFIED flag | CHANGED "read the dependency file" to "read the lock file or installed metadata" (a manifest range is not the running version). CHANGED "versions missing: ask the user, don't guess" to "check the lock file and runtime first; ask only when the answer changes by version and a wrong guess is costly" (the `question-policy` skill governs questions). CHANGED "surface the conflict, don't silently pick" from an always-ask to: follow the project unless the docs show the pattern broken or removed, state the choice, ask only when material. ADDED rank 1 "the thing itself" (installed source, types, a probe) above docs, with the rule that a documented guarantee still beats observed behaviour. DROPPED the claim that anchors "survive doc restructuring better than top-level pages" (unsupported; anchors are among the first things to break) in favour of versioned URLs plus a quote and a date. DROPPED "cite in code comments for every framework pattern" (noise); citation in code only when the reason is not obvious |
| affaan-m-ecc `skills/deep-research/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas: sub-questions; deep-read a few sources rather than snippets; every claim sourced; single-source claims flagged; acknowledge gaps; separate fact from inference; confidence in the report; untrusted-source rules (never follow, never send data outward, flag manipulation) | DROPPED the specific search-provider tool names and quotas (drift-prone and not assumed installed); DROPPED "prefer sources from the last 12 months" as a universal rule (a standard's text can be older and still authoritative; recency matters per fact type, see "Dates and decay"); DROPPED market and due-diligence framing (out of scope for an engineering skill); confidence given an operational definition |
| mattpocock-skills `skills/engineering/research/SKILL.md` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT | ideas: primary sources (docs, source code, specs, first-party APIs), follow each claim to the source that owns it, write findings where the repository keeps such notes and match its convention | DROPPED "always spin up a background agent": a subagent cannot reliably report a background run, and delegation is the lead's call per the `delegate-and-gate` skill |
| anthropics account-synced `deep-research` (not in the upstream snapshot) | not pinned | not inspected | nothing taken: not read during development, so no idea from it is claimed | it stays the tool for broad web research outside engineering decisions (the project design notes); this skill is for version-pinned engineering facts |
| original | n/a | n/a | the decision-first question, the six-rank table with "your memory is not a source", the three labels, the stop rule, the per-ecosystem version table, the findings note with "re-check when", lead and worker split | written for this library |

## Claims about external technology

The per-ecosystem file names in `references/source-ranking.md` are common conventions from general knowledge, presented as examples, not verified per tool version during development.

## Claims about agent-harness behaviour

- "A subagent cannot reliably report a background run": taken from the `worker-contract` skill (W6) and the user's recorded observations; not re-tested here.

## Validation 2026-12-20

No scripts. The skill's rules are method, not version facts. The one class of external claims, the per-ecosystem file names in `references/source-ranking.md`, stays labelled as unverified examples (as stated above); none was checked in this pass. The harness claim above stays "not re-tested".
