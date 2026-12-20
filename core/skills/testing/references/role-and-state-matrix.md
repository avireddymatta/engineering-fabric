# Role-by-state test matrix

Use for a workflow where what a person may see and do depends on their role and on the record's state (draft, submitted, approved, closed). It applies two standard test-design techniques: **state transition testing** and **decision tables** (both described in the ISTQB Foundation syllabus), plus the authorisation checks in the OWASP Web Security Testing Guide.

1. **List the states and legal transitions from the code**, not from memory: read the status enum and every place it is assigned. A transition with no code path is not legal.
2. **List the roles** the system actually distinguishes, plus "not signed in" and "signed in as someone from another tenant or account".
3. **Build the table**: one row per (role, state). For each cell write the expected result for four questions: can they see it, can they change it, which transitions can they trigger, who is told.
4. **Turn every negative cell into a test.** A refused action must be refused by the server, not only hidden in the interface. Assert the refusal and that nothing changed.
5. **Compare refusals.** A missing record and a record the caller may not see should look the same (CWE-204, observable response discrepancy).
6. **Cover the transitions in both directions**: every legal transition once, every illegal one refused (try each state against each action).
7. **Run it against the running service** where you can. Reading the code finds fewer of these than calling it.

Keep the table in the test file's header or the spec so the next change can extend it.
