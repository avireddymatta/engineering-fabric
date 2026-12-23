# Handoff note

Written when work continues in a new session, with another agent, or with a person. The reader has none of this conversation. Everything they need to start in the first minute is here; everything that is recorded elsewhere is pointed at, not copied.

## Template

```
Handoff: <work name>                 (<date time>; by <session or agent>; model <id>)

Goal: <one line; link the spec or plan>

Done (with evidence):
- <what> - <command -> exit code, or file:line> 

Tree:
  <branch> @ <short hash>; <n> ahead of <base>; upstream <name | none>
  Uncommitted: <paths | none>
  Untracked I created: <paths | none>
  Left running: <process id - what - how to stop it | none>

Not verified:
- <check> - <why it did not run> - <how to run it>

Open (each recorded in <the card's open-items home>):
- <item> - <where recorded>

Decisions taken this session:
- <decision> - user | my call - <where recorded>

Next step (exact):
<the first command or action for the next session, and what to read first>
```

## Rules

- Evidence, not adjectives: every "done" line names the check or the file and line.
- Pointers, not copies: a decision or open item lives in its home; the note gives one line and the location.
- The next step is concrete enough to start without re-reading the whole history: a command, a file and a line, or the task number in the plan.
- Never claim a run that did not happen in this session; carry forward an older result only with its date and "not re-run".
- Name anything a careless next step could destroy: never-committed files, a running process holding a port, data seeded for a test.
- Keep it under a screen. If it is longer, the work should have been split or the plan file should hold more of it.
