---
name: ui-engineering
description: Use when building or changing a user interface - a screen, component, form, layout or interaction state - including its loading, empty and error states, accessibility, responsive behaviour and front-end performance. Works inside the product's own design language and components first. Not for brand, aesthetic direction or creating a design system (the design pack, if the user has it enabled).
---

# UI engineering: the person's job, every state, accessible, proven in a browser

Axis gate: at assurance 0 (a copy, spacing or style change to an existing component, no new state or interaction), match the neighbouring code, check it renders, and report in one line. Skip sections 2 to 6 and the references.
Mode: worker if this arrived as a brief. Use the brief's screens, components and states; reuse the components it names; the lead runs browser groups unless the brief grants them. Never ask the user.

## 1. The product's language first

Before writing markup, find how this product already does it:

- the component library and its primitives (buttons, dialogs, tables, form fields), the design tokens, and the nearest existing screen of the same kind;
- the design or pattern doc the card names, if any;
- the project's established refusal convention (hide versus disable an action the user may not take), loading convention and error convention.

Copy the nearest good example rather than inventing a new pattern. A new primitive or token is a decision: add it only when nothing fits, and say so in the report. Raw colours, pixel values and one-off breakpoints where a token exists are defects. When the product has no visual language and the task needs one, that is design work: say so and use the design pack if the user has it enabled.

## 2. The job before the layout

Write three lines before building: who uses this screen, the decision or action they came to do, and the one primary action. Layout follows from them: the primary action is the most prominent control; information that decides it sits beside it; everything else is secondary. For work tools used for hours (dense data, approvals, queues, records with a lifecycle), read `references/usability-heuristics.md`.

## 3. Every state, designed

Each state the screen can be in is drawn on purpose, not left to fall through. Content rules and examples: `references/states-forms-copy.md`.
A screen that shows metrics, forecasts or AI output also marks what is observed, calculated, predicted or interpreted, with freshness and a way to the evidence (`intelligence-native-engineering`, experience-and-trust).

| state | must show |
|---|---|
| loading | a placeholder shaped like the content, or progress; never a blank screen; the previous data stays visible during a refresh |
| empty | why it is empty for this person and filter, and the next action |
| error | what happened in plain words, whether anything was saved, and the next move (retry, fix field, contact) |
| partial | which part failed, while the rest works |
| refused | that the person cannot act, why, and who can; consistent with the product's convention |
| pending and stale | that a save or refresh is in flight, or when the data was last updated |
| success | the outcome, echoing the action's own verb ("Published"), and where the result is |

## 4. Accessible to WCAG 2.2 level AA

Build to the standard; claim only what was checked. Criteria, patterns and the claim language: `references/accessibility.md`.

- Native elements first: a button is a `<button>`, a link is an `<a href>`, a field has a programmatic label. ARIA only where no native element fits, following the published WAI-ARIA Authoring Practices pattern for that widget.
- Everything works by keyboard; focus is visible, in a logical order, and not hidden behind sticky headers or banners; dialogs move focus in and return it on close.
- Text contrast at least 4.5:1 (3:1 for large text); component boundaries and focus indicators at least 3:1; colour is never the only signal.
- Pointer targets at least 24 by 24 CSS pixels or adequately spaced; dragging always has a single-pointer alternative.
- Changes that appear without a page load (saved, failed, results updated) are announced to assistive technology.
- Content reflows at 320 CSS pixels wide without two-dimensional scrolling, except content that needs two dimensions (data tables, maps).

An automated checker finds only part of the failures. "No automated violations" is a finding; "accessible" or "conforms" is a claim that needs the manual checks too. The audit script `scripts/audit-a11y.sh` runs two pinned engines and refuses to report a total when either fails; it downloads them with `npx` on first run, so use it only where the card or the user allows network package fetches.

## 5. Forms, layout and responsive behaviour

- Forms: visible labels, input types and autocomplete that match the data, validation on the server always and on the client for speed, errors beside the field and summarised on submit, no data lost on error or navigation. Detail: `references/states-forms-copy.md`.
- Layout and tokens: spacing, type and colour from the token scale; density chosen for the task (work tools can be dense; dense is not cramped). Detail: `references/layout-tokens-responsive.md`.
- Responsive: the breakpoints the product supports, checked at the narrowest and widest. Tables get a deliberate narrow-screen form (priority columns, stacked rows or horizontal scroll with a fixed first column), not accidental overflow.

## 6. Stack and performance

Read the installed versions from the lock file, not the manifest's range, before using any framework API. Version-sensitive guidance for React 19, Vite and Tailwind CSS v4, each with a "verify against current docs" line: `references/react-vite-tailwind.md`. When a version matters and the reference does not settle it, read the official docs (the `research-and-sources` skill).

Performance: measure before optimising; derive values in render instead of syncing state with effects; fetch through the product's data layer, not ad-hoc effects; virtualise long lists; split code by route. Detail and thresholds: `references/performance.md`.

## 7. Prove it

- Component behaviour as a user drives it, at the seams the `testing` skill describes.
- A real-browser check for what only a browser shows: layout at the supported widths, keyboard path, focus, console, network, each state reached once. Method and verdicts: the `testing` skill, browser verification.
- Type-check and lint with the project's own commands; do not install a tool just to check.
- Report per the `verify-and-report` skill: what ran, which states and widths were seen, what was not checked (for example "screen reader not tested").

## Lead vs worker

| lead | worker |
|---|---|
| Decides new primitives, tokens and refusal convention questions; asks the user only when material (the `question-policy` skill) | Uses existing components and tokens; a needed new one goes under "Needs decision" |
| Runs browser groups and end-to-end suites | Runs component tests, type-check and lint; reports browser checks as "Not run" unless granted |
| Owns the accessibility claim in the final report | Reports what it checked, never "accessible" |

## Done means

- [ ] The screen uses the product's components and tokens; any new primitive or token is named in the report with its reason.
- [ ] Every state in section 3 that this change can produce was built and seen at least once.
- [ ] Keyboard path, focus visibility and labels were checked; contrast of new colours measured.
- [ ] Layout was seen at the narrowest and widest supported widths.
- [ ] Framework APIs used match the installed versions.
- [ ] The report says what was verified in a real browser and what was not; no "accessible" or "conforms" without the manual checks.
