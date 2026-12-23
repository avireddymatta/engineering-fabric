---
name: ui-engineering
description: "Use when the result is seen, operated or printed: a page, screen, form, dashboard, slide deck, banner or handout. Not for code or documents without a layout."
---

# Screens and print: the person's job, every state, looked at

1. Who uses it, to do what, with which one main action? The information that decides it sits beside it. Use the product's own components, words and conventions first.
2. Draw the states on purpose: loading, empty, error (what happened, whether anything was saved, what to do), refused, saved. Typed input survives an error. A second click does not send twice.
3. Works by keyboard with visible focus, real buttons, links and labels; meaning never by colour alone; readable at the narrowest width in use.
4. Render it at the real size and look. If that is not possible, read the layout for that size: does everything fit, is anything pushed down or cut off? An icon sheet (`<svg>`) needs `position:absolute` and zero size; `hidden` alone can still take space.
5. Print: reset on-screen scaling and offsets; one slide or section per page.
6. After the last edit compare every phone number, link, date and figure with its source, character by character.

Design systems, accessibility claims or long tables: open `references/full-guide.md` with the file-reading tool.
