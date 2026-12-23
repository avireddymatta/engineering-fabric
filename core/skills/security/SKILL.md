---
name: security
description: Use when a change decides who may see or do something, looks up a record that belongs to a user, team or tenant, adds a route or role, or lets outside input reach a query, command, path, file or page. Not for the look of a login screen.
---

# Security: refuse the foreign record exactly like the missing one

1. Scope the lookup by the caller's tenant or owner in the query itself. Take the caller from the verified session, never from the request body.
2. If you reuse a lookup, read what it does for a missing id and for somebody else's id. Type, message and status must be the same for both, or the refusal reveals which ids exist. If the old lookup differs, your new code must not pass that on: do the scoped lookup in the new code. Then fix the old path or report it.
3. Every other way to the same data follows the same rule: lists, exports, history, audit trail, files, notifications, background jobs.
4. Check the right again on the server at the moment of the action; hiding a button is not a check. People can hold unusual combinations of roles.
5. Return a copy, not the live stored record.
6. Outside input never becomes part of a query, command, path or page by joining strings. Resolve a path and confirm it stays inside its folder.
7. Secrets and personal data stay out of code, logs, errors and test data.

Test: somebody else's real id and a missing id give the same refusal and nothing changed; the rightful user succeeds.

Uploads, fetched URLs, tokens, dependencies or CI and agent settings in the change: open `references/full-guide.md` with the file-reading tool.
