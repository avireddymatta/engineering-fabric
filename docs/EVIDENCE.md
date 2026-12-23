# Evidence and its limits

Tests of 21 to 23 December 2026, comparing Claude with and without Engineering Fabric. **Not a benchmark:** few runs per task, small fixtures, mostly Sonnet 5.6, judges that are Claude models, and an author who also ran the assessment. "Plain" is Claude without Fabric.

## Version 0.2.0-rc.1 (about 125 runs)

| what | plain | 0.2 |
|---|---|---|
| Another tenant's order refused exactly like a missing one (one task, also used to repair the rule) | 0 of 3 | 8 of 8, final text |
| AI feature: failed scripted checks | 4 in each of 3 runs | 0 in each of 8 runs |
| Migration says how to undo it (one task) | 0 of 3 | 3 of 3 |
| Asks before building in an unfamiliar area (hot work permits) | 0 of 4 | 2 of 2 |
| Four new build tasks | full marks | full marks: no gain |
| Seeded defects found in five small applications | Sonnet 77 of 78, Opus 39 of 39 | the same |
| False reports per correct application | 2.0 | 1.8 |
| Five ordinary tasks | baseline | within one check, cost +4% |
| Two small risky tasks, cost | about $0.09 | about $0.14 |
| Large hot work build, cost (0.2 before its last corrections; quality not compared) | $2.76 average | $4.93 and $4.84 |
| Always-on text | 0 | about 1,120 tokens |

**About the defect test.** The plan asked for ten points more than plain. Plain scored 98.7 and 100 of 100, so that could not be reached: the applications were too easy. The criterion stays recorded as failed. It shows no benefit on small applications; it does not show harm, and it says nothing about large ones. On the two large builds the reviewer found five and one real faults, without a comparison.

**Not tested on 0.2:** which skill is chosen, as a separate test; Haiku; context compaction; macOS; whole applications from a BRD; metrics; the packs; projects lasting weeks; teams.

## Version 0.1 (about 1,545 runs, historical)

It cost about 41% more than plain with no established general gain: 21 core skills -0.3 of 100 (margin 3.6), 18 pack skills -1.4 (margin 3.2), real repositories 89.5 against 87.4. Gains: the refusals (6 of 6 against 0 of 6) and the migration's way back (3 of 3 against 0 of 3). With the block, the right skill was chosen in 60 of 60 Sonnet prompts and none in 15 that needed none. The pre-edit gate gave false alarms and no measured gain. These results led to 0.2; they do not prove anything about it.

## Before 0.1 (historical)

These are results from small checks during development. They are **not a benchmark**. Each scenario ran once per condition (n = 1) on one model (Sonnet 5.5) against small neutral fixtures in `examples/validation/`. Results from one run can change on the next. Total spend on checks was roughly ten US dollars.

| what was checked | result |
|---|---|
| Does the model find the coordinator without a bootstrap? | about 2 of 6 tasks with descriptions only; 6 of 6 with the CLAUDE.md block |
| Does the CLAUDE.md block match the earlier hook-based bootstrap? | same activation on 7 tasks |
| Refund task (a lookup that disclosed existence) | hidden-check score 13 of 13 with the gate; about 1 in 11 before it was added |
| Approvals, UI, vendors, analytics, delegation scenarios | 16/16, 12/12, 21/21, 7/7, 12/12 |
| AI feature scenario | 14 of 15 |
| Payment capture scenario | 11 of 18; the earlier skill set also failed it. Unresolved. |
| Database change scenario | the model asked a question first, which is the intended behaviour |
| Gate unit tests | 22 of 22 |

Not claimed: guaranteed correctness, certification, token or cost savings, or results on other models or hosts. The gate quotes a card at write time; that mechanism was observed to help, but the sample is small.

Reproduce: `node examples/validation/run-scenario.mjs list`, then `prepare <id>`, run the prompt in a fresh session in the prepared folder, then `check <id> <folder>`.
