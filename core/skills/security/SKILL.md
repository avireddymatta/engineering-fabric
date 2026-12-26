---
name: security
description: Use when a change decides who may see or do something, looks up a record that belongs to a user, team or tenant, adds a route, role, login, session or password link, takes files, links or other outside input, or stores personal data or secrets. Not for the look of a login screen.
---

# Security: refuse the foreign record exactly like the missing one

Before coding, ask at each point where data or a person comes in: how would I misuse this? Make the worst answer a test.

1. Scope the lookup by the caller's tenant or owner in the query itself. Take the caller from the verified session, never from the request body.
2. If you reuse a lookup, read what it does for a missing id and for somebody else's id. Type, message and status must be the same for both, or the refusal reveals which ids exist. If the old lookup differs, your new code must not pass that on: do the scoped lookup in the new code. Then fix the old path or report it.
3. Every other way to the same data follows the same rule: lists, exports, history, audit trail, files, notifications, background jobs.
4. Check the right again on the server at the moment of the action; hiding a button is not a check. People can hold unusual combinations of roles.
5. Return a copy, not the live stored record.
6. Outside input never becomes part of a query, command, path or page by joining strings. Resolve a path and confirm it stays inside its folder.
7. Secrets and personal data stay out of code, logs, errors and test data. A log is everything the program and its web server print. Secrets get in by the address and the `Referer`, headers, a body that could not be read (parsers hang the raw text on the error), whole error objects, stand-ins that "send" to the log, and libraries that print by themselves. Close it where lines leave the program, not one line; then send a marker in by each way and search all output. If the log was the only place somebody got the secret, build the safe way in the same change.
8. Collect personal data only for a stated purpose, say how long it is kept, and let deletion reach exports, copies and logs.
9. Logins: use the framework's proven one. Passwords hashed with argon2, scrypt or bcrypt; session cookies httpOnly, secure and sameSite; attempts limited in a store all instances share.

Test: somebody else's real id and a missing id give the same refusal and nothing changed; the rightful user succeeds. After a change to a right, list every existing role before and after: a role that changed and was not asked for is a defect.

Uploads, fetched URLs, tokens, dependencies or CI and agent settings in the change: open `references/full-guide.md` with the file-reading tool.
