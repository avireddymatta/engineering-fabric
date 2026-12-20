# Sources: docs-and-decisions

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

All text is restated except the files listed under "Copied or adapted from source".

## Copied or adapted from source

| file | from | commit | license | change |
|---|---|---|---|---|
| `scripts/doc-drift.sh` | addyosmani-agent-skills `skills/documentation-and-adrs/SKILL.md` lines 273-282 (the inline drift check) | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT, notice in `scripts/LICENSE-addyosmani` and in the script header | the decision logic is verbatim; the two hard-coded example paths became arguments, with a usage line. Tested read-only on this library's history: "stale", "current: doc changed after the code" and "can't tell" branches each produced once |
| `scripts/LICENSE-addyosmani` | addyosmani-agent-skills `LICENSE` | same | MIT | none |
| `scripts/doc-drift.ps1` | original (same logic, PowerShell) | n/a | n/a | tested on the same three cases with identical output |

## Restated

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/documentation-and-adrs/SKILL.md` | 6d9652ef3c1d | MIT | ideas: match the existing convention (location, numbering, headings) before any template; never delete or rewrite accepted records, supersede them; comment the why; no commented-out code; known gotchas inline; README covers quick start and commands; changelog by version; prose review that keeps facts and qualifiers; drift decided from version control; "can't tell" never reported as current; shallow-clone boundary trap; append to change logs, never rewrite | CHANGED default folder `docs/decisions/` versus the sibling skill's `docs/adr/` (an internal contradiction the card noted) to "the card's decision home, else the existing convention"; no default folder is imposed. ADDED the claim check (commands, paths, numbers, behaviour, reasons) because commit order alone cannot show a doc is true. CHANGED "git fetch --unshallow before answering" to "ask first, or answer can't tell" (it changes the repository). DROPPED the long sample ADR about a specific database choice and the OpenAPI sample (generic) |
| affaan-m-ecc `skills/architecture-decision-records/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas: decision-detection signals; alternatives with "why not"; consequences positive, negative and risks; a lifecycle with superseded links; backfilled records marked with their original date; readable in two minutes; do not record trivia; draft before writing and wait for approval | CHANGED "ask before creating any file" into the lead and worker rule: workers draft in the report (W7), the lead writes to the decision home; and "status stays proposed until the person with authority accepts it". DROPPED the hard `docs/adr/` path and the index README as mandatory (a convention to follow if it exists) |
| mattpocock-skills `skills/productivity/writing-for-agents/SKILL.md` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT | ideas: single source of truth; the environment (scripts, config, `--help`) is a source of truth and a doc that restates it is a cache that goes stale | applied to human-facing docs, not only agent docs |
| original (this project) | n/a | n/a | one fact one home with typed homes (decisions, open items, status); a written reason is a claim to check; a rule that matters gets a check; runbook "last verified" | original to this project (decisions into the card's home, drift detector) |

## Claims about external technology

- `git merge-base --is-ancestor`, `git rev-parse --git-path shallow` and the shallow-boundary behaviour: taken from the upstream skill and exercised during development on a full (non-shallow) clone only; the shallow branch was not exercised.

## Claims about agent-harness behaviour

None made in this skill.

## Validation 2026-12-20

Scripts: `doc-drift.sh` (`bash -n` OK, LF) and `doc-drift.ps1` (PowerShell parser: 0 errors). Both run on a throwaway repository under the scratch folder with known history, same output from each: changed together -> "current: changed together"; code changed after the doc -> "stale: code changed after the doc"; doc after code -> "current: doc changed after the code"; an untouched path -> "can't tell: no commit touches one of the paths"; code and doc changed on two branches then merged -> "can't tell". Exit 0 in every case; wrong argument count -> usage, exit 2 (sh). Output matches `SKILL.md`. **Defect fixed:** outside a git repository both scripts printed git errors and then "no commit touches one of the paths", which misstates the cause; both now print "can't tell: not inside a git repository" and exit 0. The shallow-boundary branch was still not exercised (it needs a shallow clone).

ADR conventions: the template's status values (proposed, accepted, deprecated, superseded with a link), sequential numbers never reused, the superseded record kept, and one-to-two-page length match Michael Nygard's original post, verified 2026-12-20 at https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions. The template's extra sections (alternatives, evidence, decided by) are this library's additions, not Nygard's.
