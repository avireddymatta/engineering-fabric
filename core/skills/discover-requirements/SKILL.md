---
name: discover-requirements
description: Use when the discovery level is 2 or the user asks to be interviewed, grilled or to ideate - who it is for, why, what success means or a product or design choice is still open. Picks one-question or batched rounds by what is uncertain, converges to a short written intent with acceptance criteria, then stops. Not for gaps with a safe reversible default (state the assumption and go on).
---

# Discover requirements: find what is wanted, write it down, stop

**Gate.** Run this only at discovery level 2 (the `engineering-workflow` skill), or when the user asks for an interview, a grilling or ideas. At level 1, write `Assumed: X, because Y; reversible by Z` and proceed. At level 0, skip it.

**Mode.** Lead only. A worker never questions the user: it returns NEEDS-DECISION with options and a recommendation, as the `worker-contract` skill (W3) says, and finishes everything that does not depend on the answer. When to ask at all, and how a question is worded, is the `question-policy` skill. This skill adds how to run a discovery conversation and how to end it.

## 1. Facts are yours, decisions are theirs

Before the first question, find out what can be found: the request, the project contract card, the code, the data, earlier decisions in the card's decision home. Do not re-explore what the card or this conversation already established. For the code, use the best tool available (a code index or language server if present, else search and reading; the `code-exploration` skill covers this). Never ask the user for something the repository answers, and never reopen what they already decided.

Write one line first, for yourself: `Reading: <what you think they want and why>. Missing: <who | why | success | constraint | a named decision>.` Fill it in from what you found; only the gaps it names become questions.

## 2. Pick the form by what is uncertain

| what is uncertain | form | rhythm |
|---|---|---|
| the intent itself: who it serves, why now, what success means | **interview** | one question per message, your guess attached; the next question depends on this answer |
| intent is clear; several decisions are open | **rounds** | every decision whose prerequisites are settled, numbered, in one message, each with a recommended answer; then the next round |
| the idea is loose and the user asked for options | **ideate** | a few varied directions, then converge on one (`references/ideation.md`) |
| a behaviour or a look must be felt before it can be judged | **prototype** | a throwaway build that answers one question (the `refactor-and-design` skill, its prototypes reference) |

Switch form when the uncertainty changes: an interview that settles the why usually becomes one or two rounds. If the card records a user preference against blocking, use rounds even for intent, proceed on every reversible recommendation, and wait only on the irreversible ones. Wording, examples and the round format: `references/questioning.md`.

## 3. How each question is asked

- Use the user's words for things, never process jargon. Say what the answer changes.
- Attach your guess or recommendation, worded so "yes" accepts it. Reacting is faster than composing, and a visible guess exposes your assumption. Guard against agreement out of politeness: be plainly willing to be wrong.
- One decision per question. A question that needs another open answer belongs to the next round.
- Prefer a concrete proposal with its reason to an open question, except while the why is unknown: then ask openly, without offering options, because options steer.
- Listen for answers that sound right instead of being specific ("scalable", "the standard way", "best practice"). Ask what they would choose if nobody had to approve it.
- Domain words: when a term is vague or used two ways ("account" meaning the customer or the login), propose one precise term and ask which is meant; when the code contradicts what you are told, show both.

## 4. Answers that are not decisions

| they said | do |
|---|---|
| "whatever you think", "just pick" | they delegated it: take your recommendation, record it as your call (not theirs), proceed if it is reversible; for an irreversible one, offer two concrete options and ask them to choose |
| "sounds good", "sure" | for a reversible point, treat it as yes; for the written intent, ask once whether anything should change |
| silence, then "let's start" | they are done talking: record open points as your assumptions, marked, and proceed on the reversible ones |
| a new requirement mid-way | if it is inside the destination, add it; if not, put it under Out of scope and keep going |

## 5. Converge to a written intent

When you can predict their answer to the next three questions you would ask, stop asking and write the intent (`references/intent-template.md`):
For a new product, module or capability also ask which decisions its users make and what they would need to see to make them; that feeds `intelligence-native-engineering`. Skip it for fixes and maintenance.

- outcome, who it serves, why now, the binding constraint;
- 2 to 7 acceptance criteria, each checkable by a test or a probe, phrased as observable behaviour;
- out of scope: what is deliberately not being built (silent disagreement about non-goals causes half of misalignment);
- decisions taken and by whom (theirs, or yours by delegation), and assumptions still open, each marked reversible or not.

Play it back for line-by-line correction. If they did not ask for a discussion, end with `If it were my call: <the design in a few lines>. Say yes and I will go ahead`, so one word moves the work on.

## 6. Stop

Stop when any of these holds, and say which:

- the intent is written and confirmed, or confirmed by delegation for everything reversible;
- every decision in the frontier is settled and nothing is silently assumed;
- three rounds passed without your reading getting sharper: say what foundational piece is missing and propose a prototype or a smaller first step instead of more questions.

Discovery is not a place to stay. Do not start a new branch of questions the change does not need.

## 7. Where the intent goes

- In the reply, always. In the card's decision or plan home only when it must outlive the session; when the card is silent, recommend a place in one line and write a file only after the user agrees.
- Next: the `spec-and-plan` skill when coordination is 1 or more, or the intent has more than three criteria; otherwise build it (the `implement-change` skill). If the user asked only for discovery, stop after the intent and offer those next steps.

## Lead vs worker

| lead | worker |
|---|---|
| Runs the conversation, decides the form, writes and records the intent | Never asks the user; returns NEEDS-DECISION with options and a recommendation |
| May brief a worker to find facts (a count, a current behaviour) per the `delegate-and-gate` skill | Answers fact-finding briefs; states every guess under "Assumptions" |
| Confirms or records delegation for each irreversible decision | Finishes all work that does not depend on the open decision |

## Done means

- [ ] No question asked for a fact the code, data, card or conversation held.
- [ ] Every question carried a guess or recommendation and said what it changes.
- [ ] The written intent has outcome, user, why, constraint, 2 to 7 checkable acceptance criteria, out of scope, and decisions marked theirs or delegated.
- [ ] Every irreversible decision was confirmed by the user; reversible ones taken by delegation are labelled as your call.
- [ ] The stop reason is stated, and the next step (spec, build, or stop) is named.
