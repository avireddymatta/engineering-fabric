# Throwaway prototypes that answer one design question

A prototype is code built to learn one thing quickly, then thrown away. The answer is kept; the code is not.

## Pick the kind by the question

| question | prototype |
|---|---|
| does this state model or rule set hold up in real cases? | a logic prototype: the rules as a small pure module plus a page or script that drives them |
| what should this look like or how should it flow? | a UI prototype: two to five structurally different variants of one screen, switchable |
| will this integration or performance limit work? | a spike: the smallest call against the real dependency, measured |

If the question is ambiguous and the user is not around, pick by the surrounding code (a backend module: logic; a page: UI) and write the assumption at the top of the prototype.

## Rules for all kinds

1. **Write the question first**, visibly, at the top of the prototype. A prototype answering the wrong question is pure waste.
2. **Marked as throwaway** in its name and location (the word "prototype" in the file or route name), placed near what it explores so the context is obvious, following the project's existing conventions.
3. **One command or one double-click to run.** No set-up steps for the person judging it.
4. **No persistence** unless persistence is the question; then a scratch store whose name says it may be wiped.
5. **No polish**: no tests, no error handling beyond what keeps it running, no abstractions.
6. **Show the state**: after every action, show the full relevant state, so the person sees what changed.
7. **No shared or production systems.** A spike against an external service uses a sandbox or test account.

## Logic prototype

- The rules in one pure module with no page or framework code inside: a reducer, a state table, or a few functions over plain data. That module is the part that may later move into the real code.
- A thin shell around it: one self-contained page or one script. Labels in the domain's words.
- Free-play controls (one per action) and a few scenarios that each start from a known state: the normal path, an awkward edge case, an action that should be refused.
- The useful moment is "that should not be possible": a defect in the idea, found before any real code.

## UI prototype

- Prefer variants inside the existing page, with real navigation, data and density, switched by a parameter; a blank route hides layout problems.
- Variants differ in structure (layout, hierarchy, primary action), not colour. Three is the default; more than five becomes noise.
- Use the project's own components and styles, so what is judged is the design, not the toolkit.

## When the question is answered

- Write down the answer and the question it settled, in the spec, the plan or the card's decision home.
- Move only the validated decision into the real code: the pure module, the chosen state table, the chosen layout, rebuilt to the project's standard with its tests.
- The prototype itself is kept only if the user wants it as a reference, in a place the user names. Committing it to a branch or pushing it needs the same grant as any other commit. Otherwise list its paths in the report so the user can remove it; delete it yourself only if this session created it and the user agreed.
