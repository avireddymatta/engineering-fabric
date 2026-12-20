# Writing each document type at the right level

Read when writing or substantially revising a README, runbook, comment, API doc or changelog entry.

## README

For a newcomer in their first hour. It answers: what is this, how do I run it, how do I know it works, where do I find the rest. It does not hold decisions, status or long architecture prose; it links to their homes. Every command in it is run before it is committed. Template: `../templates/readme.md`.

## Runbook

For someone on call, possibly tired, possibly new to the service. Ordered by what they see (the alert text), then checks in the order that rules causes out fastest, then actions as copy-pasteable commands, then rollback and escalation. Each step that changes data or production says so first and names who may run it. A runbook that nobody has exercised is a draft; record the date it was last walked. Template: `../templates/runbook.md`.

## Code comments

For the next maintainer. A comment earns its place when the code alone would mislead: a constraint from outside the code (a vendor limit, a regulation, a race), a deliberate trade-off, a known gap, or a trap a reader would "fix". Examples of the shape:

- "Fixed window, not sliding: a client can spend the full limit just before and just after a reset. Accepted for now; see decision 0012."
- "Must run before first render: after hydration it causes a flash of unstyled content."

Not comments: what the next line does, the history of the change (that is the commit message), commented-out code (version control keeps it), a to-do for work you can do now (open work goes to the open-items home with an owner).

## API documentation

For a caller who will not read the implementation. Keep it beside the types so it changes with them: purpose, each input with its constraints, the output, every error the caller must handle with its condition, limits (size, rate, pagination), and one realistic example. For HTTP APIs, a machine-readable description (for example an OpenAPI document) generated from or checked against the code beats hand-written prose. Status codes in docs match what the handler returns; check them against the handler.

## Changelog

For users and operators of a release. Each entry says what changed for them, not how it was built: added, changed, fixed, deprecated, removed, security. Breaking changes come first, with what the reader must do. Entries are appended under a dated version heading and never rewritten. Link the issue or decision record for detail.

## Prose that stays true

- Keep names, numbers, units, commands, paths, conditions and caveats exactly when editing for clarity; check them against the code.
- Do not replace an unsupported claim with an invented example or a stronger guarantee; mark it as unverified or remove it.
- Short declarative sentences; the fact first, then the number. A short id in prose is followed by a few words saying what it is.
