# Access control: how to test it so the test can fail

## The matrix

For every protected route and method in the change (and its siblings of the same shape):

| caller | target | expected |
|---|---|---|
| owner, tenant A | A's object | success |
| other user, tenant A, without the right | A's object | refused per the project's rule (often 403 for an action on a visible record, 404 when the record is not visible) |
| user, tenant B | A's real object id | refused, **identical to the missing-id response** |
| user, tenant B | a well-formed id that exists nowhere | refused, the reference response |
| user, tenant B | a malformed id | validation refusal |
| no token / expired token / token for another audience | A's object | 401 |

Include list endpoints (does a filter leak other tenants' rows?), search, exports, counts and aggregates, attachments and file downloads, nested routes (`/a/{id}/b/{bid}` where `bid` belongs to another `a`), and any endpoint that accepts an id in the body (bulk actions, "copy from", "link to").

## Rules for the probe

1. **Prove the probe can succeed.** Run the legitimate caller's request first and see success. A refusal from a probe with the wrong path, method or body looks exactly like a working access check.
2. **Use real ids from the other tenant.** A fabricated id tests "not found", not "not yours".
3. **Compare refusals with each other.** Status, body, headers and (roughly) timing for the foreign id must equal those for the missing id, apart from correlation ids. Different answers tell an attacker which ids exist.
4. **Check the body of every success**, not just the status: a 200 with an empty list can still leak counts or names in another field.
5. **Run it against the running service.** A unit test of the check function does not prove every route calls it.
6. **One run at a time** on a shared environment, and only with a grant naming it.

## Check every site of the same shape

When one handler leaks, search for every handler of the same shape: other handlers that load by id and check afterwards, copies of another handler, name lookups used to resolve ids, and joins that pull in another tenant's rows. Report "N of M handlers of this shape fixed (tool)". Prefer a shape the compiler enforces: the data function accepts only an access-checked identifier type that only the check can construct (`implement-change` skill, `references/types-over-rules.md`).

## Writing the negative tests

- Two tenants, each with at least one object of every kind the route touches.
- A test per matrix row that matters, asserting status **and** body.
- One test that compares the missing-id and foreign-id responses directly.
- Break the check on purpose once (comment out the scope) and see the test go red; a test that cannot fail proves nothing.

The general rule behind this, for any closed disclosure, is in the `verify-and-report` skill: compare refusals to each other, not only to success.

Runnable probe for the refusal pair: the `testing` skill's `scripts/refusal-compare.mjs`; scenarios in its `references/patterns/tenant-isolation-and-refusals.md`.
