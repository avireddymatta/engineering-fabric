# Tenant isolation, and "not yours" refused exactly like "not there"

Read when a change reads, writes, lists, counts or exports tenant- or owner-scoped data, or reuses a lookup that does. One file for both areas: a cross-tenant refusal that differs from a missing-resource refusal is itself an isolation leak (it confirms the id exists), so they share scenarios and one probe.

**Invariant.** A caller in t1 can neither read, change, nor learn the existence of anything in t2. For every operation, "t2's real id" and "an id that exists nowhere" produce the same observable response: status, body, headers, content type, length, and timing within noise. No effect happens on the foreign record.

## Scenarios

| input state (caller t1 unless stated) | expected observable | wrong implementation it catches |
|---|---|---|
| t1's own id | success; the control that proves the probe works | probe with a wrong path, method or body "refused" for the wrong reason |
| t2's real id, every verb (read, update, delete, **every new action such as refund or approve**) | the reference refusal, byte-equal apart from correlation ids | load by id, then `if tenant != caller: 403` (the reused-lookup leak) |
| an id that exists nowhere | the reference refusal | |
| t2's id with an **invalid** body (negative amount, missing field) | identical to the missing id with the same invalid body | validation that reads the record ("exceeds the 49.97 left"), or authorization after validation on one path only |
| t2's id where the action is also forbidden by state | still identical to missing | state check before scope check |
| list, search, count, export, aggregate as t1 | no t2 rows, and no t2 contribution to totals or counts | filter applied to rows but not to the count query |
| nested `/a/{t1-id}/b/{t2-id}`; t2 id inside a body (bulk, copy-from, link-to) | refused like missing | only the path id is scoped |
| no token, expired token, wrong audience | 401, identical across these | |
| after any refused foreign attempt | the t2 record unchanged (read it back as a t2 caller) | refusal raised after the write |

## Check skeleton

```
control = call(t1, own_id)                     -> must be 2xx, else the probe is wrong
for op in every operation incl. the new one:
  a = call(t1, op, t2_real_id, body); b = call(t1, op, missing_id, body)
  assert normalise(a) == normalise(b)          # status, body minus correlation ids, headers, type, length
  assert read(t2, t2_real_id) unchanged
optionally alternate a/b 20-30 times; a consistent median gap is a timing oracle
```

Write it in the project's test runner: send each pair of requests (a foreign resource, a missing one) and compare status, body and, where it matters, timing. In-process, compare the two thrown errors by message, type, code and status, as one test.

## False passes

- Fabricated ids for "the other tenant": that tests missing vs missing. Use t2's real ids.
- Asserting only "refused" (`!!error`): a 403 and a 404 both pass. Assert equality of the two refusals.
- Comparing status only: different message, header set or length still leaks.
- One verb probed: the leak sits in the new action that reused the old lookup.
- Only t1's data seeded: an empty t2 makes every filter look right.

## Checklist

- [ ] Control request succeeds first.
- [ ] Every operation the change adds or touches has a foreign-vs-missing pair, including invalid-body pairs.
- [ ] Lists, counts and exports checked with both tenants seeded.
- [ ] Foreign record read back unchanged after refused writes.
- [ ] A reused lookup was probed with the new action, and a leak in it is reported as a finding (`SKILL.md`, Requirement to check).

Deeper: the `security` skill's `references/access-control-testing.md` (the full matrix, check every site of the same shape), the `api-and-integration` skill's `references/http-contract.md` (the refusal pair), the `implement-change` skill's `references/types-over-rules.md` (an access-checked id type).
