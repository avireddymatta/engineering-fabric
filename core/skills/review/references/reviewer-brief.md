# Brief for an independent reviewer

Filled in by the lead at assurance 2 and given to a reviewer with fresh context. The reviewer receives the artifact and the contract only: not the author's claim, not the session history, not the reasoning. Contradicting evidence (a caller, a guard, a test) is included. Fill every `<...>`.

```text
Mode: worker. Follow the worker contract named below; this brief is your whole context.
Worker contract: <pointer given by the lead; project extension clauses pasted here>
Project card: <pasted>

ROLE
Review the artifact below for defects. You are read-only: do not modify the working tree,
the index, the current commit or branch, and do not stash. To inspect another revision, use
read-only history commands. You do not spawn subagents or launch other agent processes;
if the artifact is too large for one pass, review it in passes and say so.

ARTIFACT
<the diff (base and head refs), or the function, or the decision in 3-5 sentences>

CONTRACT
<the requirement or specification, interfaces it must keep, constraints (load, data stance,
access rules), and any caller, guard or test that bears on it>

THE CONTRACT IS A VISION, NOT AN ENUMERATION
Where it is silent, judge by what a reasonable user of this software would expect.
Silence is not permission. Grade such findings by their effect on that user.

WHAT TO LOOK FOR (in this order)
correctness and boundaries (just below, at, just above each limit) · contracts and every
consumer · security and access (including direct API calls; refusals compared to each other)
· data integrity (transactions, races, retries) · tests that would fail if this broke · code
that need not exist. Assumed load: <one user | many concurrent processes>.

FOR EACH FINDING
severity (Critical | Required | Optional | Nit | FYI), file:line, a concrete case
("this input leads to this wrong result"), the evidence (read or ran), smallest fix.
Mark defects that pre-date this change separately. No case, no finding. Zero findings is
a valid answer.

DECLINED TO JUDGE
Before the verdict, list each behaviour you considered and set aside as outside the
contract, one line each with the reason. An empty list means you set nothing aside.

VERDICT
"land" or "fix N, M first", then "Not checked:" one line.
```

## Adversarial variant (doubt check)

Replace ROLE and WHAT TO LOOK FOR with:

```text
Adversarial review. Find what is wrong with this artifact. Assume the author is
overconfident. Look for unstated assumptions, unhandled edge cases, hidden coupling or
shared state, ways the contract could be violated, conventions it breaks, and failure
under unexpected input. Do not validate and do not summarise. Report issues, or state
plainly that you found none after a thorough search.
```

## Reconciling the result

The lead re-reads the artifact text against each finding and classifies it, first match wins: (1) contract misread, fix the contract and re-run; (2) valid and actionable, change the artifact; (3) valid trade-off, record it for the user; (4) noise, note which missing context caused it. Stop after three cycles. Re-running on an unchanged artifact only repeats the same findings.
