# Evidence and its limits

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
