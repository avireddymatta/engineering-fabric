# Spec templates

Pick the smallest form that fits (the table in SKILL.md section 2). A spec describes behaviour, not code layout: no file paths, no commands the card already lists. Version it in the title when the work will have later versions.

## Short spec (one capability)

```
# Spec: <name> - v1                 (<date>; status: draft | agreed; intent: <link or "this spec">)

## Problem
<who, what hurts, why now - 2 to 4 lines>

## Acceptance criteria
1. Given <state>, when <action>, then <observable result>.
2. ...
(Each checkable by a test or a probe. Include what must NOT change.)

## Non-goals
- <deliberately not in this version> - <why, or "deferred to v2">

## Contract (only if others consume it)
<request and response shapes, events, schema, error cases, versioning; settled before the producer is built>

## Risks
| risk | how it would show | what limits it |
|---|---|---|

## Open questions
- <question> - reversible: yes | no - assumed meanwhile: <answer>
```

## Making criteria checkable

| vague | checkable |
|---|---|
| "make the list faster" | "the list's first page renders in under 1 s with 10,000 rows on the reference data; confirm the target" |
| "handle errors properly" | "when the upstream service times out, the page shows 'Could not load suppliers. Retry' and nothing is saved" |
| "secure" | "a user of company A receives the same refusal for a company B record as for a record that does not exist" |
| "support large files" | "a 200 MB upload completes; a 201 MB upload is refused before transfer with the limit named" |

## Capability map (several independently shippable capabilities)

Use when acceptance criteria fall into groups that could ship and be verified separately, each with its own users or data. Write and agree this first; it is ten lines.

```
# Capability map: <initiative>

| module | responsibility | depends on |
|---|---|---|
| accounts | sign-in, sessions | - |
| billing | plans, invoices | accounts |
| reporting | usage views | billing |

Build order: accounts -> billing -> reporting
```

- Module names are chosen once and not renamed: specs and plans refer to them.
- Dependencies point one way. If two modules need each other, merge them or extract what both need into a third.
- The contract between two modules is written in the providing module's spec.

## Delta spec (changing something already specified)

```
# Spec delta: <change>               (status: proposed | agreed | implemented)

## Why
<the new requirement, or which deferred item this delivers>

## Current behaviour
<what exists today; link the original spec section>

## New behaviour
<what will be true after>

## Must not change
<behaviour that stays as is - each checkable>

## Non-goals, risks, open questions
<only differences from the original>
```

After the change lands, fold the result into the original spec and mark the delta implemented, so the original always describes the current system.

## From prototype

When a throwaway prototype settled a decision more exactly than prose (a state table, a reducer, a type shape), paste the decision-carrying part into the relevant section and say it came from a prototype. Not the whole demo.
