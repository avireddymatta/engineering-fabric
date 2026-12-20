# Sources: verify-and-report

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing in this folder is copied verbatim. All text is restated.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| obra-superpowers `skills/verification-before-completion/SKILL.md` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | idea restated: evidence before claims; claim-to-evidence table; red-green proof for regression tests; "agent said success" is not evidence | "Iron law" absolutism and rationalisation tables dropped; "run the FULL command" replaced by "narrowest check that can fail, then targeted gates" so a trivial change does not trigger a full suite; added the evidence ladder and verified/inferred split |
| affaan-m-ecc `skills/verification-loop/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | idea restated: never report an unexecuted check as PASS; read the exit status before summarising; save status before truncating logs; BLOCKED and NOT APPLICABLE statuses; refuse shared or production test targets; target acceptance separate from local checks; a cache hit is not fresh evidence | DROPPED: "Continuous Mode" (verification every 15 minutes), the fixed six-phase pipeline run by default, the 80% coverage minimum, the 140-line shell secret scanner and the third-party cache tool. Phases now come from the project card's gate levels |
| the project design notes | n/a | n/a | assurance levels, lead runs long gates, worker report fields | pointed to by skill name, not restated |

## Claims about agent-harness behaviour

| claim | status |
|---|---|
| A worker that starts a background run and ends its turn loses the completion notice | verified by repeated observation (four occurrences); generic wording here |
| Stopping a piped test runner early can skip its cleanup | observed in practice; stated generically |

## Provenance, stated plainly

The guidance on counts ("N of M, and which tool"), treating a finding as a hypothesis, and suspecting the probe came from the maintainer's practice, including a private project. A separate reference file that held those rules at length was **removed** from the public release rather than reworded. The short rules that remain in `SKILL.md` are standard measurement practice (state the denominator and the instrument; a negative result from a broken instrument proves nothing).
