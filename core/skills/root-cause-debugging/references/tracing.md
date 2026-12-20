# Localising: boundaries, backward tracing, bisection

## Instrument each boundary once

When a request crosses several components (client, API, service, database; or pipeline, build, packaging), log at every boundary what enters and what leaves, plus the environment and configuration each layer actually sees. Run once. The first boundary where the value is wrong is where to look; everything downstream is a symptom.

- Tag every temporary line with one unique prefix (for example `[DBG-7f3a]`). Cleanup is then one search, and "0 of N left" is provable.
- In tests, write to standard error rather than through an application logger that may be silenced.
- Log before the dangerous operation, not only after it fails.
- Never log secrets, tokens or personal data, even temporarily.
- Prefer a debugger or REPL breakpoint when the environment allows; one breakpoint beats ten log lines.

## Trace backwards from the bad value

1. Observe the symptom (an error, a wrong file location, a wrong total).
2. Find the line that directly produced it.
3. Ask what called it, and with which value.
4. Keep going up until you reach the place the wrong value was created: an uninitialised field read too early, an empty string treated as "current directory", a default that hid a missing setting.
5. Fix there. If you cannot trace further, capture a stack trace at the point of use (create an error object and print its stack) and read which caller and which test triggered it.

Fixing where the error appears, instead of where the value was created, leaves the cause in place for the next caller.

## After the fix: make the bug hard to reintroduce

Once the root is fixed, consider a check at each layer the bad value passed through, when the layers are independent entry points: validation at the entry boundary, a precondition in the business logic, an environment guard for dangerous operations (for example refusing to write outside a temporary directory during tests). Each layer catches a path the others miss. Keep it proportional: one well-placed check is often enough, and duplicate validation of the same rule in many places is its own defect (see the `review` skill's defect classes).

## Compare with a working sibling

When similar code works, list every difference between the working and the broken case: inputs, configuration, call order, environment, data shape. Do not dismiss a difference as "cannot matter" before testing it.

## Bisection over history

When a bug appeared between two known states, automated bisection (the version-control tool's bisect run with the loop command as the test) finds the first bad commit in a few steps.

Caveats:
- Bisection checks out other commits, which moves the working tree. Run it only on a clean tree, only as the lead, and only where the project card allows. A worker asks for it with a REQUEST line instead.
- A separate worktree or clone avoids disturbing the main checkout; creating one is also a git write that needs the same permission.
- Uncommitted fixtures and ignored files do not travel with old commits; make the loop self-contained first.
- Bisect over data sets or dependency versions works the same way and needs no history moves.

## Performance regressions

Logs rarely explain slowness. Measure a baseline with a timing harness, a profiler or the database's query plan, then bisect or vary one factor at a time. Report numbers before and after, from the same harness.
