# Approval workflow transitions

Read when a change adds or alters a workflow state, an action that moves a record between states (submit, approve, reject, withdraw, reopen), or who may take it.

**Invariant.** A record moves only along the allowed edges of one transition table (from, to, who), each move happens at most once, the person who authored a record does not approve it unless the rules say so, terminal states stay terminal, and every accepted move leaves one history entry naming who, when, from and to.

## Scenarios

| input state | expected observable | wrong implementation it catches |
|---|---|---|
| every (from, to) pair, every role, including from = to | allowed edges succeed and change the state; every other cell refused and state unchanged | handler checks the target state only, not the current one |
| approved -> approved by the approver (sequential) | refused; one history entry | double approval appends a second entry, posts twice |
| two approvers approve the same submitted record at once | exactly one success; the other a conflict | read state, then write without `WHERE state = 'submitted'` |
| author with the approver right approves their own record | refused | role check without an identity check |
| rejected or withdrawn -> any state | refused (unless the table names a reopen edge) | "resubmit" reopening a terminal record |
| a refused attempt | state and history unchanged; no notification sent | side effect fired before the guard |
| a 2xx answer | state actually changed (read it back) | handler answers 200 and does nothing |
| another tenant's approver | refused like a missing record (`tenant-isolation-and-refusals.md`) | tenant check missing on workflow routes |
| permission revoked or record reassigned between load and act | refused cleanly at act time | permission cached at load |

## Check skeleton

```
for role in roles: for from in states: for to in states:
  id = fixture(state=from, author=owner_for(role))     # fresh record per cell
  r  = attempt(role, id, to)
  after = read_state(id)
  expect allowed(from,to,role) ? (2xx and after == to) : (refused and after == from)
concurrent: release 2..N approvals of one submitted record together; count successes == 1, history entries == 1
```

Runnable over HTTP against a resettable fixture: `node scripts/transition-matrix.mjs --spec transitions.json` (it also tries from = to, and reads the state back to catch a 2xx that changed nothing). Concurrent approval: `node scripts/concurrency-probe.mjs` with a verify on the history length.

## False passes

- Testing only the happy path through the states: the matrix has (states x states x roles) cells; the defects live in the cells nobody walked.
- Status checked, state not read back: a 200 that did nothing passes.
- One shared fixture across cells: earlier cells move it, later cells test the wrong "from".
- Self-approval tested with an author who lacks the approver right: it is refused for the wrong reason.
- UI hides the button, server never tested directly.

## Checklist

- [ ] The transition table is read from the code that enforces it, not from the screen.
- [ ] Full matrix run, with "N of M cells as specified (tool)".
- [ ] Double approval sequential and concurrent; self-approval with the right held; terminal states.
- [ ] History and notifications checked on accepted and refused moves.

Deeper: `references/role-and-state-matrix.md` (who sees and does what per state), the `database-change` skill's `references/integrity-and-concurrency.md` (guarded state updates, audit trail).
