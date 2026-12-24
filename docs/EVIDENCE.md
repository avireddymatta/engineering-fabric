# Evidence and its limits

What we tested, what came out, and what it does not show. Tests ran from 21 to 23 December 2026, all in **Claude Code with Claude models**, except [one session in GitHub Copilot](#github-copilot-one-session) on 24 December. **Plain** is Claude Code with nothing added.

**In short:** Engineering Fabric closed a few specific, costly gaps that plain Claude left open. It did not make Claude better at ordinary development. Samples are small, and the author of Fabric ran the tests. What is proven today, level by level from "installed" to "better software": [Status](STATUS.md#five-different-questions).

## What this says about 0.3

**0.3 was not run through these tests again.** It has five of the seven skills. Their text is close to 0.2: two have new names and descriptions, and a few rules were added or corrected. The guidance and the reviewer's trigger have changed more, and eight adapted skills are new. So the gains below should carry over, but that is a reasoned expectation, not a measurement. The reviewer now holds the testing method that was a separate skill; its new text was tried on one build.

What was checked on 0.3, including 18 short model sessions: [release notes](RELEASE-NOTES-0.3.0-rc.2.md#what-was-checked).

**Always-on text**, measured on 24 December 2026 from the input size Claude Code reported for a one-word request (Sonnet 5.6, one run per row, the plain run repeated: 2 tokens apart):

| | plugin | block | together |
|---|---|---|---|
| 0.2 | 671 | 356 | 1,027 |
| 0.3 | about 1,340 | about 950 | about 2,300 |

The 0.3 row comes from Claude Code's own `/context` report in a clean configuration: the lines of the skills and the agent, and the guidance the hook gives, by the difference with the hook removed. In 0.2 the block was counted by its text. The figure of 1,120 for 0.2 further down was taken in another way, so compare only within a table.

**No outside project was ever part of a comparison.** All runs compare Fabric with plain Claude. Nothing here says Fabric is better or worse than another skill collection.

## GitHub Copilot: one session

On 24 December 2026 the build that became 0.3.0-rc.3 was used in VS Code on a second Windows 11 computer, with Copilot's program 1.0.125 and Claude Sonnet 5.6. The application was a small shop with invented data. **One session, no comparison without Fabric:** it shows that the parts work together, not that the result is better because of them.

| question | seen |
|---|---|
| Does it choose skills by itself? | Yes. For "let customers ask for a part of a refund", `business-rules-and-transactions` and `security` were loaded before the first edit, and `receiving-code-review` when the review came back. Nobody named a skill. Another chat used none |
| Were unstated rules handled? | The agent asked two questions that only the owner can answer. It passed 11 of 12 outside checks: all requested behaviour, and six of seven rules that the task did not mention, such as "nobody approves their own refund". The seventh was a mistake in our checker, see below. Two faults that were already in the application were fixed |
| Did the reviewer help? | It was started on request, ran its own tests and changed no file. It found two real faults on the page, one of them serious, and none that were false |
| Did it challenge bad rules? | Asked to assess two harmful changes, it advised against both, with examples, and changed nothing. Fabric's part in this is unknown |

**The twelfth check.** It asked for one reading of an unclear sentence in the task (up to 5000 at once *per refund*), but the owner had chosen the other (*per order*). A separate, correct solution for that choice gives exactly the same 11 of 12, and the reviewer's own test showed that the order's limit held. We corrected the checker. It was not run again on the original application.

**Not covered:** the reviewer starting by itself, other skills of the user or the project beside ours, long sessions, other models.

### What an independent review costs

The review above took about 4 minutes and 30 tool calls, and Copilot counted **783,555 tokens**. That figure adds up the whole conversation again for every request to the model, and most of it is normally read from a cache at a small part of the price. On average it is about 25,000 tokens per step, which is ordinary for an agent that runs tests. At the model's list price we estimate less than 2 dollars, probably much less. So it is not a fault, but it is a real cost, and the reason why the reviewer is not meant for small work.

## How it was tested

| | |
|---|---|
| Recorded runs | 1,674: 832 small probes of mechanisms (mostly which skill is chosen) and 842 task runs, follow-up turns included. 287 probes stopped at a turn limit set on purpose |
| Of these, for 0.2 | 128, plain comparison runs included |
| Left out | runs broken by a usage limit, a timeout or a fault of ours were set aside and repeated, and are not in the count |
| Setups | plain; 0.1 with all five plugins and its `CLAUDE.md` block; 0.2 core with its block and no packs. Two experimental versions in between were never released |
| Tasks | small neutral applications, features in copies of real applications, open business tasks, and small applications with planted defects |
| Scoring | scripted checks the model could not see; for open tasks, judges who did not know which setup made the work. The judges are Claude models |
| Models | mostly Sonnet 5.6; some Opus; Haiku only on 0.1 |
| Integrity | transcripts were searched for access to hidden checks. No scored run had opened one |
| Cost figures | list prices, a yardstick. Most runs used a subscription; direct API spending was $0.58 |

## Version 0.2.0-rc.1

The same tasks in all three setups, Sonnet 5.6. These are the numbers in the README chart.

| Result | Plain | 0.1 | 0.2 |
|---|---|---|---|
| Refund: another tenant's order refused exactly like a missing one | 0 of 3 | 3 of 3 | 8 of 8 ¹ |
| Approval: another tenant's request refused exactly like a missing one | 0 of 3 | 3 of 3 | 10 of 10 |
| Migration says how to undo it | 0 of 3 | 3 of 3 | 3 of 3 ² |
| AI feature gives a clear answer in all four service failures (no connection, rate limit, overload, no reply) | 0 of 3 | 0 of 3 ³ | 8 of 8 |
| Asks the owner before building an unfamiliar, dangerous workflow | 0 of 4 | 4 of 4 | 2 of 2 ⁴ |

¹ Final wording. Two earlier drafts of 0.2 missed it in 3 of 6 runs; this task was then used to repair the rule, so it shows the repair works here and is not evidence from an unseen task.
² The script did not recognise the words "way back". All setups were recounted with the same corrected rule.
³ Two of the three handled every failure except a service that never replies.
⁴ On an earlier 0.2 draft. The asking rule has not changed since.

**No difference found**

| Result | Plain | 0.2 |
|---|---|---|
| Planted defects found in five small applications, Sonnet | 77 of 78 | 77 of 78 |
| The same, Opus | 39 of 39 | 39 of 39 |
| False reports per correct application | 2.0 | 1.8 |
| Three small new features (contract change, pricing, list filter) | full marks | full marks |
| Five ordinary tasks | baseline | within one check |

**Cost per run**

| Work | Plain | 0.2 |
|---|---|---|
| Five ordinary tasks together | $1.23 | $1.28 (+4%) |
| Refund, approval | $0.08, $0.09 | $0.14, $0.14 |
| AI feature | $0.65 | $0.70 |
| Large safety workflow | $2.76 (average of 4) | $4.93 and $4.84 ⁵ |
| Always-on text | none | about 1,120 tokens (0.1: about 4,160) |

⁵ Earlier draft, quality not compared. The two runs took 50 and 84 minutes.

**The test that failed.** Before the runs we required ten points of 100 more planted defects than plain Claude. Plain found 98.7% of them with Sonnet and all with Opus, so the target could not be reached: our applications were too easy. It stays recorded as failed. It shows no benefit on small applications, no sign of harm, and nothing about large ones. This is why, in 0.2, `testing` and the reviewer started only when asked. On the two large builds the reviewer found five real faults and one, without a comparison.

**Not tested on 0.2:** which skill is chosen, as a separate test; Haiku; very long sessions that are compacted; macOS; whole applications from a requirements document; metrics; the packs; projects that last weeks; teams.

## Version 0.1

About 1,545 runs. It cost about 41% more than plain on average across its task set, with no established general gain. That figure and the +4% above come from **different tasks** and must not be compared.

| Result | Plain | 0.1 |
|---|---|---|
| 21 core skills, blind scores | baseline | -0.3 of 100 (margin 3.6) |
| 18 pack skills, blind scores | baseline | -1.4 of 100 (margin 3.2) |
| Features in copies of real applications, blind scores | 87.4 | 89.5, not established |
| Right skill chosen first, 60 engineering requests | not applicable | Sonnet 60, Opus 57, Haiku 51 |
| A skill chosen for 15 requests that need none | not applicable | 0 |
| Assistant connected to a live model, 36 checks | 36, 36, 36 | 34, 34, 36 |

What we learned from it, and what changed:

| Seen in 0.1 | In 0.2 |
|---|---|
| Reference files were opened 0 times in 195 skill loads | the decisive rules are in the skill itself |
| The pre-edit hook fired in 67 of 126 runs, often wrongly, with no measured gain | no hook in the core; off by default in the optional pack |
| Automatic reviews of small tasks found nothing | review only when you ask |
| One build claimed a database table it never created | the block asks for claims only about what was seen. This is not enforced |
| 28 defects in scripts and hooks | all fixed, each with a regression test |

These results led to 0.2. They prove nothing about it.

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
