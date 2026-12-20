# Sources: root-cause-debugging (renamed from debug 2026-12-20: the Claude Code built-in `debug` skill has that name)

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| obra-superpowers `skills/systematic-debugging/find-polluter.sh` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | **file copied verbatim** to `scripts/find-polluter.sh` (SHA-256 prefix DD7B8F13C4CC, equal to the source) | none. Its test `tests/systematic-debugging/test-find-polluter.sh` was not copied: it locates the script by the upstream folder layout (`skills/systematic-debugging/`) and would fail here; it stays in the upstream snapshot. Not executed during development |
| obra-superpowers `skills/systematic-debugging/SKILL.md`, `root-cause-tracing.md`, `defense-in-depth.md`, `condition-based-waiting.md` | same | MIT | ideas restated: root cause before fixes; boundary instrumentation; backward tracing; stack capture before the dangerous call; validation at each layer after the fix; condition-based waiting; three failed fixes means question the design | four-layer defence made proportional (one well-placed check is often enough). `condition-based-waiting-example.ts` not copied: its imports belong to another product's code base and would not compile; the generic idea is restated in `references/flaky-and-pollution.md` |
| mattpocock-skills `skills/engineering/diagnosing-bugs/scripts/hitl-loop.template.sh` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT | **file copied verbatim** to `scripts/hitl-loop.template.sh` | content identical; line endings converted CRLF to LF (some upstream files have CRLF line endings, which breaks bash on `set -euo pipefail`). Verified equal after line-ending normalisation. Not executed during development |
| mattpocock-skills `skills/engineering/diagnosing-bugs/SKILL.md` | same | MIT | ideas restated: a tight, red-capable loop before any hypothesis; the ranked list of ways to build one; tighten the loop; raise the reproduction rate; minimise; 3 to 5 falsifiable ranked hypotheses; tagged debug logs; correct seam or report its absence; redact secrets | "show the list to the user" kept as optional for the lead only; worker never waits |
| addyosmani-agent-skills `skills/debugging-and-error-recovery/SKILL.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas restated: stop the line; non-reproducible tree (timing, environment, state, random); layer localisation; bisection; error output is untrusted data | DROPPED: the "safe fallback" pattern that returns a default for missing configuration with only a warning (`:220-229`); it hides the root cause and contradicts the skill's own rule (earlier notes) |
| original | n/a | n/a | contention is not evidence; worker/lead split; bisection moves the checkout so it is lead-only and card-gated; "0 of N tags left" | from the project design notes |

## Claims about agent-harness behaviour

None made in this skill. Bisection moving the working tree is standard version-control behaviour.

## Validation 2026-12-20

- `scripts/find-polluter.sh`: `bash -n` OK, LF. Run on a scratch fixture (a `package.json` whose `test` script is `node`, three test files, one writing `polluted.txt`): with pattern `src/**/*.test.js` it found 3 files, including one directly under `src/` (the `**/` collapse works), stopped at the polluter and exited 1; with the polluter removed and pattern `./src/**/*.test.js` it reported clean and exited 0; one argument prints usage and exits 1. Matches `references/flaky-and-pollution.md`. Note: it runs the files one by one, not by bisection, despite its header comment (verbatim upstream file, left unchanged). File names with spaces would split (unquoted loop); not changed.
- `scripts/hitl-loop.template.sh`: `bash -n` OK, LF. Run with three answers piped in: printed each prompt and `ERRORED=y`, `ERROR_MSG=boom`, exit 0.
- No version-specific claims in the references.
