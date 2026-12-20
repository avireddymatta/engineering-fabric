# <Title: the change, in plain words>

| | |
|---|---|
| Author | <name> |
| Reviewers | <names and what each should check> |
| Date | <YYYY-MM-DD> |
| Status | draft / in review / approved / superseded by <link> |
| Decision needed by | <date and why that date> |

## Summary

<What we will build or change, why now, and the one decision reviewers must make. Five sentences at most.>

## Context

<The problem as users or operators experience it, with numbers. What exists today. What happens if we do nothing.>

## Goals and non-goals

- **Goals:** <measurable outcomes: "approval takes under 2 minutes for 95% of requests">
- **Non-goals:** <what this deliberately does not do, so reviewers do not ask>

## Requirements

| id | requirement | must / should | how we will know it is met |
|---|---|---|---|
| RQ1 | <...> | must | <test, metric, demo> |

## Proposed design

<How it works, from the outside in: who does what, then the parts, then the data. A diagram for structure or flow. Name every external system and contract touched.>

### Interfaces

<APIs, events, files, screens: inputs, outputs, errors, who calls whom. Versioning and compatibility.>

### Data

<What is stored, where, for how long, who can read it. Migration of existing data.>

### Failure and edge cases

<What happens when a dependency is down, input is invalid, two users act at once, the job runs twice.>

## Alternatives considered

| option | strengths | weaknesses | why not chosen |
|---|---|---|---|
| <A> | <real strengths> | <...> | <...> |
| do nothing | <...> | <...> | <...> |

## Risks

| risk | likelihood | impact | mitigation | owner |
|---|---|---|---|---|

## Security, privacy and access

<Who can do what; tenant or customer separation; secrets; audit trail; personal data.>

## Rollout and rollback

<Steps, flags, migration order, how to undo, what we watch after release and the threshold that triggers rollback.>

## Testing

<What proves each requirement: unit, integration, end-to-end, load, manual acceptance.>

## Open questions

- [TO CONFIRM: <...>] (owner, by date)
