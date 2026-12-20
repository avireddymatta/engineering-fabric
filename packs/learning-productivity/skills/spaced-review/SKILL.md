---
name: spaced-review
description: Runs spaced-repetition review from a plain Markdown deck - writes good question cards from what was studied, quizzes one card at a time without showing the answer, grades honestly, moves each card between five Leitner boxes and sets its next review date, then reports what is weak. No app or script needed. Type /spaced-review [deck file] to review what is due, or /spaced-review add [topic] to turn notes into cards.
disable-model-invocation: true
argument-hint: "[deck file] | add [topic]"
---

# Spaced review

Memory lasts longer when recall is spread out and effortful. This skill keeps a deck as a Markdown table (`templates/review-deck.md`) and schedules each card with five boxes.

## The schedule

| box | review again after | a card lands here when |
|---|---|---|
| 1 | 1 day | it is new, or was missed |
| 2 | 3 days | recalled correctly from box 1 |
| 3 | 7 days | recalled correctly from box 2 |
| 4 | 16 days | recalled correctly from box 3 |
| 5 | 35 days | recalled correctly from box 4; a correct recall in box 5 keeps it there (next in 35 days) |

Missed in any box: back to box 1. Partly right: stays in its box, due again in 1 day. Dates are absolute (`YYYY-MM-DD`), computed from today's date.

## Adding cards (`add`)

From the learner's notes, a study-plan module or an explanation just given:

- **One fact or idea per card.** Split a list into several cards or one "name the three ..." card at most.
- **Ask for recall, not recognition.** "What does X do when Y?" beats "Is X true?".
- **Ask why and when**, not only what: "Why does the index speed up this query but slow down inserts?"
- **Use the learner's own wording** for the answer where they have one.
- **Answer short and checkable.** One or two lines, or a tiny diagram.
- **Source per card** (module, page or link) so a missed card can be re-learned.
- Never invent facts to fill a deck. Facts that change (versions, prices, exam rules) carry the date they were true.

Show the new cards for approval, then append them in box 1, due tomorrow.

## A review session

1. Read the deck. Collect cards due today or earlier, oldest first. More than 30 due: take the 30 most overdue and say how many remain.
2. Ask one card at a time. **Do not show the answer** until the learner replies (or says "skip" or "show").
3. Grade against the stored answer: **correct**, **partly** or **missed**. Be honest; a generous grade only moves the failure later. One line of feedback, plus the source for a missed card.
4. Update the card's box, last-reviewed date and due date in the file after each answer, so stopping halfway loses nothing.
5. End with: cards reviewed, correct / partly / missed counts, the weakest topic, and the next due date with how many cards are due then.

## Keeping the deck useful

- A card missed three times in a row is a bad card or a gap: rewrite it, split it, or send the learner back to the source (offer the `explain-with-diagrams` skill).
- Cards that are trivial after two box-5 passes can be retired (`status: retired`), not deleted.
- Keep one deck per subject; it is the learner's file, in their folder.

## Done means

Deck file updated; summary given; nothing in the deck was invented.
