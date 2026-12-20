# Compact commit messages

The project's own commit convention wins: read the last 20 subjects (`git log --oneline -20`) and match their format, length, ticket or id references and trailers. Use the rules below where the project has none.

## Subject

- `<type>(<scope>): <what changes, imperative>`; scope optional.
- Types: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `build`, `ci`, `chore`, `revert`. A trailing `!` after the type or scope marks a breaking change.
- Imperative mood: "add", "fix", "remove".
- Aim for 50 characters or fewer; never over 72 unless the project's history clearly does so.
- No trailing full stop. Capitalisation after the colon follows the project.

## Body

- Leave it out when the subject says everything.
- When present: why the change was made, what it deliberately does not do, and anything a future reader debugging it must know. The diff already shows what changed.
- **Always** write a body for: breaking changes (with `BREAKING CHANGE:` and what callers must do), security fixes, data migrations, and reverts (which commit and why).
- Wrap at 72 characters. Bullets with `-`.
- References at the end: `Closes #42`, `Refs #17`.

## Leave out

- "This commit", "I", "we", "now", "currently".
- Restating file names the scope already gives.
- Emoji, unless the project uses them.

## Trailers

Add exactly the trailers the user's or the host's instructions require (for example a co-author or AI-assistance line). Add none of your own beyond those.

## This file writes text only

Writing the message is not permission to commit. Stage, commit, amend or push only when the user has asked for it.

## Example

```
fix(auth): accept tokens up to their exact expiry second

The expiry check used `<`, rejecting tokens one second early and
logging users out during long form entry.

Closes #128
```
