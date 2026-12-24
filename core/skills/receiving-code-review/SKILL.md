---
name: receiving-code-review
description: Use when review findings arrive, from a person, a tool or another agent, and are about to be acted on. Not for doing a review.
---

# Acting on review findings

A finding is a claim to check, not an order. Reviewers are often right and sometimes lack context.

1. **Read all findings first.** They may be related. If one is unclear and affects the others, settle it before changing anything.
2. **Check each against the code.** Can you show the problem? Is there a reason the code is as it is: a test, a comment, a project rule, an earlier decision by the owner? Would the change break something else?
3. **Sort them:** real and in scope; real but separate; not a defect, with the reason; cannot be verified here, with what would settle it.
4. **Do not build what nobody uses.** When a finding asks for a "proper" version of something, look for callers first. No callers: suggest removing it instead.
5. **Fix one at a time,** most serious first: access, data loss, wrong results, then the simple ones, then restructuring. Look for the same mistake elsewhere. Run the test for each fix, then the wider suite once.
6. **Disagree plainly** when a finding is wrong: the evidence, in a sentence or two. If you were wrong to disagree, say so and fix it.
7. **A conflict with something the owner decided** goes to the owner before you change it.

Report briefly what was fixed, what was not and why, and what is unverified. No praise and no apology.
