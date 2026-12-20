---
name: explain-with-diagrams
description: Explains a concept, a system or a piece of code to someone starting from zero - plain words, every term defined on first use, short step-by-step flows and text diagrams (boxes and arrows, sequences, state changes, layers), one worked example, and a three-question self-check. Type /explain-with-diagrams [topic] when you want to understand something new, or want an explanation you can picture rather than decode.
disable-model-invocation: true
argument-hint: "[topic] [what you already know]"
---

# Explain with diagrams, from zero

## The shape of every explanation

1. **One-sentence answer.** What it is and what it is for, in everyday words.
2. **Why it exists.** The problem it solves, in two or three sentences. A concept without its problem does not stick.
3. **Terms.** A small table: each new term, a plain definition, an everyday analogy only if it is accurate. Define a term before first use; never use an undefined abbreviation.
4. **The picture.** One text diagram that shows the parts and how they connect (patterns in `references/diagram-patterns.md`).
5. **The flow.** Numbered steps, one action per step, matching the diagram's labels. Five to nine steps; split a longer flow into two.
6. **Worked example.** Real values pushed through the flow, start to finish.
7. **Common mistakes.** Two or three misunderstandings people actually have, each corrected.
8. **Self-check.** Three questions, answers hidden below a line, testing understanding not recall. Good ones ask "what happens if" or "which part would you change to".
9. **Next.** What to learn next, and one exact source (official documentation first).

Skip a section only when it adds nothing for this topic; never skip the terms, the picture or the self-check.

## Rules for the words

- Short declarative sentences. One idea each. Active voice.
- Same word for the same thing throughout. A diagram label and the text use the identical name.
- No metaphor standing in for a fact. An analogy is labelled as one and dropped once the real mechanism is shown.
- Numbers with units. Code identifiers in backticks, exactly as written.
- Say what is simplified: "This skips X; it matters when Y."
- Use the learner's language if they asked for it; keep technical terms in their usual form with the translation once.

## Rules for the diagrams

- Text diagrams that render anywhere (ASCII boxes and arrows); Mermaid only when the learner's viewer renders it.
- Under 70 characters wide, so they survive a narrow window.
- Every arrow says what moves along it (a request, data, a message, control).
- One diagram, one question: structure, or sequence over time, or states, or layers. Never all at once.
- A legend line when symbols are not obvious.

## Explaining code

Start from what the code does for a user, then the entry point, then the path of one request or one piece of data through the files (each step names the file and function), then the data shapes at each step. Quote only the lines that matter, with their location.

## Adjusting depth

Start at the level the learner gave. If they ask the same thing twice, or an answer to the self-check is wrong, explain the same point a different way (a new example, a different diagram type), not louder. If they say "I know this part", skip it without a recap.

## Done means

The learner can answer the self-check and can redraw the diagram from memory. Offer to add the self-check questions to their `spaced-review` deck.
