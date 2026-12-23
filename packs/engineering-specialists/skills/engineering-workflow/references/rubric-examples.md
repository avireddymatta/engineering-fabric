# Rubric examples

Read this only when two levels look equally right. Scores are S R U V D B; levels are assurance / coordination / discovery.

| task | S R U V D B | A / C / D | tier | what that means in practice |
|---|---|---|---|---|
| fix a typo in a button label | 0 0 0 0 0 0 | 0 / 0 / 0 | T0 | change, type-check or the one test, one-line report |
| docs-only change to a README | 0 0 0 0 0 0 | 0 / 0 / 0 | T0 | no checks beyond a link or render check if one exists |
| change a validation message the client sees | 0 0 0 0 0 1 | 1 / 0 / 0 | T1 | assert the new text in a test; no plan |
| rename a type across 200 files in one package with a codemod | 1 0 0 0 0 0 | 0 / 1 / 0 | T1 | plan the batches in the reply; the type-checker is the proof; no review agent |
| add a form field that mirrors an existing one | 0 1 0 0 0 1 | 1 / 0 / 0 | T1 | test the field's behaviour; follow the sibling |
| bump a minor dependency in one service | 0 1 1 0 1 0 | 1 / 1 / 1 | T1 | read the changelog, state the assumption, run the service's tests |
| flaky test in CI, cause unknown | 0 1 2 0 0 0 | 1 / 0 / 2 | T2 | reproduce first (a loop that can fail), then fix; no question to the user yet |
| one-line change to an access check | 0 2 0 0 0 1 | 2 / 0 / 0 | T2 | negative tests, compare the refusals to each other, independent review; no plan file |
| add a nullable column and show it, pre-live database | 1 1 0 0 1 1 | 1 / 1 / 0 | T1 | rebuild allowed by the card's data stance; API before UI |
| the same column, live database, with a backfill | 1 2 0 2 1 1 | 2 / 1 / 0 | T3 | rollback path first, backfill tested on a copy, independent review |
| change rounding in an invoice total | 0 2 1 1 0 2 | 2 / 0 / 1 | T3 | boundary tests at the rounding edges; state the rule assumed or ask if no precedent |
| change an event schema other teams consume | 2 1 1 2 2 1 | 2 / 2 / 1 | T3 | contract first, versioned; consumers named; plan in the plan home |
| new purchase-order sync from an ERP OData service | 1 2 2 2 2 2 | 2 / 2 / 2 | T3 | discovery first (paging, idempotency, error codes from primary docs), then plan, then build |
| throwaway prototype the user calls throwaway | any | user override | T0-T1 | no tests beyond running it; say it is a prototype in the report |

## Tie-breaks

- Assurance between two levels: take the higher. Proof is cheap next to a wrong release.
- Coordination between two levels: take the lower. A plan can be added the moment a fact needs one.
- Discovery between two levels: take the higher only when the unknown sits on a V2 or R2 outcome; otherwise state the assumption and proceed.
- File count is not scope. Two hundred files in one package is S1; two files in two services is S2.
- Score what the change does, not where it lives: a comment edit in an access-control file is R0. The card's floors still apply to that path.
- Reversibility follows the card's data stance: on a pre-live project where the data is rebuilt from a seed, a schema change is V0 or V1; on live data it is V2.
- A `?` score is re-scored as soon as one read or one run answers it, and the change is stated as a re-assessment.

## De-escalation examples

- "Re-assessed: D2 to D0, the vendor call is already wrapped by the existing client and its tests."
- "Re-assessed: S2 to S1, the second package only re-exports the type."
- "Re-assessed: U2 to U0, the spec answers it in its error-handling section."
