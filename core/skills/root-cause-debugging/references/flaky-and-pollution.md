# Flaky, order-dependent and non-reproducible failures

## First: flaky or broken?

1. Re-run the failing test **alone**, with nothing else editing or restarting the system. A failure seen during contention (another process editing sources, a watcher restarting the server, a shared database in use) is not evidence either way.
2. Fails alone, every time: it is broken. Debug it normally.
3. Passes alone, fails in the full run: order dependence or shared state. Go to "Pollution".
4. Fails alone sometimes: timing or environment. Go to "Timing".

Record the result as a rate: "failed 3 of 20 runs alone".

## Pollution (passes alone, fails after other tests)

- Look for state that outlives a test: globals and singletons, module-level caches, environment variables, the clock, files, database rows without cleanup, servers left listening.
- Run the failing test after each other test file in turn to find the one that poisons it.
- When the symptom is a stray file or directory appearing during the run, this skill's `scripts/find-polluter.sh <path> <test-glob>` runs the test files one by one and stops at the first that creates it. It assumes `npm test <file>` runs a single file; for another runner, use a copy with that one line changed. It needs a POSIX shell (Git Bash or WSL on Windows).
- Fix by giving each test its own data (unique ids per run), resetting shared state in setup, and making cleanup run even when the test fails.

## Timing (intermittent alone)

Replace guesses about duration with waiting for the condition itself:

- Wait for the observable outcome (an element visible, a row present, an event received, a file existing), polling with a short interval and a clear timeout message that names what was awaited.
- Read fresh state inside the wait; do not cache it before the loop.
- An explicit delay is correct only when the behaviour under test is itself time-based (debounce, throttle, a ticking job). Then first wait for the trigger, then wait the documented interval, and write why in a comment.
- In end-to-end tests, prefer the framework's auto-waiting assertions over fixed sleeps (see the `testing` skill's end-to-end reference).

## Environment-dependent

Compare runtime versions, operating system, time zone and locale, environment variables, and data (empty against populated database). A failure only on one machine usually names one of these. Make the loop pin the relevant one.

## Truly non-reproducible

Raise the reproduction rate before theorising (see `feedback-loops.md`, "Intermittent bugs"). If it still will not reproduce, add tagged, temporary instrumentation at the suspected point, define the error signature to watch for, and record the conditions observed. Report it as unresolved with that evidence; never as fixed.

## What not to do

- Do not raise retry counts or timeouts to make a flaky test pass; that hides a race that users will hit.
- Do not skip or quarantine a test silently. Quarantine only with an open item in the project's home for open work (from the project card) that names the test, the failure rate and the suspected cause.
