# Sources: implement-change

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing in this folder is copied verbatim. All text is restated in new words.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| dietrichgebert-ponytail `skills/ponytail/SKILL.md` | c01848810e995f356b91dfcf5d1d24fa8c5dda67 | MIT | ideas restated: the six-rung decision ladder (needed at all, already in the code base, standard library, installed dependency, one line, minimum code); list every place the change must reach; lazy about the solution, never about the change; the never-cut list; `shortcut:` comment naming its limit; the closing "skipped / risk" line | the session-wide persona, levels and slash command are dropped. "One small test for non-trivial logic" moved to the `testing` skill |
| addyosmani-agent-skills `skills/incremental-implementation/SKILL.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | principles restated: thin vertical slices; contract-first and risk-first slicing; one logical change per slice; always compilable; safe defaults; revertable slices; "noticed but not touching"; do not re-run unchanged passing checks | "commit after every slice" replaced by "save points only as the user or brief allows". Its "rollback migration for every migration" replaced by the project card's data stance . Feature flags only when partial work is to be merged |
| addyosmani-agent-skills `skills/code-simplification/SKILL.md` | same | MIT | principles restated: preserve behaviour exactly; Chesterton's fence; scope to what changed; one simplification at a time; revert if not clearer; codemods for large mechanical edits; refactor reduces concepts, not relocates them (also in code-review-and-quality) | Examples not reused. Correction: that row says the source's `user.nickname \|\| user.fullName` "changes behaviour for empty strings" and should become `??`. Reading `:202-211`, the original is `if (user.nickname)`, a truthiness check, so `\|\|` preserves it and `??` would change it. The real semantic trap in that list is removing `async` from a wrapper (`:192-200`): a synchronous throw becomes a rejected promise or vice versa. Both are written correctly in `references/simplification.md` |
| multica-ai-karpathy-skills `skills/karpathy-guidelines/SKILL.md` (NO license file) | 2c606141936f1eeef17fa3043a72095b4765b9c2 | none found (README claims MIT; treated as unlicensed) | ideas only, in new words, nothing copied or quoted: (1) state assumptions and pick a reading explicitly before coding, (2) the simplest code that meets the need, (3) changed lines must trace to the request, (4) define a checkable success criterion first | the four ideas appear as sections 1, 2, 3 and 4 of SKILL.md in this author's wording |
| original (this project) | n/a | n/a | fix the class of defect, not the instance; make a repeated rule a type; brand the port parameter, not the handler input; a cast-to-satisfy defeats the type | original to this project |

## Claims about agent-harness behaviour

| claim | status |
|---|---|
| A built-in `simplify` skill reviews changed code for reuse and clean-ups | verified: present during development's skill listing (2026-12-20) |

## Provenance, stated plainly

The advice to fix a class of defect and to make a repeated rule a type was first written by the maintainer from practice on a private project; its wording was changed for the first public release and `references/types-over-rules.md` was **newly written** from the public sources below. The rest of the skill is as listed in the rows above.

| idea | public reference |
|---|---|
| fix the class of defect, not the instance | root-cause analysis: the same mistake recurs wherever the same shape recurs |
| make a repeated rule a type | "Parse, don't validate" (Alexis King, 2019); "make illegal states unrepresentable" (Yaron Minsky); Scott Wlaschin, "Domain Modeling Made Functional" |
