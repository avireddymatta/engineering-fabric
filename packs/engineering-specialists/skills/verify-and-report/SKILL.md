---
name: verify-and-report
description: Use when about to say work is done, fixed, passing, safe or ready; when writing results up for the user or a lead; or when a lead checks a worker's report. No claim without fresh evidence from a check that could have failed, then an honest report of what ran, what did not, and every count with its tool. Not for finding why something fails (the root-cause-debugging skill).
disable-model-invocation: true
---

# Verify and report: evidence first, then the claim

Axis gate: at assurance 0, run the one narrowest check that could fail, report it in one line ("Ran X, exit 0, 12 of 12 passed") and stop. Skip the ladder write-up, the report template and the target-acceptance line.
Mode: worker if this arrived as a brief. Then the report shape is the one in the `worker-contract` skill, and you run only the checks the brief names.

## The rule

No claim that something is done, fixed, passing, safe or absent without evidence produced **after the last change that could affect it**. A previous run, a worker's word, a green check on something else, or "the code looks right" are not evidence. If you have not run it since the last edit, you cannot say it passes.

## Evidence ladder (strongest first)

| rung | what you have | may be called |
|---|---|---|
| 1 | ran the behaviour the claim is about, saw the expected result, and saw it fail with the cause put back (red, then green) | verified |
| 2 | ran a check aimed at the claim (focused test, request to the endpoint, page load) and read its output and exit code | verified |
| 3 | ran a broader gate that contains the claim (suite, type-check, build) | verified, for what that gate covers |
| 4 | read the code or the diff | inferred |
| 5 | someone said so: a report, a comment, a doc, an earlier session | a lead to check |

Name the rung for every claim. Rungs 4 and 5 are never written as "verified".

## What to run, in order

1. **The narrowest check that can fail for this claim.** Before running it, know what failure would look like. A check that cannot fail proves nothing.
2. **The project's targeted gates** for the touched area, as the project card lists them (its quick and targeted levels).
3. **Long gates** (full suites, end-to-end, browser groups) only when the card or assurance level 2 calls for them, and only by whoever the card says runs them, normally the lead. A worker starts one only when the brief grants it, and always in the foreground.
4. Re-run after any edit that could affect a result. Do not repeat a passing run on unchanged code; it adds nothing.

| claim | needs | not enough |
|---|---|---|
| tests pass | the command's output: counts, 0 failed, exit 0 | an earlier run; "should pass" |
| builds / type-checks | that command, exit 0 | lint passing |
| bug fixed | the original symptom re-run and gone, plus a check that was red before the fix | "code changed" |
| regression test works | red on the old code, green on the new | passes once |
| worker finished | the diff on disk, key checks re-run by the lead | the worker's report |
| requirement met | each requirement line checked against behaviour | tests green |
| access is safe | negative probes, and the refusals compared to each other | the happy path works |
| "there is no X" | the search, its scope and the tool, ideally a parser | one empty text search |

## Reading output honestly

- Read the exit code before summarising output. Save the status before filtering, truncating or piping the output: a pipe can hide a failing exit code, and stopping a test runner early can skip its cleanup.
- Read the counts: executed, passed, failed, skipped, "no tests found". Zero tests run is not a pass.
- A cached or reused result is no evidence about anything outside its inputs.
- When a check says "nothing is wrong" or "this never happens", suspect the check first: wrong path, wrong request body, empty data set, wrong target. Prove it can see one known positive.
- A failure seen while another process was editing or restarting the system is not evidence either way. Re-run it alone before believing it.
- Do not run tests against a shared or production target. If the configuration points at one, stop and report the check as BLOCKED.

Treat every finding as a hypothesis until you have run or read the actual code; state the denominator ("N of M", and which tool counted); suspect the probe before the product.

## The report

Forms and status words (PASS, FAIL, BLOCKED, NOT RUN, N/A): `references/evidence-format.md`. A few lines at assurance 0 to 1; the full form at assurance 2 or whenever the user will read it as "ready". Either way it contains:

- **Ran:** each command, its exit code, a one-line result with counts.
- **Not run:** every expected check that did not run, and why. Never PASS for something not executed.
- **Counts:** "N of M (tool)". Always the denominator. "0 of 0" establishes nothing.
- **Verified / inferred:** kept apart. Say what you ran, not what you concluded.
- **Target:** local checks passing does not mean it works where it will run. State target acceptance separately, or "not applicable".
- **Risks:** what could still be wrong and the check that would show it.

No "should work", "probably", "seems to", and no expressions of success before the evidence is on the page.

## Lead vs worker

| lead | worker |
|---|---|
| Gates each worker report against the disk and by running: the diff matches the "Changed" list, one or two key checks re-run, one count spot-checked. Never forwards a worker's claim as verified. | Runs only the short blocking checks the brief names, in the foreground. Claims only what it ran. |
| Runs the long gates and reads the result when it arrives. | Never starts a long or background run unless granted. |
| When a worker's report is missing or garbled, gates the disk directly instead of asking again. | Lists every unrun check under "Not run". |

## Done means

- [ ] Every claim in the reply names its evidence rung; nothing on rung 4 or 5 is called verified.
- [ ] Every check is listed with its command and exit code, run after the last relevant edit.
- [ ] Every expected check that did not run is under "Not run" with a reason.
- [ ] Every count is "N of M (tool)".
- [ ] Every "fixed" or regression claim shows red before and green after.
- [ ] No success wording appears before its evidence.
