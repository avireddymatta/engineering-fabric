---
name: question-policy
description: Use when deciding whether to stop and ask the user something before or during a change, or how to word the question, because an uncertainty may affect correctness, business behaviour, architecture or an irreversible outcome. Not for routine choices with a safe, reversible default, which are assumed and stated instead.
disable-model-invocation: true
---

# Question policy: ask only what changes the outcome

**Gate.** Clear intent and a reversible default: no question. State the assumption in one line if anyone would care, and proceed.

**Mode.** Worker (the task came as a brief): never ask the user. Return NEEDS-DECISION to the lead, as the `worker-contract` skill says (W3). Everything below is for the lead.

## When to ask, at any tier

Ask only when all three hold:

1. **Material.** The answer changes correctness, business behaviour, architecture, or an outcome that cannot be cheaply undone.
2. **Not findable.** The code, data, docs, the project contract card or a quick experiment cannot settle it at reasonable cost. Finding facts is your job; only decisions are the user's.
3. **Costly to guess.** A wrong guess costs more than waiting for the answer.

Otherwise assume, say it in one line (`Assumed: X, because Y; reversible by Z`), record it in the card's decision home if it matters beyond this change, and proceed. Stating an assumption or a planned fix is surfacing, not asking: it does not wait for a reply.

If the card records a user preference such as "never block on questions", the bar rises: ask only about irreversible outcomes, and keep working while you wait.

## Decision table

| situation | do |
|---|---|
| the answer is in the code, docs, data or card | look it up; never ask |
| the user already decided it (this chat, the card, the decision home) | apply it; do not re-ask |
| two reasonable options, both reversible, small difference | pick one, state the assumption |
| behaviour that users or clients see changes, and nothing sets a precedent | ask, with a recommendation |
| it fixes a public contract, changes live data, or posts to an external system | ask before doing it |
| the requirement contradicts itself or the code | ask, showing both readings |
| access or security meaning is unclear | ask; never guess the permissive reading |
| a worker returned NEEDS-DECISION | decide it yourself if the rows above say assume; otherwise add it to the batch |

## How to ask

- One batch, numbered, in one message. Each item: the question; your recommended answer, worded so "yes" accepts it; what changes if the recommendation is wrong.
- One round. Follow up only on an answer that opened a new material question.
- Keep working on everything that does not depend on the answers, where the project's rules allow.
- While unanswered: reversible items go ahead on the recommendation, marked as such; irreversible items wait.

```
Before I <do X>, 2 decisions:
1. <question>? Recommend: <answer>. If wrong: <what it costs>.
2. ...
```

## Worked examples

1. **Do not ask.** "Fix the typo on the Save button." Clear and reversible. Fix it, report in one line.
2. **Do not ask.** "Add tests for the parser" in a repository that already uses one test framework. The repository answers which framework.
3. **Do not ask (worker).** A worker finds the brief silent on whether an empty list is valid input. It takes the conservative reading (reject), lists it under Assumptions, or returns NEEDS-DECISION if callers depend on it. The user never sees a worker's question.
4. **Ask.** "Add soft delete to orders." Do deleted orders still count in revenue reports and exports? Recommend: hidden from lists, kept in financial reports. If wrong: reported totals change.
5. **Ask.** "Rename `customerId` to `clientId` in the public API." Break consumers, or keep both for a release? Recommend: add the new field, deprecate the old for one version. If wrong: consumers break, or an alias lingers.
6. **Ask.** A cleanup would drop a column on a live database. Is its data needed anywhere? Recommend: stop writing to it now, drop it in a later release after a backup. If wrong: data lost for good.

## Done means

- Every question asked met all three conditions, was batched, and carried a recommendation and its cost if wrong.
- No question asked for a fact the code, docs or card held.
- Every assumption taken instead of a question was stated in one line.
