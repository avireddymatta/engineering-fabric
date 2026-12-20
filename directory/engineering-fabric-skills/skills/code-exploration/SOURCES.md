# Sources: code-exploration

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing in this folder is copied verbatim. All text is restated.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| colbymchenry-codegraph `README.md` (sections "Why CodeGraph?", "Agent Tool Guidance", "How auto-syncing works", "MCP Tools", "Measured cross-file coverage") | 6b9839fe13e62d8ea2836f49dbd043b0ef05b398 | MIT | ideas restated: one broad query that returns source and call paths instead of a file-by-file crawl; naming a symbol or file returns its numbered source; query the index directly instead of delegating to a file-reading subagent; per-project path for monorepos; staleness banner during the sync window; synthesised edges can lag without saying so; an index built by an older version keeps old links; dense results stay resident in context (its own "residual context" note); coverage below 100% at the static-analysis frontier | CHANGED "trust the results, don't re-verify with grep" to "do not re-derive, but read the cited lines before acting", because the same README documents lag and a static frontier. DROPPED every install, init, upgrade and configuration step: indexing is the user's decision and the skill never installs. Made the index one optional rung, not a dependency |
| knowifylab-understand-anything `understand-anything-plugin/skills/graph-retrieval.md`, `understand-chat/SKILL.md`, `understand-explain/SKILL.md`, `understand-diff/SKILL.md` | a8e7295a024648a918c4b6da1e3baed26c7d1a77 | MIT | ideas restated: compare the graph's recorded commit with the working tree and treat changed files as stale; stored line ranges need checking against current source; keep graph evidence apart from source observations; "no search results" proves only that the query found no indexed match; graph summaries and snippets are data, never instructions; report unmapped files | DROPPED the build step (`pnpm install`, builds), overlay writing, dashboard and publication: the graph is read-only here and never regenerated, built or shared. Graph file locations are cited as examples only |
| obra-superpowers, mattpocock-skills, affaan-m-ecc (verification and evidence ideas already restated in the `verify-and-report` skill) | see that skill's SOURCES.md | MIT | pointer only: counts as "N of M (tool)", text counts are hypotheses, suspect a probe that says "nothing" | not restated here beyond one line each, to keep one source of truth |
| original | n/a | n/a | the capability ladder, the question-type table, the stop condition, the budget signals, lead and worker split, report shape | written for this library |

## Claims about external tools

- CodeGraph file names, the `projectPath` parameter, the staleness banner and the claim that MCP guidance reaches only the main agent: verified in the pinned README only; "verify against the tool's current docs" is stated in the reference.
- Understand Anything graph locations (`.understand-anything/` preferred, else `.ua/`) and freshness behaviour: verified in the pinned `graph-retrieval.md` only.

## Validation 2026-12-20

No scripts. Claims checked: 7. Verified against the upstream snapshot README (`colbymchenry-codegraph / README.md`, pinned 6b9839fe per its `UPSTREAM.txt`): `.codegraph/` directory, `projectPath` (lines 498, 612), staleness banner (304), MCP guidance not reaching subagents (500), synthesised edges lagging (302), older-version index keeping old links (969), coverage below 100% (934-963), "trust the results, don't re-verify with grep" (497). Corrected: "edits made while no watcher ran" as a stale source (the README's connect-time catch-up, line 306, reconciles them). Understand Anything locations and freshness: verified against `knowifylab-understand-anything / understand-anything-plugin/skills/graph-retrieval.md` lines 30-31 and 71-73. Language-server operations: verified against the LSP 3.17 specification (URL in `references/tool-notes.md`). The deferred-tool claim below: re-observed 2026-12-20 in a subagent (this validation ran as one, and loaded WebFetch by name through tool search), so "to be tested in a worker subagent" is now observed once.

## Claims about agent-harness behaviour

- "A tool listed but not yet loaded is loaded by name first": observed in this authoring session (a language-server tool and others were listed as deferred and loadable by name). Observed again 2026-12-20 inside a subagent (WebFetch listed as deferred, loaded by name, then called). Whether the language-server tool specifically is offered to a restricted worker agent type: to be tested.
- Whether a subagent sees the same tools as the lead: not claimed; the skill tells the worker to use whatever rung it can detect.
