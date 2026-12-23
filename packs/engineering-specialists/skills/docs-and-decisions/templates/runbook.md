# Runbook: <alert or symptom, as the person on call sees it>

- Service: <name>   Owner: <team or role>   Escalate to: <who, how>
- Last verified: YYYY-MM-DD by <who>   (a runbook nobody has run is a draft)

## What this means

<One or two lines: what is broken for users, and how urgent it is.>

## Check (in this order, stop at the first that explains it)

1. <What to look at> - `<exact command or dashboard link>` - expected: <normal value>
2. ...

## Act

| if the check shows | do | then confirm with |
|---|---|---|
| <cause 1> | `<exact command>` | <check that shows it worked> |
| <cause 2> | ... | ... |

Commands are copy-pasteable, with placeholders in `<angle brackets>` and no secrets. Any step that changes data or production state says so in its first words and names who may run it.

## Roll back

<How to undo the last action above, and how to tell that it worked.>

## Afterwards

- Record the incident where the team records them.
- If a step here was wrong or missing, fix this runbook in the same week and update "Last verified".
