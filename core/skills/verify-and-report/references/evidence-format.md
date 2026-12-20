# Evidence format

Use the one-line form at assurance 0, the short form at assurance 1, and the full form at assurance 2 or whenever the user will read the result as "ready". A worker's final message uses the shape in the `worker-contract` skill and puts these lines under its "Ran", "Not run" and "Counts" headings.

## Status words (one per check)

| status | meaning |
|---|---|
| PASS | executed after the last relevant edit; exit code and counts read; meets the claim |
| FAIL | executed; does not meet the claim |
| BLOCKED | could not be executed (missing tool, no access, target is shared or production, environment down). Say what is needed |
| NOT RUN | deliberately not executed (out of scope, long gate reserved for the lead, not granted). Say why |
| N/A | does not apply to this change. Say why in three words |

A required check that is FAIL, BLOCKED or NOT RUN makes the overall result **NOT READY**. Never write PASS for a check that did not execute in this session after the last edit.

## One-line form

`Ran <command>: exit <code>, <N of M> passed. Not run: <check> (<why>).`

## Short form

```
Ran:      <command> -> exit <code>, <result with counts>
          <command> -> exit <code>, <result with counts>
Not run:  <check> - <why>
Counts:   <claim>: N of M (<tool>)
Inferred: <what was read but not executed>
Risk:     <what could still be wrong> - check with <command or step>
```

## Full form

```
VERIFICATION
Scope:     <what change, which ref or working-tree state>
Assurance: <0/1/2> (from the coordinator's sizing, or re-assessed: why)

Check            Status    Evidence
<build>          PASS      <command>, exit 0
<types>          PASS      <command>, exit 0, 0 errors
<focused tests>  PASS      <command>, exit 0, 14 of 14
<targeted gate>  NOT RUN   long gate, the lead runs it
<negative probe> PASS      <request> -> 404; same body as the unknown-id refusal
<regression>     PASS      red with fix removed (exit 1, 1 failed), green with fix (exit 0)

Counts:    <claim>: N of M (<tool>)
Verified:  <claims on rungs 1-3>
Inferred:  <claims on rungs 4-5, each with how to verify it>
Overall:   READY | NOT READY (<which check>)
Target:    VERIFIED | FAILED | NOT PERFORMED (<why>) | N/A
Next:      <the next permitted check, or the access it needs; "none">
Risks:     <what could still be wrong, and the check that would show it>
```

"Target" is acceptance where the change will actually run (a staging or production environment, a device, a client's data). Local checks, review, merge or release do not establish it. Never touch a production target to obtain it without the user's explicit permission.
