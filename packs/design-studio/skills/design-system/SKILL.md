---
name: design-system
description: Design tokens done in three layers (primitive, semantic, component), compiled to CSS variables, with a validator that finds hard-coded colours and sizes in code and component state specs (default, hover, active, focus, disabled, loading). Also houses the slide engine the slides skill calls. Type /design-system when you want to create or audit a token set, map tokens into Tailwind, or specify a component's states.
disable-model-invocation: true
argument-hint: "[tokens | validate | component name]"
license: MIT
---

# Design system: tokens in three layers

```
Primitive  --color-blue-600: #2563eb;          raw values, named by what they are
Semantic   --color-primary: var(--color-blue-600);   named by purpose; themes swap here
Component  --button-bg: var(--color-primary);  per-component hooks
```

Components reference semantic or component tokens only. Raw values live only in the primitive layer. Never rely on colour alone to carry meaning.

## 1. Start or audit a token set

1. Look for existing tokens first (CSS variables, a Tailwind `@theme` block, a tokens JSON). Extend what exists; do not start a parallel set.
2. New set: copy `templates/design-tokens-starter.json` into the project and edit it. Layer rules: `references/token-architecture.md`, `references/primitive-tokens.md`, `references/semantic-tokens.md`, `references/component-tokens.md`.
3. Compile to CSS variables (writes only the output file you name; replacing an existing one needs `--force` and the user's yes):

   ```bash
   node scripts/generate-tokens.cjs --config <tokens.json> -o <tokens.css>
   ```

4. Find hard-coded values in source:

   ```bash
   node scripts/validate-tokens.cjs --dir src/
   ```

   It only reports: `--fix` changes no file, so make the replacements yourself.
5. HTML assets (slides, infographics): `python scripts/html-token-validator.py <file.html>`.

Script paths are relative to this skill's folder; run them with the project root as the working directory, because they read and write project files.

## 2. Map tokens into Tailwind

Check the project's Tailwind major version first.

- **v4 (current):** CSS-first. Declare tokens in CSS and expose them with `@theme` (or `@theme inline` when the value is a `var()`). No config file needed. See `../ui-styling/references/tailwind-customization.md`.
- **v3:** `references/tailwind-integration.md` (it carries a note: it is v3 only).

## 3. Specify component states

`references/states-and-variants.md` and `references/component-specs.md`. State priority when several apply: disabled, then loading, then active, then focus, then hover, then default. Every interactive state needs a visible focus style. Table density in the spec: compact 40 px, default 48 px, comfortable 56 px rows; numbers right-aligned with tabular figures.

| property | default | hover | active | disabled |
|---|---|---|---|---|
| background | primary | primary-dark | primary-darker | muted |
| text | on-primary | on-primary | on-primary | muted-foreground |
| border | none | none | none | muted-border |

## 4. Rules that come from the pack

- The `design-studio` house rules decide conflicts (contrast, target size, fonts, Tailwind version).
- Status colours (warning, success) are backgrounds or icons with their own foreground token; as text on white most fail 4.5:1. Check every pair.
- Prefer OKLCH or full colour values in v4 projects; the HSL-channel style in older references is a v3 convention.
- Do not mix RGB-channel and HSL-channel values in one set.

## 5. The slide engine lives here

`scripts/search-slides.py`, `scripts/slide_search_core.py`, `scripts/generate-slide.py`, `scripts/fetch-background.py`, `scripts/slide-token-validator.py` and `data/slide-*.csv` (8 tables) belong to the `slides` skill. They stay in this folder because their tests and relative paths expect it. Use them through `slides`.

## Files

| path | what |
|---|---|
| `scripts/generate-tokens.cjs` | JSON tokens to CSS variables (Node 18+) |
| `scripts/validate-tokens.cjs` | finds hard-coded values in source |
| `scripts/embed-tokens.cjs` | prints the tokens CSS for inlining into a single HTML file |
| `scripts/html-token-validator.py` | checks HTML assets use `var()` tokens (Python 3) |
| `scripts/tests/` | upstream pytest suite |
| `templates/design-tokens-starter.json` | starter three-layer token file |
| `references/` | token layers, component specs, states, Tailwind v3 mapping |
| `LICENSE-MIT.txt` | upstream MIT licence |
