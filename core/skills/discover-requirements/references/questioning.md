# Questioning: forms, wording, examples

Read when running an interview or a round. The rules for whether to ask at all are the `question-policy` skill's; this file is about how.

## Interview (intent unknown)

Open with your reading and what is missing, then one question:

```
Reading: a way to see at a glance which jobs are late, because the request says "dashboard".
Missing: who looks at it, and what they do next.

Q: Who opens this, and what do they decide after looking at it?
Guess: the shift lead, at the start of a shift, deciding which late job to chase first.
If it is a manager reviewing the week instead, it is a report, not a live screen.
```

Why one at a time here: the second question usually depends on the first answer, and a list of five lets the reader skim and answer the easy ones. Once the why is settled, switch to rounds.

While the why is unknown, ask openly and attach a guess, but do not offer a menu of options: options steer the user toward your framing. Once the why is known, concrete options with trade-offs and your pick are the fastest way to a decision.

## Rounds (intent known, decisions open)

The frontier is every open decision whose prerequisites are settled. Ask the whole frontier in one message; a question whose answer depends on another question in the same round waits for the next round.

```
3 decisions before I build the export:
1. Export the rows on screen (with the current filter), not the whole table? Recommend: yes. If wrong: users get a partial file and think it is complete.
2. Dates in the reader's time zone, labelled with the offset? Recommend: yes. If wrong: times shift by hours for remote readers.
3. Over 50,000 rows, refuse with a message naming the limit, rather than truncate? Recommend: yes. If wrong: a silent cut-off looks like missing data.
```

After the answers, recompute the frontier: settled decisions unblock new ones. Typical sizes: 1 to 5 questions a round, 1 to 3 rounds. More than that means the change is several changes: split it.

## Ground to cover (territory, not a script)

Never read these out as a questionnaire; use them to notice what is missing:

- what kind of thing it is, and what makes it different from what exists;
- who uses it, how often, at what moment of their work;
- why now: what changed or what hurts;
- what success looks like, as something you could observe;
- goals, non-goals, and anti-goals (it works and is still a failure if ...);
- constraints: time, cost, platform, compliance, data that must not move;
- what exists today and what was tried;
- the details the user cares about most.

## Questions that move work forward

- Build each question on the last answer or on something you found: "Approval closes at midnight and two approvers are in another time zone. Whose midnight?"
- Say why you ask when it is not obvious: "If this is for a weekly review, I would build a report, not a live view."
- A proposal with its reason often beats a question: "I would keep deleted orders in the revenue totals and hide them from lists. Say if not."
- Scenarios find boundaries between concepts: invent the awkward case (a partial cancellation, a user in two teams, an approver who is also the requester) and ask what should happen.

## Anti-patterns

| pattern | instead |
|---|---|
| five questions about intent in one message | one question, with a guess |
| a question with no guess or recommendation | attach one; it exposes your assumption |
| asking what the code or data could tell you | look it up and state what you found |
| "what would best practice be?" | "what do you want to happen when ...?" |
| accepting "scalable", "clean", "modern" as an answer | ask what would be observably different |
| a third round with nothing sharper than the first | stop; name the missing piece; offer a prototype or a smaller first step |
| writing the intent file before the user saw the playback | play back first; a file implies an agreement |

## Domain language

Keep one word per concept. When the user uses two words for one thing, or one word for two things, propose a single term and list the others as words to avoid. When code and owner disagree ("the code cancels whole orders, you described cancelling one line"), show both and ask which is right. Recording a resolved term or a design decision belongs to the project's decision home (the card), not to this conversation alone.
