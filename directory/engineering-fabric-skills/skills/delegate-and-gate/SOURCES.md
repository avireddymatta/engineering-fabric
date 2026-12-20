# Sources: delegate-and-gate

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `obra-superpowers / skills/subagent-driven-development/scripts/review-package` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT, Copyright (c) 2025 Jesse Vincent | file copied verbatim to `scripts/review-package` (SHA-256 identical to upstream) | nothing changed. Used only with an explicit outfile and an existing brief file, so its workspace helper (`sdd-workspace`, not copied) is never called |
| `obra-superpowers / skills/subagent-driven-development/scripts/sdd-repo` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT, Copyright (c) 2025 Jesse Vincent | file copied verbatim to `scripts/sdd-repo` (SHA-256 identical); `review-package` requires it | nothing changed |
| `obra-superpowers / LICENSE` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | file copied verbatim to `scripts/LICENSE-superpowers` | the MIT notice must travel with the copied scripts |
| `obra-superpowers / skills/subagent-driven-development/SKILL.md`, `implementer-prompt.md`, `references/batching.md`, `references/fix-loop.md`, `references/handling-reports.md`, `references/final-review.md` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | ideas restated: name the model in every dispatch (an omitted one inherits the session's); hand artifacts over as files; a dispatch describes one task, not the session's history; batch small same-shape edits into one worker; never pre-judge a reviewer; BASE is recorded before dispatch, never `HEAD~1`; status handling (change something before retrying a blocked task); a bounded fix loop that resumes the same worker, then escalates one model tier, then the lead adjudicates; one fix worker for a list of findings | the upstream loop has five rounds and per-task commits by workers, and forbids parallel implementers; here the loop is shorter (two resumes, one escalation), workers do not commit unless granted, and parallel workers are allowed when file sets and shared resources are disjoint |
| `obra-superpowers / skills/executing-plans/scripts/task-start`, `task-done` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | read, not copied | both depend on the upstream plan format, its workspace helper and a per-task commit range; this library's workers do not commit by default, so the scripts would record nothing useful |
| `obra-superpowers / skills/dispatching-parallel-agents/SKILL.md` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | ideas restated: one worker per independent domain; independence test (no shared state); after return, check for conflicts and run the whole suite once | independence is stated as disjoint file sets plus disjoint shared resources, and the lead gates each report against the disk rather than reading summaries |
| `obra-superpowers / skills/using-git-worktrees/SKILL.md` | 522986dabe61efd8bee711a6ffe30df679cf6195 | MIT | ideas restated in `references/isolation.md`: detect existing isolation (git-dir against git-common-dir, submodule guard); prefer the host's native worktree tool; verify the base commit; an in-repository location must be ignored | added that worktrees do not isolate databases, servers or ports; consent follows the card's git policy; automatic installs and baseline test runs were not taken |
| `mattpocock-skills / skills/engineering/implement-spec/SKILL.md` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT, Copyright (c) 2026 Matt Pocock | ideas restated: communicate through context pointers (paths) rather than pasted text; treat work as a dependency graph and integrate in dependency order; one fresh worker fixes the whole review list | background implementers and per-worker merges were not taken: a background run inside a worker reports to nobody, and the lead owns integration |

## How this version was made

Earlier drafts of this skill were written by the maintainer from their own working practice, which included practice from a private project. For the first public release `SKILL.md` was **rewritten** against the public references below, and the checklist and brief-template wording in `references/` was reworded. The structure (does delegation pay, own files, model, brief, who runs what, check every report, statuses, integrate, review) was kept so the capability is the same. No private instructions, measurements, names or paths are carried over. Rewritten 2026-12-20. Earlier wording is not claimed to derive from the public sources.

The upstream rows above are unchanged: they record ideas restated from the named MIT projects and the verbatim copies (with their licence file) in `scripts/`.

## Public references

| idea | public reference |
|---|---|
| delegation costs coordination; use few workers | Brooks, "The Mythical Man-Month" (communication cost grows with team size); Anthropic, "How we built our multi-agent research system" (2025: scale effort to the task; give subagents an objective, an output format, tool guidance and clear boundaries) |
| each worker owns separate files and resources | code-ownership practice; shared mutable state and race conditions |
| the brief states intent and limits | US Army ADP 6-0, Mission Command (commander's intent); the Anthropic post above |
| name the model per worker | Claude Code documentation: a subagent definition can set its own model |
| check each report against the files; the lead runs long checks | "trust but verify"; independent verification and validation (IEEE 1012) |
| check scope, lines, a run, counts, leftovers, thresholds | change-review practice: a change matches its stated scope, leaves no stray artefacts and does not loosen quality limits |
| integrate in dependency order and check the whole once | integration testing: passing parts do not prove a passing whole |

## Claims about the host (Claude Code), checked against its documentation on 2026-12-20

- A subagent definition can limit tools and set a model. A subagent can start further subagents by default (depth limit 3). Hooks run for a subagent's tool calls.
- The documentation says a background subagent may leave a background command running after its turn and the host then notifies the subagent. It does not say the lead is notified. This skill therefore tells the lead not to rely on a background run started inside a worker, and makes no claim about whether notifications are delivered.

Running `scripts/review-package` in this repository: to be tested; its behaviour was read from the source.
