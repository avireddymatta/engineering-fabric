# Layout, design tokens and responsive behaviour

Read when adding layout, colour or spacing, or when a screen must work across widths.

## Tokens

A design system usually has three layers:

| layer | example | who uses it |
|---|---|---|
| primitive | `blue-600`, `space-4` | only the semantic layer |
| semantic | `color-text-muted`, `color-surface-raised`, `color-status-danger` | components and screens |
| component | `button-primary-bg` | that component |

Screens use semantic tokens. A raw hex value, a primitive used directly in a screen, or a spacing value off the scale is a defect unless the product has no tokens at all. When a needed meaning has no token, add a semantic token (a decision for the lead) rather than reaching for a primitive.

Check new colour pairs for contrast in every theme the product ships (light, dark, high contrast). Status colours are the usual failure: a yellow or light green on white rarely reaches 4.5:1 for text; pair the colour with a darker text shade or an icon. Measure with a tool that understands the colour space in use: a modern colour function parsed as RGB gives a confident wrong ratio.

## Layout

- Hierarchy comes from position, size and weight before colour. The primary action and the information that decides it are the most prominent things on the screen.
- Use the spacing scale; related things sit closer than unrelated things.
- Structural devices (numbering, dividers, eyebrows) must encode something true about the content: number steps only when order matters.
- Density is a choice per task. Tools used for hours with dense data can use tighter rows, tabular numerals and smaller type, provided targets stay at least 24 CSS pixels and text contrast holds. Marketing-style generous padding on a work screen wastes the person's screen.
- Long text runs at a readable measure (roughly 60 to 80 characters).
- Numbers that are compared are right-aligned in tabular numerals with their unit in the header.

## Responsive

- Build for the widths the product actually supports (the card or the design doc names them). When none are named, check at 320, about 768, about 1280 CSS pixels and the widest common desktop.
- WCAG 1.4.10 Reflow: at 320 CSS pixels wide nothing requires scrolling in two directions, except content that needs two dimensions (data tables, maps, diagrams).
- Data tables on narrow screens: choose one on purpose - priority columns with the rest in an expandable row, rows stacked as cards, or horizontal scroll with the identifying column fixed. Never accidental overflow that hides the actions column.
- Touch: targets 24 CSS pixels minimum (WCAG 2.5.8); 44 is the common comfortable size for primary touch controls (platform guidelines, not a WCAG AA requirement).
- Sticky headers and footers must not cover the focused control (WCAG 2.4.11); add scroll padding equal to their height.
- Respect `prefers-reduced-motion` and the platform's text-size settings; test with the browser zoomed to 200%.
- Measure layout only after fonts have loaded and resize observers have settled; an early measurement reports shifts that the person never sees, and misses ones they do.
