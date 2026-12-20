# Enterprise UI operational states

Read when a screen shows data that can be missing, slow, partial, stale, refused or edited by someone else, or differs by role. The design rules live in the `ui-engineering` skill; this file turns them into checks that can fail.

**Invariant.** In every state the screen tells the person what is true now and what they can do next, never loses their input, and never shows an action the server will refuse without saying why.

## Scenarios

| input state (forced in the test) | expected observable | wrong implementation it catches |
|---|---|---|
| nothing exists yet / filter matches nothing / nothing for this person | three different messages, each with its next action | one generic "No data" |
| slow response (delay the route) | placeholder shaped like the content; previous data kept on refresh | spinner replacing the data; layout jump |
| server error on the whole page | what happened, input kept, retry offered | raw error text or a blank page |
| one panel's request fails | that panel shows error and retry; others work | whole page error boundary |
| 403 on an action | the refusal names who can act; the convention (hidden or disabled) applied | button shown, click fails silently |
| role A vs role B on the same record | each sees exactly its actions; the server refuses the others when called directly | UI-only permission |
| cached or offline data | "updated N min ago" or "offline" shown | stale data presented as current |
| 5,000 rows | paging or virtualisation; sort and filter on the server; export complete | client loads everything, export truncated to the page |
| two people edit the same record | second save gets a conflict message with reload; nothing overwritten | last write wins |
| session expires mid-form | re-authentication without losing the input | redirect to sign-in, form lost |
| double click on submit, network retry | one record | no in-flight disable, no server idempotency |

## Check skeleton

```
for state in states: route_stub(state)     # delay, 500, 403, empty, partial, 409, 401 mid-flow
  open screen as role; assert visible message text + next action + preserved input
for role in roles: assert visible actions == allowed(role); call each hidden action's API -> refused
```

Force states at the network boundary of the test (route interception, a mock server with responses shaped like the real ones), not by editing the component. Role differences need one signed-in state per role (`references/e2e.md`).

## False passes

- Asserting a spinner element exists rather than what the person reads.
- Testing states with the component's props instead of the real data path.
- Checking the hidden button only; the API still accepts the action.
- A 5,000-row test against a stub that ignores paging parameters.

## Checklist

- [ ] Each state forced at least once and its message read against the code path that produces it.
- [ ] Every UI refusal also refused by the server.
- [ ] Conflict, session expiry and double submit each tested with input preserved.

Deeper: the `ui-engineering` skill's `references/states-forms-copy.md` and `references/usability-heuristics.md`; `references/role-and-state-matrix.md` for role by state.
