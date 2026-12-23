---
name: testing
description: Use when asked to test something, to judge whether it is ready, or to find what is wrong with it. Not for the ordinary tests of a change you are making, or for finding the cause of a known failure.
---

# Testing: try to prove it wrong, then report only what is true

**1. Know what right looks like before reading the new code.** Take it from the request, the project's rules, the data and the older features. Write the few things that must always hold, for example: a balance equals its movements, a total equals its lines, a cancelled item counts nowhere, what was approved is what was carried out, a right that is refused is refused by every route.

**2. Run it, most costly mistakes first.** Use the public functions, routes or screens, on local throwaway data only. A passing test suite tells you what its author thought of.

| path | try |
|---|---|
| good | each real kind of user finishes the job; the result is right everywhere it appears: detail, list, report, export, history |
| bad | missing, invalid, duplicate or contradicting input; steps out of order; an action in the wrong state; a deleted or foreign record. Nothing may change and no success may be shown |
| breaking | the same request twice; two at once, between the check and the write; a retry after an unknown outcome; a failure half way; something changed after approval; a right or a parent record withdrawn in the middle; an old page or proposal used later |
| limits | just below, at and just above each rule; zero, negative, none, one, many; rounding and remainders; month end, leap day, time zone; long and non-English text |
| people | unusual but allowed combinations of role, own or other's record, scope and state, on every way to the same data |
| neighbours | older features, reports and jobs that use the same code or records |

Skip rows that cannot apply. Go deeper where the first cracks show.

**3. Prove or drop each suspicion.** A defect has steps, the expected result with the rule it breaks, and the actual output you saw. First look for the sentence or test that makes it intended: a documented exception is not a defect. If the rules do not settle it, it is a question for the owner. No defects is a valid result.

**4. When you write tests.** Expected values come from the rule or a worked example, never from the code under test. See each new test fail for the right reason. Every defect that is fixed gets a test that failed before the fix.

**5. Stop** when every rule the change touches has survived one serious attempt to break it. Say what you did not test.

More, only when needed (open with the file-reading tool): races `references/patterns/concurrency-and-races.md`, screens `references/browser-verification.md`, the earlier full guide `references/full-guide.md`. Ready probes: `scripts/` (`--help` explains each).
