# Feedback loops

The loop is most of the work. With a fast, deterministic check that goes red on this exact bug, bisection, hypotheses and instrumentation all become mechanical. Without one, reading code produces theories nobody can test.

## Ways to build one (first that works)

| # | loop | good for | watch out |
|---|---|---|---|
| 1 | an existing failing test, run alone | anything already covered | it may fail for a different reason than the report: compare the message to the symptom |
| 2 | a new focused test at the seam that reaches the bug (unit, integration or end-to-end) | logic, contracts, data shape | too shallow a seam (one caller when the bug needs two) gives false confidence |
| 3 | an HTTP request script against a running local server | API behaviour, status codes, refusals | wrong route or body returns 400 or 404 and looks like a pass: check the route table |
| 4 | a CLI call with a fixture input, output diffed against a known-good copy | tools, transforms, importers | keep the fixture small and committed only if it becomes the regression test |
| 5 | a headless browser script asserting on DOM, console or network | rendering, interaction, client state | background tabs throttle timers and animation frames |
| 6 | replay of a captured request, payload or event log through the code path | "only with real data" bugs | redact secrets and personal data before saving the capture |
| 7 | a throwaway harness: one function, real inputs, stubbed neighbours | deep logic far from any entry point | delete it or move it into a test when done |
| 8 | a property or fuzz loop over many random inputs | "sometimes wrong output" | seed the generator so a failure can be replayed |
| 9 | a bisection harness between two known states (commit, data set, version) | "worked last week" | see the bisection caveats in `tracing.md` |
| 10 | a differential run: the same input through old and new, or two configurations, outputs diffed | migrations, refactors, upgrades | normalise timestamps and ordering before diffing |
| 11 | a human-in-the-loop checklist (numbered steps the person runs and reports back) | steps only a person can do (hardware, a sign-in, a device) | last resort; the person runs it, the agent reads the captured lines |

## Tighten it

- **Faster:** skip unrelated setup, narrow to one file or one case, reuse a built fixture.
- **Sharper:** assert the specific symptom (the wrong value, the exact message), never "it ran".
- **Deterministic:** pin the clock and time zone, seed randomness, isolate the file system, stub the network, fix the ordering of results.

A 30-second flaky loop is barely better than none. A 2-second deterministic one is the goal.

## Intermittent bugs

The goal is a higher reproduction rate, not a clean reproduction. Repeat the trigger many times, run in parallel, add load, widen the timing window (an injected delay at the suspected point). A bug that fails half the time can be debugged; one that fails once in a hundred cannot yet, so keep raising the rate. Record the rate as "failed N of M runs".

## When no loop can be built

Stop and say so. List what you tried. Ask for one of: access to the environment that reproduces it; a redacted captured artifact (request log, trace, recording with timestamps); permission to add temporary, tagged instrumentation where it happens. Do not move on to hypotheses without a loop.

## Completion check

You can name one command that you have already run, that drives the real path and asserts the reported symptom, gives the same verdict each run (or a stated rate), runs in seconds, and runs without a person unless through the human-in-the-loop script.
