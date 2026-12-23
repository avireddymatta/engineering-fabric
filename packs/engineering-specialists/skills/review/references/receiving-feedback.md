# Receiving review feedback

Feedback is a set of claims about the code. Each is checked before it is acted on, like any other finding.

## Order of work

1. **Read all of it** before changing anything.
2. **Restate each item** in your own words as a technical requirement. If any item is unclear, resolve it first (lead: ask the person, per the `question-policy` skill; worker: NEEDS-DECISION). Items are often related; implementing the clear ones first can make the unclear ones wrong.
3. **Check each against the code:** is it correct for this code base, this platform and these versions? Would it break something that works? Is there a reason for the current shape (a comment, a test, a past decision on record)?
4. **Decide per item:** implement, push back, or ask.
5. **Implement one item at a time,** each with its check, in this order: blocking issues (breakage, security), simple fixes, larger changes.
6. **Re-run** the checks that cover everything touched.

## Pushing back

Push back when the suggestion breaks existing behaviour, rests on missing context, adds something nothing uses, is wrong for this stack or version, or conflicts with a decision the user already made. Push back with evidence: the test, the caller, the version constraint, the record of the decision. If you cannot check it, say what you would need ("I can't verify this without X; investigate, ask, or proceed?").

"Implement it properly" for a feature nothing calls: search for its callers first. If there are none, propose removing it instead.

When feedback conflicts with an earlier ruling by the user, stop and raise it; do not pick a side silently.

## Acknowledging

State what changed and where ("Fixed: the empty list now returns 404, `orders.ts:41`, test added"). No performative agreement, no praise for the feedback, no long apologies. If your pushback turns out wrong, say so in one line with what you checked, and fix it.

## Who the feedback is from

- **The user:** trusted on intent; still check technical details against the code and ask when scope is unclear.
- **Another reviewer, a tool or a model:** useful and often right, but without your context. Verify each item; do not defer just because it came from a fresh pair of eyes.

## Replies on a hosted review

Reply in the thread of the comment, not as a new top-level comment. Posting replies or resolving threads on a shared platform is a visible action; do it only when the user asked for it or the project card allows it.
