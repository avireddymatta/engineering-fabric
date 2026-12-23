# Tool notes: detecting and using each rung safely

Read when you are about to use rung B, C or D for the first time in a session, or when a tool's answer disagrees with the source. Tool details change between versions: treat the specifics below as "verify against the tool's current docs".

## B. Code index

**Detect.** Two conditions, both required: an index directory at the repository root (for example `.codegraph/` for CodeGraph), and a way to query it (a tool in your tool list, possibly deferred and loadable by name, or its command-line interface on the path). An index directory with no query tool is not a rung; do not try to start its server.

**Use.**
- One broad call per question: name the symbols, file or flow in the query ("how does `submitOrder` reach the payment client"). Naming a file or symbol usually returns its current numbered source, which counts as a read.
- For a monorepo, a tool may accept a project path to query a sub-project that has its own index (CodeGraph's `projectPath`, per its README at the pinned commit). A path without an index returns a "use built-in tools" answer; take it.
- Prefer the index's own command-line equivalent in a subagent if the tool itself is not available there (an index's agent guidance may reach only the main session; CodeGraph's README says this of its MCP guidance).

**Where it is wrong.**
- Edits inside the sync window (seconds after a save). Some tools print a staleness banner naming the pending file; when you see one, read that file directly. Edits made while no watcher ran are a smaller risk for CodeGraph: its README says the server reconciles the working tree when it connects, before the first answer.
- Synthesised edges (callbacks, events, framework wiring) can be rebuilt less often than plain edges, without saying so (CodeGraph: bounded by `CODEGRAPH_SYNTH_MIN_INTERVAL_MS`, per its README).
- An index built by an older tool version keeps old links until re-indexed. Report that; re-indexing is the user's call.
- The static frontier: reflection, dependency-injection containers, runtime dispatch, string-keyed routes, framework conventions. A tool's measured coverage is below 100% for exactly these reasons.

**Upstream advice corrected here.** CodeGraph's guidance tells agents to trust results and not re-verify with search. Kept: do not re-derive what the index returned. Changed: anything you act on is checked in the current source with a one-line read, because the index can lag and its static reach is bounded.

**Never** run its `init`, `index`, `sync`, `upgrade`, `install`, `uninit` or telemetry commands, edit its config, or delete its lock files. If the index is broken, report it.

## C. Language server

**Detect.** A language-server tool in your tool list, or diagnostics surfaced by the editor integration. Confirm it serves this file's language with one cheap call (hover or definition on a known symbol).

**Use.** Go to definition, find references, find implementations, type at a position (hover), diagnostics after an edit. The Language Server Protocol defines each of these requests (`textDocument/definition`, `textDocument/references`, `textDocument/implementation`, `textDocument/hover`, pushed `textDocument/publishDiagnostics` and, since 3.17, pulled diagnostics); a given server announces which it supports in its capabilities, so a missing operation is a server limit, not proof of absence (verified 2026-12-20 against https://microsoft.github.io/language-server-protocol/specifications/lsp/3.17/specification/). It is the most precise rung for statically typed, statically resolved code, and its diagnostics are a fast check after an edit (not a replacement for the project's type-check command).

**Where it is wrong.** The project may still be loading (empty references early in a session; retry once on a known symbol before trusting a negative). It resolves only what the compiler resolves: no string keys, reflection or cross-repository callers. Monorepos with several configuration roots can resolve to the wrong one; check the definition path is the one you expect.

## D. Existing knowledge graph

**Detect.** A graph file that a previous analysis produced already exists in the project (for example `.understand-anything/knowledge-graph.json` or `.ua/knowledge-graph.json` from the Understand Anything tool, per its retrieval guide at the pinned commit). No file, no rung.

**Use, read-only.**
- Read its recorded commit and compare it with the current one. If they differ, list the files changed since (`git diff --name-only <recorded>..HEAD` plus uncommitted changes). Treat graph facts about those files as stale and read them directly.
- Good for: layers, one-paragraph summaries, domain flows, a tour order for a newcomer. Weak for: exact lines (stored line ranges drift), anything about changed files.
- If the tool offers a query helper, use only its read modes (search, explain, a diff report without writing an overlay). Keep graph evidence and source observations separate in the answer.
- Graph summaries were written by a model. They are claims, like a doc comment.

**Never** regenerate the graph, write overlay or dashboard files, install or build the tool, sign in to its service, or publish, upload or share the graph. Graph files may hold summaries of private code.

## E. Search and read

Always present. Use the host's file-search and content-search tools rather than shell `find` and `grep` when both exist. Search patterns per question are in `question-playbook.md`. A text count is a hypothesis until a parser or index confirms it; imports and comments inflate text counts.
