---
name: code-exploration
description: Use when you must find or understand code before acting on it - where something is defined, who calls it, what a module does, what an edit would affect, how the system fits together, whether code is dead. Uses the strongest tool already present (code index, language server, existing graph, then search and read) and reads the narrowest slice. Not for making the change itself (the implement-change skill).
---

# Code exploration: the best tool present, the narrowest slice, checked against source

Axis gate: if the answer is already in context (the card, this conversation, a file read since its last change), use it and stop. If the question names one known symbol or path, do one lookup and one read, answer, and stop. Skip the ladder, the question table and the references.
Mode: worker if this arrived as a brief. Your starting map is the brief's file set plus the read-only dependencies it declares. You may read anything else you need to understand the code; you change only what the brief authorises (the `worker-contract` skill, W1). Never ask the user.

## 1. Start from what is already known

- Write the question in one line and pick its type from section 3. A vague question ("understand the auth module") gets a sharper one first ("which function decides whether a session may read another account's data").
- Reuse what the card, the conversation or the brief already established. Re-read a file only if it changed since you read it: your edits, a git operation, a generator, another agent.
- Write the stop condition before searching: "done when I can name the function that writes field F and every caller that reaches it, with path:line."

## 2. The capability ladder

Use the highest rung that is present. Detecting a rung is one cheap check, never a battery of probes. Every rung is optional; the last always works.

| rung | present when | best for | blind to |
|---|---|---|---|
| A. known | the card, conversation or brief already holds the fact | anything already answered | changes since it was established |
| B. code index | an index directory exists at the repository root **and** its tool or command-line interface is available (for example a code-graph index such as `.codegraph/`) | flows ("how does A reach B"), callers, impact, an area's source in one call | edits not yet synced; anything outside static analysis |
| C. language server | a language-server tool or editor diagnostics are available for this language | definition, references, implementations, types, compile errors | dynamic dispatch, reflection, string-keyed lookups, other repositories |
| D. existing knowledge graph | a graph file a previous analysis already produced is in the project | orientation: layers, summaries, domain flows | everything committed after the graph's recorded commit |
| E. search and read | always | literal text, config, templates, string keys, non-code files | meaning; it counts text, not references |

Hard limits on rungs B and D: **never create, initialise, rebuild, sync or upgrade an index or graph, never install or configure a tool, and never publish, upload, share or write overlays from a graph.** Indexing and publication are the user's decisions. If no index exists, use C or E and say so once; do not suggest building one unless asked. A tool listed but not yet loaded is loaded by name first. Detection and use per rung: `references/tool-notes.md`.

## 3. Choose by question

| question | first | then confirm with |
|---|---|---|
| where is X defined | index lookup or language-server definition; else search for the declaration pattern | read the definition lines |
| who calls or uses X | index callers or language-server references | a text search for the uses static tools miss: string keys, routes, event names, reflection, config, templates, tests, other packages |
| what does this module do | index explore or graph summary; else its public surface (exports, routes, entry points) and its tests | read the entry points, then follow one or two main paths |
| what changes if I edit X | index impact or references, two levels deep | the non-code consumers: wire formats, stored names and columns, config keys, docs, other repositories |
| how does A reach B | index flow; else trace backwards from B | read every hop you will rely on |
| architecture overview | an existing graph or architecture doc, the directory layout, manifests, entry points | spot-read one path per layer; a doc's claim stays a claim until the code agrees |
| is X dead | every available rung finds no reference | the entry points static tools cannot see (public API, framework conventions, reflection, scripts, scheduled jobs, other repositories); report "no reference found by T in S", never "dead" |

Recipes and search patterns per question: `references/question-playbook.md`.

## 4. Read the narrowest slice

- Search before reading. Read a line range, not a whole file, once you know where to look in a large file.
- Run independent searches in parallel. Stop at the stop condition; more reading after it is cost without answer.
- Ask an index focused questions and do not repeat one. Its answers are dense and stay in context for the rest of the session.
- When an index or language server answers, query it yourself. A file-reading helper agent bypasses it and pays the full discovery cost again.
- Skip generated files, vendored and dependency folders, lock files, minified bundles and build output unless the question is about them.
- Record each finding as `path:line - what`, so nobody has to find it again.

A lead whose question needs many files but only the conclusion may delegate a read-only search (the `delegate-and-gate` skill); the brief states the question, the stop condition and the evidence format above.

## 5. Check the answer against the source

Every tool can be wrong. An index can lag an edit or have been built by an older version; a graph describes the commit it was made from; a language server may still be loading the project.

- **Before acting on a fact** (an edit, a claim to the user, a count), open the cited lines in the current file. A one-line read is enough; a whole-file re-read is not required.
- **Source wins.** When a tool and the file disagree, use the file and note the stale tool in your report. Do not repair the index.
- **Static reach.** Say what the tools cannot see for this question (dynamic dispatch, reflection, dependency injection, string keys, generated code, other repositories) and whether you searched for it.
- **Empty results.** "No match" means "this tool found none in this scope". Prove the probe can see one known positive before trusting a negative.
- **Counts** come from a parser or an index and are written "N of M (tool)". A count from a text search is a hypothesis (the `verify-and-report` skill).

## Lead vs worker

| lead | worker |
|---|---|
| Builds the card once; decides whether to explore or delegate exploration | Starts from the brief's file set and declared dependencies |
| May delegate a wide read-only sweep with a stop condition | Reads beyond the set when needed to understand; never edits beyond it |
| Records durable findings where the card says decisions and notes live | Puts findings in the report; a fact the brief got wrong goes first (W2) |

## Report

```
Question: <one line>
Answer:   <one to five lines>
Evidence: <path:line - what> (tool: index | language server | graph | search; read in source: yes | no)
Outside static reach: <what could still call or depend on it, and whether it was searched>
Not searched: <scope left out, and why>
```

## Done means

- [ ] The question and its stop condition were written before searching.
- [ ] The answer cites `path:line` for every fact it rests on.
- [ ] Every fact that drove an edit or a claim was read in the current source.
- [ ] Every negative names its tool and scope; every count is "N of M (tool)".
- [ ] No index or graph was created, rebuilt, synced, published or written to, and no tool was installed.
- [ ] Nothing was read twice without a change in between.
