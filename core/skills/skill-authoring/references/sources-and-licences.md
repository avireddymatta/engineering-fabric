# Sources, licences and harvesting well

Read when a skill takes anything from an upstream source, or when writing its SOURCES.md.

## Improve, do not concatenate

Harvesting is editing, not pasting:

1. Read every source on the topic, including the ones you expect to discard.
2. For each rule, keep the best statement and drop the rest. Two sources that disagree are resolved, not both included; record the resolution.
3. Check facts. Upstream skills contain version errors, outdated standards and examples that contradict their own rules. Correct them against a primary source, or drop them.
4. Drop what the model already does without being told, and generic filler (motivational lines, repeated checklists).
5. Remove every tie to one product, stack or project unless the skill is explicitly about that technology, and then add a version line.
6. Challenge the shape: merge, split or demote to a reference where that is simpler, and say so in SOURCES.md.

## SOURCES.md format

```
# Sources: <skill>

<Either "Nothing in this folder is copied verbatim. All text is restated." or a "Copied verbatim" table first.>

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| <source> `<path>` | <pinned commit from the library manifest> | <licence read from the file> | <ideas restated> | <CORRECTED / DROPPED / CHANGED / ADDED, each with its reason> |
| original | n/a | n/a | <what is new> | <why> |

## External facts, verified <date>   (primary source per fact)
## Stated with "verify against current docs"
## Claims about agent-harness behaviour   (observed, or "to be tested", or "none")
```

## Licence rules

- Licences are read from the source's licence file at the pinned commit, never assumed from a README badge.
- **Restate ideas in new words** by default. Ideas are not copyrighted; expression is.
- **Copy verbatim** only scripts and templates, only from a source whose licence permits it, with the licence text beside the copy (for example `scripts/LICENSE-<source>`) and a header naming source, commit and licence. List each copied file in SOURCES.md and record whether it was changed.
- **No licence file means no copying**, even when a README says "MIT". Such sources may be cited and their ideas restated.
- Apache-2.0 sources: keep their NOTICE content with any copy, and state changes.
- Third-party parts inside a source (fonts, bundled libraries) carry their own licences; read the source's NOTICE before reusing them.
- The library's own `THIRD_PARTY_NOTICES.md` lists each source's licence and any source that must never be copied.

## Facts and claims

| claim type | acceptable forms |
|---|---|
| external technology (versions, standards, APIs) | "verified: <primary source>, checked <date>", or "verify against current docs" beside the fact |
| the agent host's behaviour (hooks, tools, loading, compaction) | "observed: <what, where, when>", or "to be tested" |
| a number from this library's own probes | "<N of M>, <date>, observations not rates" |
| an upstream author's measurement | attributed to them, never restated as ours |
