# Detecting documentation drift

Read when a doc may be stale, when you are about to rely on a doc for a decision, or when asked which docs are still accurate.

## 1. Commit order (cheap, per doc and code pair)

For each pair, compare the committer date of the last commit that touched the code path with the last that touched the doc path (`git log -1 --format=%cI -- <path>`; the full GitHub edition automates this):

| answer | meaning |
|---|---|
| `stale: code changed after the doc` | the doc predates the last code change; check its claims |
| `current: doc changed after the code` | the doc was touched later; likely current, still check claims that matter |
| `current: changed together` | one commit touched both |
| `can't tell: ...` | no commit touches a path (renamed, untracked, typo), a shallow clone cut the history, or the history is not ordered (divergent branches, a rebase) |

"Can't tell" is never reported as current. A shallow clone treats its oldest commit as a root, so paths last changed below the cut look as if they changed together; continuous-integration checkouts are usually shallow. Fetching full history is a repository change: ask before doing it, or answer "can't tell".

Commit order is a signal, not proof: a doc touched later for a typo fix can still describe old behaviour, and code touched later for a rename may leave the doc true.

## 2. Claim check (for docs that drive decisions)

List the doc's checkable claims and check each one:

| claim type | check |
|---|---|
| a command | run it where it is safe, or confirm the script or target exists with the same name and flags |
| a path or file name | it exists |
| a number (count, limit, timeout, version) | recount or read it from the code or config with a parser, and give the tool |
| described behaviour | read the code path that produces it; better, run it |
| a reason ("X cannot happen because Y") | find where Y is enforced; if nothing enforces it, it is a hypothesis |
| a link | it resolves to what the doc says it is |

Report: claims checked N of M, each false one with the true value and its source.

## 3. Finding the doc set for a code area

- Docs that name the code area's files, symbols, routes, commands or configuration keys (search for those names in documentation folders, READMEs and comments).
- The decision records that govern the area.
- Generated docs (API references from types) are current by construction if the generator ran; check when it last ran.

## 4. Preventing the next drift

- Change the doc in the same commit as the code it describes.
- Point to commands and config instead of copying their values.
- Turn a rule the doc states into a check (a test, a lint rule, a type) when it can be one; then the doc can link to the check.
- A doc with a change log gets a dated entry saying why it changed; earlier entries are never rewritten, because the log is the only record of the reasons.
