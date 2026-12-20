# Written intent: template and example

The output of discovery. Short enough to read in a minute; precise enough that someone who missed the conversation could build from it. It becomes the first part of a spec when the `spec-and-plan` skill runs next.

## Template

```
Intent: <name>                      (<date>; status: proposed | confirmed | confirmed by delegation)

Outcome:     <one line: what is true when this is done>
For:         <who, and at what moment of their work>
Why now:     <what changed or what hurts>
Constraint:  <the binding limit: time, cost, platform, compliance, data>

Acceptance criteria (each observable, each checkable by a test or a probe):
1. <given ..., when ..., then ...>
2. ...

Out of scope (deliberately not built in this change):
- <item> - <why not now>

Decisions:
- <decision> - user | my call (delegated) | my call (reversible, unconfirmed)

Open (assumed until answered):
- <assumption> - reversible: yes | no - <what changes if wrong>

Next: spec-and-plan | build | stop (discovery only was asked)
```

Rules:

- 2 to 7 acceptance criteria. Fewer than 2 usually means the outcome is vague; more than 7 usually means several changes.
- A criterion names behaviour someone can observe ("the export refuses over 50,000 rows with a message naming the limit"), never an implementation ("use streaming").
- Vague goals are restated as measurable targets and confirmed: "faster" becomes "the list opens in under 1 second for 10,000 rows on the reference machine; is that the target?"
- Out of scope is never empty. If nothing was excluded, say what you assumed was excluded.
- Only what the user said is labelled as theirs. What you filled in is labelled as your call.

## Example (confirmed)

```
Intent: late-job view                (2026-01-14; status: confirmed)

Outcome:     the shift lead sees which jobs are late and by how much, first thing in the shift
For:         shift leads, at shift start, choosing which late job to chase
Why now:     late jobs are found from customer calls, hours after they slip
Constraint:  uses existing job data; no new data entry

Acceptance criteria:
1. Given jobs past their due time, the view lists them, most late first, with hours late.
2. A job completed after its due time leaves the list when it is completed.
3. A lead sees only the jobs of their own site.
4. With no late jobs, the view says so and names the time it was last checked.

Out of scope:
- notifications - the lead checks at shift start; alerts are a later change
- editing jobs from the view - links to the existing job page instead

Decisions:
- most late first, not by customer - user
- refresh on open, not live - my call (delegated)

Open:
- "late" uses the due time stored on the job, not the promised time in the order - reversible: yes - if wrong, the list shows different jobs

Next: build
```
