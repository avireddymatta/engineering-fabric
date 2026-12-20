# Question playbook

Read when the question type is clear but the first tool gave a thin or doubtful answer. Each recipe ends with what to report.

## Where is X defined

1. Index lookup or language-server definition on X.
2. Without either: search for the declaration form, not the name alone. Examples: `function X\b|const X\s*=|class X\b|def X\b|func X\b|X\s*:\s*\(` (adjust to the language). The name alone also matches every call and import.
3. Several definitions (overloads, platform variants, a re-export barrel): follow the import at the call site you care about to the one that is actually used.

Report: the definition `path:line`, and which of several candidates is live for the caller in question.

## Who calls or uses X

1. Static references (index callers or language-server references).
2. Then the uses static tools miss, searched as text:
   - the name as a string: routes, event names, message types, job names, feature flags, permission keys
   - reflection and dependency injection: registration by name or type token
   - templates, markup, configuration, SQL, scripts, scheduled jobs
   - tests and fixtures (they show intended usage)
   - other packages in the repository; other repositories only if the card names them
3. Group the callers by kind (production path, test, tooling) and give the count per group with its tool.

Report: callers grouped, "N of M (tool)" counts, and what was searched as text.

## What does this module do

1. The public surface first: exports, route table, command handlers, entry points, and the module's tests (they state intended behaviour more reliably than its comments).
2. One or two main paths read end to end, from entry to the side effect (write, response, message).
3. Comments and docs are claims; where one decides your answer, check it against the code.

Report: purpose in two sentences, the main path as `a -> b -> c` with `path:line` per hop, the side effects, what you did not read.

## What changes if I edit X (impact)

1. Static impact two levels deep: direct callers, then their callers. Deeper levels only when a level-two caller is itself a shared entry point.
2. Contract consumers that no static tool links: serialised field names (JSON, events, exports), stored names (columns, keys, file formats), configuration keys, public API and its clients, docs and examples, generated clients in other packages.
3. Tests that exercise X: the index's "affected tests" view if it has one, else search tests for X and for its callers.

Report: the affected set by kind, the tests that should be run, and the consumers outside static reach (searched or not).

## How does A reach B

Prefer the index's flow query. Without one, trace backwards from B: find B's callers, pick the one on A's side, repeat. Backwards is narrower than forwards because B has fewer callers than A has callees. Read each hop you will rely on.

## Architecture overview

1. An existing architecture doc or graph, read as a set of claims.
2. Directory layout two levels deep, package manifests, the build and run configuration, the entry points.
3. One request or job traced through each layer to confirm the doc's picture.

Report: one page at most - layers, the main flow, where state lives, where the boundaries are, and every point where the doc and the code disagree.

## Is X dead

A deletion is costly to undo once released, so the bar is high.

1. All static rungs present report no references.
2. Text search for the name and its likely string forms finds no use.
3. Entry points static tools cannot see were checked: public API of a published package, framework conventions (file-based routes, decorators, lifecycle hooks), reflection, scripts, scheduled jobs, infrastructure configuration, other repositories the card names.

Report: "No reference found by <tools> in <scope>; entry points checked: <list>; not checked: <list>". The decision to delete belongs to the change, not to the exploration.

## Budget signals

- More than about ten reads without nearing the stop condition: re-state the question; it is probably too broad, or a higher rung exists that you have not used.
- The same file opened twice without a change in between: use your notes instead.
- A result set too large to read: narrow by path, kind or language before reading any of it.
