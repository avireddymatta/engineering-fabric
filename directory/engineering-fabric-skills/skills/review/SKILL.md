---
name: review
description: Use when reviewing a diff, branch, pull request or plan for defects before it lands, when acting on review feedback you received, or when a high-stakes decision needs an adversarial second look. Lenses in order of cost, severity labels, a concrete case and evidence per finding, review by experiment. Not for a quick bug pass or posting comments on a pull request (the built-in code-review skill).
---

# Review: find what is wrong, prove each finding

Axis gate: at assurance 0, re-read your own diff once against the request and stop; nothing to write up. At assurance 1, a self-review through the lenses, writing findings only if there are any. Independent fresh-context review and the doubt check are for assurance 2 only.
Mode: worker if this arrived as a brief. Then the review is read-only unless the brief says to fix, and you spawn nothing: independent review and doubt become a written self-check plus a line "REQUEST: independent review of <artifact>" for the lead.

For a bug-hunting pass over a pull request, or comments posted on it, prefer the built-in `code-review` skill. This skill adds the lenses, experiments, independent review and the doubt check, and the rules for receiving feedback.

## 1. Scope and context

- Review what was named; otherwise the uncommitted changes; otherwise the last commit.
- Read the diff, then the code it connects to: callers of every changed function or signature, what it calls, its tests, its configuration. A change can break code it does not touch.
- Before running anything, confirm the checkout is the reviewed ref and name it; if the tree holds uncommitted edits from elsewhere, evidence from it may describe code that is not in the change.
- Find the expected load in the repo (one person, a few users, many concurrent processes) and state which you assumed.

## 2. Lenses, in order of the cost of being wrong

1. **Correctness:** meets the request; empty, zero, one, last, maximum, rounding, time zones; at each limit try just below, at and just above, judged by the code's own rule; error paths; a fix in one caller while the shared code stays broken.
2. **Contracts and compatibility:** changed signatures, responses, schemas or events, and every consumer of each; wire format against types; changed defaults; stored data and old clients.
3. **Security and access:** input validated at trust boundaries; authorisation on every path, including direct API calls that skip the UI; tenant scope; refusals compared to each other (no existence oracle); secrets in code or logs; injection.
4. **Data integrity:** multi-step writes in one transaction; write order; check-then-write races; retries safe to repeat; migrations matching the data stance on the project card.
5. **Tests:** present at a seam; would fail if the change broke (answer by experiment, below); assert real behaviour, not mocks.
6. **Simplicity:** code that need not exist; a near-copy of an existing helper (name its path); abstraction with one use; a refactor that relocates complexity instead of removing it; feature logic inside a shared module.

Scale and speed join when the assumed load makes them matter. Questions per lens: `references/lenses.md`.

## 3. Review by experiment

Answer "would the tests catch a break here?" by running, not reading: copy the file, invert one condition the change adds, run the focused tests, restore from the copy and diff to confirm the restore. A mutation that stays green is a finding: name the missing test. The lead runs this on a clean checkout it owns; a worker only when the brief allows running tests.

## 4. Each finding

- **Severity:** Critical (users hit it, security, data loss, breaks at the expected load) · Required (fix before it lands) · Optional · Nit · FYI. Mark defects that already existed in the base separately from regressions this change introduces.
- **Location** (file and line) and **a concrete case**: "this input or situation leads to this wrong result". No case, no finding.
- **Evidence:** what you read or ran; verified and inferred kept apart (the `verify-and-report` skill's ladder).
- **Smallest fix**, preferring one that deletes code.

Before reporting, re-check each finding against the callers, guards and tests that reach it, and drop what they rule out. Zero findings is a valid result. A shortcut marked in a comment that names its limit is a decision, not a finding, unless the assumed load already crosses it. No style taste, no vague worries.

Output: one line per finding for a small review; the four-part form (what this is, problem, fix, cost of skipping) at assurance 2. Number findings across groups. End with `Verdict:` (land, or fix N and M first) and `Not checked:`.

## 5. Independent review (assurance 2)

A reviewer with fresh context gets the **artifact and the contract** (requirement, constraints, interfaces), never the author's claim or reasoning; contradicting evidence (a caller, a guard, a test) goes in. Brief: `references/reviewer-brief.md`; the lead spawns it per the `delegate-and-gate` skill.

Reconcile by re-reading the artifact against each finding, classifying in this order: contract unclear (fix the contract first) · valid (change it) · valid trade-off (write it down for the user) · noise (note which missing context caused it). Stop after 3 cycles and take what remains to the user. **Doubt theatre:** two cycles with substantive findings and none classified actionable means you are validating, not reviewing; stop and escalate.

## 6. Doubt check, for decisions that must not be wrong

Before an access rule, a money or quantity calculation, an irreversible operation or a concurrency claim stands: write the CLAIM in two lines, extract ARTIFACT and CONTRACT, and get an adversarial pass ("find what is wrong; do not validate; say so if nothing after a thorough search"). Without a fresh reviewer (worker mode, or none available): re-read ARTIFACT and CONTRACT as if new, list three ways the contract could be violated with the check that would show each, run those checks, and label the result "self-check, not independent". Another model or external tool only with the user's explicit permission for that call.

## 7. Receiving feedback

Read every item; restate any unclear item and resolve it before implementing any; check each against the code; push back with evidence where it is wrong for this code base; implement one item at a time with its check. Detail: `references/receiving-feedback.md`.

## Lead vs worker

| lead | worker |
|---|---|
| Chooses depth from the assurance level; spawns the independent reviewer at level 2; reconciles | Reviews read-only; fixes only if the brief says so |
| Runs mutation experiments on a clean checkout | Writes the self-check; adds REQUEST lines; never spawns |
| Decides on pushback with the user when feedback conflicts with earlier rulings | Reports disagreements with evidence under "Needs decision" |

## Done means

- [ ] Reviewed ref named; load assumption stated.
- [ ] Every finding has severity, location, a concrete case and evidence marked verified or inferred.
- [ ] Pre-existing defects are labelled apart from regressions.
- [ ] At assurance 2: at least one mutation run, and an independent review or a labelled self-check.
- [ ] Verdict and "Not checked" lines present; zero findings stated plainly when true.
