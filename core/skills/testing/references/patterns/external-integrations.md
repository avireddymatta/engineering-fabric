# External systems and ERP (SAP-style) integrations

Read when a change calls, or is called by, a system you do not deploy: an ERP, a payment or identity provider, a vendor API, middleware.

**Invariant.** Every outbound effect happens exactly once or is reconciled; an unknown outcome (timeout) is never treated as failure or success; their data is validated at one adapter; your records and theirs can be compared by key and by totals.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| their system times out after receiving the request | intent recorded before the call; retry uses the same idempotency reference, or a reconciler resolves it; no second posting | blind retry without a key; timeout treated as failure |
| 429 or 503 with `Retry-After` | backoff honoured, attempts capped | immediate retry loop; retry on 4xx |
| success status with an error body (or a failure return table beside a technical success) | treated as failure; messages read | status-only check |
| partial success in a batch | per-item outcomes recorded; failed items retried alone | whole batch retried, duplicating the successes |
| messages arrive out of order or twice | per-key order enforced or detected; duplicates skipped | assumed global order |
| stale read (their ETag changed between read and update) | the precondition failure surfaces as a conflict | update without `If-Match` |
| modifying request needing a CSRF token handshake: token fetched, cookies kept with it; on a token error, fetch once more then fail | one re-fetch, never a loop | token without its session cookies; infinite re-fetch |
| a recorded response fixture with an extra field, a missing optional field, a different date format | adapter accepts or quarantines per the contract | parser that assumes every field |
| our transaction rolls back after the call was made | no orphan posting (call made via outbox after commit) | call inside the database transaction |

## Check skeleton

```
adapter tests: replay recorded fixtures (success, each documented error, timeout, throttled, malformed)
  through the adapter with the transport stubbed; assert domain result + recorded external reference
fault test: stub returns timeout on attempt 1, success on attempt 2 -> assert one effect, same reference
reconcile test: seed ours and theirs with one missing, one amount mismatch -> both listed
```

The CSRF and ETag rows follow the SAP Gateway and OData behaviour recorded, with sources and dates, in the `api-and-integration` skill's `references/external-systems.md`; anything else about a specific SAP interface (RFC/BAPI commit, IDoc status, `$batch` token placement) is **to verify against SAP documentation** for the release in use. Do not encode an SAP behaviour in a test from memory.

## False passes

- Hand-written fixtures that contain what the adapter expects: record real sandbox responses (with a grant) or copy documented examples, and keep the source.
- Mocking your own adapter instead of the transport below it.
- A test that calls the real external sandbox without a grant, or production at all.

## Checklist

- [ ] Fixtures per outcome, with their source and date.
- [ ] Timeout, throttling, partial batch, duplicate and out-of-order cases covered.
- [ ] External reference stored; reconciliation report tested with seeded differences.
- [ ] Vendor-specific facts marked with their source, or "verify against vendor documentation".

Deeper: the `api-and-integration` skill: `references/external-systems.md`, `references/idempotency-and-retries.md`, `references/events-and-outbox.md`, `references/contract-tests.md`.
