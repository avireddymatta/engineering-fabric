# Events, the outbox, and webhooks

## Why an outbox

"Update the database, then publish the message" loses the message when the process dies between the two; "publish, then update" announces something that never happened. The broker's acknowledgement and your database write are never one transaction.

**Transactional outbox:** in the same database transaction as the state change, insert a row into an outbox table (event id, type, aggregate id, payload, created time). A relay (a poller or change-data capture) reads unpublished rows, publishes them, and marks them sent. Delivery is **at least once**: the relay can publish and crash before marking. (Pattern definition, the crash-before-recording duplicate and the need for idempotent consumers verified 2026-12-20 against https://microservices.io/patterns/data/transactional-outbox.html, which is the pattern's author's catalogue, not a standard.)

A table-backed queue works the same way without a broker: workers claim rows with a skip-locked select (the `database-change` skill), process, and mark done, all inside short transactions.

## Consumers are idempotent

- Every message carries a unique event id. The consumer records processed ids (an inbox table with a unique key) in the same transaction as its own effect, and skips duplicates.
- Or make the effect naturally idempotent: "set status to shipped", not "increment shipped count".

## Ordering

Assume none across keys. Where order matters per aggregate, partition by aggregate id and process one at a time per key, or carry a sequence number and reject or park out-of-order messages. Never assume global order.

## Poison messages

A message that fails every time blocks or loops forever. Count attempts; after N, move it to a dead-letter store with the error, alert, and keep processing others. Replaying from dead letter goes through the same idempotency guard, which is why key retention must outlive the dead-letter window.

## Event contracts

Events are contracts with consumers you may not know. Version them; add fields, never repurpose them; consumers ignore unknown fields. Carry enough to act on, or an id to fetch the current state; say which.

## Monitoring that matters

Outbox age of the oldest unsent row, relay error rate, consumer lag, dead-letter count. Age, not count, is the symptom users feel.

## Outgoing webhooks

- Sign every delivery (HMAC over the raw body plus a timestamp) and publish how to verify it.
- Include a unique delivery id and an event id; retry with backoff; deliver at least once and say so.
- Treat the subscriber's URL as untrusted: the server-side request rules in the `security` skill apply (allowlisted schemes, no private addresses, no redirects).

## Incoming webhooks

1. Verify the signature over the **raw** body before parsing, with a constant-time comparison; reject stale timestamps to stop replays.
2. Deduplicate by the provider's event id.
3. Store the payload and acknowledge with 2xx quickly; process from your own queue. Slow processing in the request makes the provider retry and duplicate.
4. Never trust the payload's claims about state; fetch the object from the provider's API when the decision matters.
5. Ignore event types you do not handle, explicitly.
