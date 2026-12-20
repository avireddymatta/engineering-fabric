# Accessibility to WCAG 2.2 level AA

Read when building an interactive component, choosing colours, or about to make any accessibility claim. Standard: WCAG 2.2, a W3C Recommendation of 5 October 2023 (verified 2026-12-20 against https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/, which also gives the table below: the nine new criteria and their levels, and 4.1.1 removed). Level AA includes every level A criterion.

## What changed in 2.2 (the part older checklists miss)

| criterion | level | what it asks, in short |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | a focused control is not entirely hidden by the page's own content (sticky headers, banners, chat widgets) |
| 2.5.7 Dragging Movements | AA | anything done by dragging can also be done with single clicks or taps |
| 2.5.8 Target Size (Minimum) | AA | pointer targets at least 24 by 24 CSS pixels, except: spacing (a 24-pixel circle centred on each undersized target meets no other target or circle), an equivalent control on the page that meets it, inline targets in a sentence, size set by the user agent and not changed by the author, essential or legally required presentation (verified 2026-12-20 against https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| 3.2.6 Consistent Help | A | help mechanisms appear in the same relative place across pages |
| 3.3.7 Redundant Entry | A | do not ask again for information already given in the same process; prefill or let the person select it |
| 3.3.8 Accessible Authentication (Minimum) | AA | sign-in does not require solving, recalling or transcribing something unless an alternative or a helping mechanism exists; W3C names password managers and copy and paste as what reduces the burden, so never block paste or autofill in password fields |
| 4.1.1 Parsing | removed | obsolete in 2.2; do not cite it |

Level AAA additions (2.4.12, 2.4.13, 3.3.9) are not required for AA.

## The AA criteria that most UI work touches

| area | criterion | check |
|---|---|---|
| structure | 1.3.1 Info and Relationships (A) | headings, lists, tables, labels and groups are in the markup, not only in the styling |
| contrast | 1.4.3 (AA) | text 4.5:1; large text (18 pt, about 24 CSS px, or 14 pt bold, about 18.5 CSS px) 3:1; ratios are not rounded, so 4.49:1 fails (verified 2026-12-20 against https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| contrast | 1.4.11 Non-text Contrast (AA) | control boundaries, focus indicators, chart marks that carry meaning: 3:1 against neighbours |
| colour | 1.4.1 Use of Color (A) | status is also shown by text, icon or pattern |
| reflow | 1.4.10 (AA) | usable at 320 CSS pixels wide without scrolling in two directions, except content that needs two dimensions |
| text spacing | 1.4.12 (AA) | nothing clips when line height, letter and word spacing are increased |
| hover and focus content | 1.4.13 (AA) | tooltips and popovers can be dismissed, hovered and stay until dismissed |
| keyboard | 2.1.1 (A), 2.1.2 No Keyboard Trap (A) | every action by keyboard; focus can always leave |
| focus | 2.4.3 Focus Order (A), 2.4.7 Focus Visible (AA) | order follows meaning; the indicator is visible |
| names | 2.4.6 Headings and Labels (AA), 2.5.3 Label in Name (A), 4.1.2 Name, Role, Value (A) | labels describe; a visible label's text is part of the accessible name; custom widgets expose role and state |
| forms | 3.3.1 Error Identification (A), 3.3.2 Labels or Instructions (A), 3.3.3 Error Suggestion (AA), 3.3.4 Error Prevention (AA, legal, financial, data) | the field in error is identified in text, with how to fix it; important submissions can be reviewed, corrected or reversed |
| status | 4.1.3 Status Messages (AA) | results, saves and errors that appear without focus moving are announced (a live region or `role="status"` / `role="alert"`) |
| motion | 2.3.3 is AAA; 2.2.2 Pause, Stop, Hide (A) | honour reduced-motion preferences anyway; it is cheap and expected |

## Patterns

- **Native first.** `<button type="button">` for actions, `<a href>` for navigation, `<label for>` or wrapping labels for fields, `<fieldset>` and `<legend>` for radio groups, `<table>` with header cells for tabular data. A clickable `<div>` needs a role, a tab stop and Enter and Space handling, and still loses features the native element has.
- **Composite widgets** (menu, tabs, combobox, listbox, tree, grid, dialog) follow the WAI-ARIA Authoring Practices pattern for that widget, including its keyboard map. A tested component library that already implements the pattern is better than a hand-built one.
- **Dialogs.** Focus moves into the dialog on open, stays inside while it is modal, and returns to the control that opened it on close; Escape closes it; it has an accessible name.
- **Icon-only controls** have an accessible name; the icon itself is hidden from assistive technology.
- **Errors.** Link the message to its field (`aria-describedby`), mark the field invalid, move focus to the first error or to an error summary on submit. Announcing every field error as an alert at once is noise; announce the summary.
- **Live regions.** `role="status"` is polite and `role="alert"` is assertive; do not combine `role="status"` with `aria-live="assertive"`. Put the region in the initial markup, empty, and change its text later; a region inserted together with its text is often not announced (MDN "ARIA live regions" guide, checked 2026-12-20; `role="alert"` is the usual exception).
- **Headings.** One clear page title; headings describe their section. Skipping heading levels is discouraged by the W3C headings tutorial ("should be avoided where possible", verified 2026-12-20 at https://www.w3.org/WAI/tutorials/page-structure/headings/; skipping back up when a subsection closes is fine) but is advice, not a WCAG failure; never report it as a conformance failure.

## Claim language

| you ran | you may say |
|---|---|
| an automated engine, zero violations | "no automated violations found by <engine, version> on <pages>" |
| automated plus keyboard path plus contrast measurements | the above plus "keyboard operable and contrast measured on <pages>" |
| the above plus a screen reader pass and the full AA criteria walked | "meets WCAG 2.2 AA on <pages>, evaluated <date>" |

Automated engines detect only a part of WCAG failures (the share varies by page and engine, so no fixed percentage is given here). A DOM emulator in unit tests cannot measure contrast or layout.

## The audit script

`../scripts/audit-a11y.sh url <url> [--json]` runs axe-core CLI 4.13.0 and pa11y 9.1.1 through `npx` (pinned in the script; both versions exist on the npm registry, checked 2026-12-20; pa11y 9.1.1 needs Node 20 or later; newer majors exist and are not adopted here) and refuses to print a total if either engine failed or produced an invalid report, so a partial run never reads as clean. It fetches both packages from the npm registry on first use: run it only where fetching packages is allowed, against a page you are allowed to load, never against production with a signed-in account. Bash only; on a machine without bash, run the two engines through the project's own tooling instead.

## Errors corrected from the sources

- One source set its target at "WCAG 2.1 AA"; the current standard is 2.2 (above).
- One source showed a combobox built from a `div` without the active-descendant wiring the WAI-ARIA pattern needs, and paired `role="status"` with `aria-live="assertive"`; both are replaced by "follow the APG pattern" and the live-region rule above.
- "Don't skip heading levels" appeared as a requirement; it is guidance (above).
