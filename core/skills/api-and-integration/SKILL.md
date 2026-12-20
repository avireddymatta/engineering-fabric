---
name: api-and-integration
description: Use when designing or changing an HTTP endpoint, a module or service contract, an event, message or webhook, or a call to an external system such as an ERP, payment, identity or vendor API. Contract first, one error and refusal model, idempotent writes, outbox delivery, timeouts and retries with budgets, contract tests. Not for the access rules themselves (the security skill) or schema-only work (the database-change skill).
---

# API and integration: contracts that hold under retries, concurrency and partial failure

Axis gate: a copy or message-text change that leaves every status, field and behaviour unchanged needs none of this; make it and run the narrowest check. A new endpoint, a changed contract or a new external call is assurance at least 1; anything that moves money, postings or another team's data is assurance 2.
Mode: worker if this arrived as a brief. Then contract decisions missing from the brief are NEEDS-DECISION, not guesses; you never call a real external system, sandbox included, unless the brief grants that exact target.

The card's conventions win: error envelope, status code choices, naming, route style, the API-before-UI order. Where it is silent, use the defaults in the references and say so once.

## 1. Contract first

Write the contract before the handler, in the form the project keeps (shared types, schema file, OpenAPI). A contract is everything a caller must know: input and output shapes, every error and refusal, who may call it, whether a retry is safe, ordering and paging rules, limits, and how slow it may be.

- **Every observable behaviour becomes depended on** (Hyrum's law): error text, ordering, timing, extra fields. Expose on purpose; return mapped response objects, never raw storage rows.
- **Additive by default**: new optional fields and new endpoints. Removing, renaming or retyping a field is a breaking change (section 5).
- **Validate at the boundary**: request input, and responses from external systems too: they are untrusted data.
- Producer first, then consumers, in one change where the project allows it.

## 2. Errors and refusals: one model

- One error shape everywhere (the card's, or RFC 9457 problem details), with a stable machine code and a human message that names the next move. Never stack traces, SQL or internal identifiers.
- **Refusals are compared to each other, not only to success.** "Exists but not yours" and "does not exist" get the same status and the same body shape. Answering 403 for one and 404 for the other tells an attacker which identifiers exist (CWE-204). Choose one response for both and pin it with a test. Reasoning and matrix: the `security` skill.
- Validation failure uses one status project-wide (400 or 422, the card decides), with per-field details.
- Status table and envelope: `references/http-contract.md`.

## 3. Collections

Every list endpoint pages with a maximum page size and a stable order that ends in a unique key. Filters and sorts come from an allowlist: an unknown parameter is refused, never silently ignored, because an ignored filter returns everything. Say whether totals are exact. Details: `references/http-contract.md`.

## 4. Writes that survive retries and races

- **Idempotency**: any write a user, client, queue or scheduler may repeat carries a key derived from the intent, claimed atomically by a unique constraint, guarded by a hash of the payload. A check followed by an insert is a race. Every call has three outcomes: success, failure and **unknown**.
- **Lost updates**: edits with think time carry a version (ETag with `If-Match`, or a version field); a stale write gets a conflict, never a silent overwrite.
- **Long work** returns 202 with a status resource instead of holding the request open.

Recipes, status codes and the retry rules: `references/idempotency-and-retries.md`.
An operation an assistant or agent will call gets the same authorization, validation, idempotency and audit as a user request, and a typed contract (`intelligence-native-engineering`, architecture).

## 5. Change, version, deprecate

Find every consumer before changing a contract: other packages, clients, jobs, exports, other teams. Prefer one version that grows. A breaking change to a contract with consumers you do not deploy yourself needs a new version or an expand/contract sequence, an announced deprecation, measured usage of the old form, and removal only at zero. Before go-live, with the user's rebuild ruling on the card, change producer and consumers together in one change instead.

## 6. Cross-boundary effects and external systems

- **A state change and the message announcing it commit together**: write an outbox row in the same transaction; a relay delivers at least once; every consumer deduplicates. No queue gives exactly-once across a consumer crash. `references/events-and-outbox.md`.
- **Every outbound call has a timeout.** Retry only what is retryable and safe to repeat, with exponential backoff, jitter, a cap and a retry budget; honour `Retry-After`. Stop calling a dependency that keeps failing (circuit breaker).
- **Wrap each external system in one adapter** that translates its model, errors and quirks into yours, so its vocabulary does not leak into the core.
- **Decide who owns each piece of master data**, and reconcile on a schedule: a comparison report finds what a lost message never will.
- Inbound webhooks: verify the signature over the raw body, reject stale timestamps, deduplicate by event id, acknowledge fast, process from your own queue.
- ERP, SAP-style OData and RFC interfaces, vendor quirks: `references/external-systems.md`. Each fact there carries a source and a date; re-check before relying on it.

## 7. Service boundaries

Split along business capabilities, not technical layers. Services do not share tables; they share contracts. A workflow across services is a saga with compensating steps, not a distributed transaction. Do not split a module into a service before something real (scale, team ownership, deploy cadence) varies across the seam.

## 8. Prove it

- **Contract tests on both sides** of each boundary: the producer returns what the consumer's types say. `references/contract-tests.md`.
- **Refusal matrix**: for each protected route, a missing id, another user's id and a malformed id; assert the first two responses are identical.
- **A retry of the same write** returns the first result and creates nothing new; the same key with a different payload is refused.
- **Two concurrent writes** produce one winner and one conflict.
- **Failure doubles**: the external system's test double can time out, return errors, duplicate and reorder messages. Real external systems, sandboxes included, only with a grant naming the target.

## Lead vs worker

| lead | worker |
|---|---|
| Owns contract decisions and consumer inventory; asks the user about breaking changes to contracts others consume | Implements the contract in the brief; a missing decision is NEEDS-DECISION |
| Grants any call to an external sandbox or shared environment | Uses only doubles and local services unless granted |
| Runs cross-package and end-to-end gates | Runs the brief's short checks, including the refusal and retry tests it wrote |

## Before you write the change
- List who calls this contract today. Change it only by adding, unless every consumer is moved in the same change.
- A write that can be retried (timeout, double click) needs an idempotency key and one effect; test two identical calls and five at once.
- For an outside system, say what you did not verify against its real documentation or a recorded response.

## Done means

- [ ] The contract (or its diff) is written down, including errors, refusals, retry safety and paging.
- [ ] Refusal matrix run; out-of-scope and missing responses shown to be identical.
- [ ] Every state-changing endpoint is idempotent or documented unsafe to retry; a retry test exists.
- [ ] Every outbound call has a timeout; retries are bounded, jittered and limited to retryable, idempotent calls.
- [ ] Consumers found and updated: "N of M (tool)"; contract tests green on both sides.
- [ ] What was not exercised against a real system is listed under Not run.
