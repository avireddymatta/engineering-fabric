---
name: ui-styling
description: shadcn/ui and Tailwind CSS reference for building interface components - component catalogue, theming and dark mode, Radix accessibility patterns, responsive layout and Tailwind v4 customisation - plus a helper that adds shadcn components (dry run first) and a v3 config generator. Type /ui-styling when you are building or restyling components in a shadcn/ui or Tailwind project and want the patterns at hand.
disable-model-invocation: true
argument-hint: "[component or layout]"
license: MIT
---

# UI styling: shadcn/ui and Tailwind

The project's own components, tokens and design docs come first. This skill fills gaps; it does not replace a project's conventions.

## 1. Before writing any class

1. Find the Tailwind major version (`package.json`; v4 has `@import "tailwindcss"` in CSS and usually no `tailwind.config`).
2. Find the component setup (`components.json` means shadcn/ui is initialised; note its style and aliases).
3. Find existing tokens and reuse them (see `design-system`).

## 2. Where the patterns are

| need | read |
|---|---|
| a component: forms, inputs, dialogs, overlays, tabs, tables, feedback | `references/shadcn-components.md` (note at top: toasts are Sonner now; the table entry is basic) |
| theme, CSS variables, dark mode | `references/shadcn-theming.md` (v3 style; note at top) and `references/tailwind-customization.md` (v4 `@theme`) |
| keyboard, focus, ARIA, screen readers | `references/shadcn-accessibility.md` |
| layout, spacing, type, colour utilities | `references/tailwind-utilities.md` |
| breakpoints, container queries | `references/tailwind-responsive.md` |

Upstream docs when a detail is missing: `https://ui.shadcn.com/llms.txt` and `https://tailwindcss.com/docs`.

## 3. Rules

- **Composition over invention.** Build from the existing primitives; extract a component only for real repetition.
- **Accessible by default.** Radix primitives, a visible focus style on every interactive element, labels on icon-only buttons, semantic HTML first.
- **Utility classes stay static.** Never build class names from string pieces at runtime; Tailwind cannot see them. Map states to complete class strings.
- **Tokens, not raw colours.** `bg-primary`, not `bg-[#2563eb]`, except in the token file itself.
- **Dark mode is complete or absent.** Every themed surface gets its dark value; check contrast in both.
- **Responsive by default** for content pages; for dense desktop tools, design for the real working width first and check the narrow case.
- The `design-studio` house rules settle target size, type size and contrast.

## 4. Scripts (Python 3)

Add components (wraps `npx shadcn@<pinned version> add`; it reaches the npm registry and writes into the project):

```bash
python scripts/shadcn_add.py button card dialog --dry-run
python scripts/shadcn_add.py --list
```

Run without `--dry-run` only with the user's yes. `--overwrite` replaces existing component files: only when asked. It refuses if `components.json` is missing (run `npx shadcn@latest init` first, with the user's yes).

Generate a Tailwind **v3** config file:

```bash
python scripts/tailwind_config_gen.py --colors brand:blue --fonts display:Inter
```

Not for Tailwind v4 projects (v4 is configured in CSS). It refuses to write when any `tailwind.config.*` exists; its overwrite flag needs the user's yes.

Tests: `scripts/tests/` (pytest, `scripts/requirements.txt`).

## 5. Common shapes

- **Form:** react-hook-form with a zod schema, shadcn `Form` parts, the error shown next to its field, the submit button enabled until submit (validation explains, it does not silently block).
- **Data table:** shadcn Data Table on TanStack Table for sorting, filtering, column visibility, pagination and row actions; numbers right-aligned with `tabular-nums`.
- **Theme toggle:** a class on the root element and CSS variables per theme; no per-component colour branches.

## Done means

- Tailwind version and component setup named; no v3 config written into a v4 project.
- Focus, contrast and dark mode checked on what changed.
- No install command ran without the user's yes.
