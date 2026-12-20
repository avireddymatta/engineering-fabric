# Idempotency and duplicate processing

Read when a write can be retried (by a client, a proxy, a queue, a job runner, a person double-clicking) or when an endpoint accepts an idempotency key, or a consumer receives at-least-once messages.

**Invariant.** One intent produces exactly one effect, however many times and however concurrently it arrives; the same key with a different request is refused, not replayed; a duplicate message changes nothing.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| same key, same body, sent twice in sequence | one effect; second answer replays the first (same status and body) | key ignored |
| same key, same body, N at once | one effect; others replay or answer 409 "in progress" | "look up key, then insert" across an await |
| same key, different body | refused (422 per the IETF draft) and no second effect | first response replayed for a different request |
| retry after a client timeout while the first is still running | one effect | key stored only after the work finishes |
| first attempt failed with a validation error, retried fixed | the retry is processed | failure cached as the key's final answer (decide and test either way) |
| distinct keys, same body | two effects (two intents) | dedupe by body hash collapses legitimate repeats |
| the same message delivered twice, or redelivered after a crash before ack | one effect | consumer without an inbox table or natural idempotency |
| key from another tenant or user | treated as a different key | keys global across tenants |
| key older than retention, replayed | the documented behaviour | retention shorter than the redelivery path |

## Check skeleton

```
reset fixture
fire N copies with one key, released together; verify effect_count == 1
fire 2 bodies with one key;                  verify effect_count == 1 and the loser got a refusal
fire N with distinct keys;                   verify effect_count == N (or the business limit)
consumer: deliver(msg); deliver(msg); crash_after_effect_before_ack; redeliver -> effect_count == 1
```

Runnable over HTTP: `node scripts/concurrency-probe.mjs --spec s.json --key same --rounds 5` with a `verify` request that counts the effect. A consumer is tested in-process: call the handler twice with the same message id inside the test runner.

## False passes

- Sequential replay tested, concurrent never: the race is the common bug.
- Counting 2xx answers instead of effects: replays are 2xx too. Count the effect (rows, postings, messages sent).
- The probe generates a fresh key per retry, so it tests nothing.
- One round: a race may pass once by luck. Repeat with `--rounds`.

## Checklist

- [ ] Key derived from the intent; claimed atomically under a unique constraint.
- [ ] Sequential, concurrent and different-body cases each verified by effect count.
- [ ] Behaviour for in-flight duplicates and failed first attempts decided and tested.
- [ ] Consumers deduplicate by message id in the same transaction as the effect.

Deeper: the `api-and-integration` skill: `references/idempotency-and-retries.md` (key rules, status codes, retention), `references/events-and-outbox.md` (at-least-once consumers).
