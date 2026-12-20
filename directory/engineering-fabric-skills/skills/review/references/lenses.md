# Review lenses: questions to ask

Work top to bottom; stop adding low-value findings once a structural or correctness problem is found. One structural problem and ten nits means the structural problem is the review.

## Correctness

- Does it do what the request or specification says? For behaviour the spec is silent on, would a reasonable user expect this? Silence is not permission.
- Edge values: empty, null, zero, one, the last item, the maximum, negative, rounding, currency and unit conversions, time zones and day boundaries, daylight-saving shifts.
- Boundaries: for every limit the change introduces or touches, try the value just below, at and just above. Judge each result by the rule the code itself states, not only by the examples in the ticket.
- Error paths: what happens on failure of each call? Is every error either handled or surfaced, never swallowed?
- Callers: if a signature, return value or behaviour changed, find every caller (with a parser or language server, not only text search) and check each.
- Fix location: was a shared bug fixed once in shared code, or patched in one caller?

## Contracts and compatibility

- Which consumers read what changed (other packages, clients, jobs, exports, events)? Do they still parse it?
- Do wire formats and types agree (field names, optionality, units, date formats)?
- Defaults: does a new default change behaviour for existing data or callers?
- Stored data: will old records still load? Old clients still work?
- Removal: is anything removed still referenced from configuration, strings or dynamic lookups?

## Security and access

- Input from users, files, other services: validated where it crosses into trust?
- Authorisation on every path, including the direct API call the UI never makes. Tenant or ownership scope on every query, including lookups by name or id.
- Refusals compared: "exists but not yours" and "does not exist" look the same.
- Secrets, tokens and personal data out of code, logs, errors and artifacts.
- Injection: queries parameterised; output encoded for its context; no shell strings built from input.
- Dependencies: a new one justified, maintained, licensed compatibly; an upgrade checked against its changelog, one at a time, with the lockfile diff read.

## Data integrity

- Several writes that must succeed together run in one transaction, in a safe order.
- Check-then-write sequences under concurrency: two requests at once give one result, not two.
- Retries: safe to repeat (idempotent), or guarded.
- Migrations: follow the data stance on the project card (rebuild allowed before go-live, forward-only after); a written rollback path at assurance 2.
- Every field read somewhere is written somewhere, and the other way round.

## Tests

- A test exists at a seam for each new behaviour and for the fix.
- It would fail if the change broke: answered by a mutation run at assurance 2.
- Expected values are independent of the code; no assertions on mocks.
- Regression tests fail against the defect put back in place.

## Simplicity

- Does this code need to exist? Is it already in the repo (name the path), the standard library, or an installed dependency?
- Abstraction with one implementation, configuration nobody sets, an option nobody passes.
- Near-copies that must change together: merge.
- A function doing several unrelated jobs: split by job, never by line count.
- A refactor: count the concepts a reader must hold before and after. If the count is unchanged, it relocated complexity.
- A new conditional bolted onto an unrelated flow usually signals a missing model.
- A change that grows an already large file: decompose first, then add.

## Scale and speed (when the assumed load makes them matter)

- A query per item in a loop; unbounded lists or memory that only grows; quadratic work on large input.
- Work every process repeats that should happen once; per-process state that must be shared (rate limits, locks, caches).
- Missing paging on list endpoints and exports.
- Big slowdowns are findings; small wins are suggestions.
