---
name: ui-ux-pro-max
description: Offline UI/UX design intelligence. Searches local databases (80 styles, 194 product palettes and reasoning profiles, 74 font pairings, 1,934 Google Fonts, 141 UX rules, 105 icons, 20 motion presets, 25 chart types, 23 stacks) to recommend a design system, a palette, a font pairing, a chart type or a UX rule, and can export tokens. Type /ui-ux-pro-max when you want a data-backed pick for a new page or product, or a specific UX, accessibility, chart or stack rule looked up.
disable-model-invocation: true
argument-hint: "[product or concern] [--domain x | --stack y | --design-system]"
license: MIT
---

# UI/UX Pro Max: look it up, then decide

A deterministic BM25 search over local CSV files plus a rule engine. No network, no model calls, Python 3 standard library only. Results are recommendations: the brief, the project's own design rules and the `design-studio` skill's house rules win over any row.

The full upstream instructions, including every flag and example, are in `references/full-workflow.md`. Read it when a flag below is not enough.

## 1. Choose the smallest search that fits

| the need | command (run from this skill's folder, or give the script's absolute path) |
|---|---|
| a coherent direction for a new product or page | `python scripts/search.py "<product> <industry> <2-3 keywords>" --design-system -p "Name"` |
| one concern (a colour, a font pairing, a UX rule, a chart type, an icon) | `python scripts/search.py "<2-5 words>" --domain <domain>` |
| implementation guidance for a known stack | `python scripts/search.py "<2-5 words>" --stack <stack>` |

Domains: `style`, `color`, `typography`, `product`, `ux`, `chart`, `landing`, `icons`, `gsap`, `react`, `web`. Stacks: `react`, `nextjs`, `vue`, `svelte`, `astro`, `nuxtjs`, `nuxt-ui`, `angular`, `laravel`, `swiftui`, `react-native`, `flutter`, `jetpack-compose`, `html-tailwind`, `shadcn`, `threejs`, `javafx`, `wpf`, `winui`, `avalonia`, `uno`, `uwp`, `pyside6-qss`.

If `python` is not found, try `py -3` (Windows) or `python3`.

## 2. Query rules

- One dominant intent, two to five meaningful words, one constraint (product, platform or interaction).
- Detect the stack from the project's manifest files. **Never assume a stack.**
- Check the returned domain and the top row actually fit the product and platform before using them.
- Empty or off-topic result: retry once with a narrower phrase or an explicit `--domain`. Still nothing: say "no database match" and label any guidance as general fallback. **Never present a zero-result search as data.**
- Accessibility: search one observable outcome at a time (`"error summary validation" --domain ux`), then the component, then the stack.
- Right-to-left interfaces: add `--rtl` to `style` and `product` searches and respect the returned `rtl_level`.
- Do not put private project data into queries or persisted files.

## 3. Optional dials and outputs

- `--variance`, `--motion`, `--density` (1 to 10) tune the design-system output. Use `--density 7` or higher for dashboards, admin and operations tools: it selects an app-shell layout and excludes blur-heavy styles.
- `--tokens dtcg` or `--tokens css` (with `--design-system`) prints machine-readable tokens.
- `-f markdown` or `--json` change the output format.

## 4. Writing files (only when asked)

`--persist --output-dir "<project root>"` writes `design-system/<slug>/MASTER.md` (plus `pages/<page>.md` with `--page`, `preview.html` with `--preview`, `tokens.*` with `--tokens`). Without `--output-dir` it writes under the current directory. If `MASTER.md` exists, read it first: the tool skips it, and the overwrite flag replaces it. **Overwriting needs the user's explicit yes.** When building a page later, read `MASTER.md`, then the page override if one exists.

## 5. How to use what comes back

- The database leans toward consumer and marketing products. For tools and dashboards, prefer the data-dense, real-time monitoring, drill-down and design-system styles (Fluent 2, Polaris, Spectrum, Material 3) over trend styles, and say so.
- Apply the `design-studio` house rules on target size, type size and charts: they replace this skill's priority table where the two differ.
- Before delivering app UI: `references/quick-reference.md` sections 1 to 3 (critical and high rules) for web and desktop; `references/pro-rules.md` pre-delivery checklist for native and mobile app UI.

## Files

| path | what |
|---|---|
| `scripts/search.py`, `scripts/core.py` | the search command and its BM25 engine |
| `scripts/design_system.py`, `scripts/reasoning_contract.py` | design-system composer and its decision rules |
| `scripts/preview.py` | writes the static `preview.html` |
| `data/`, `data/stacks/` | 35 CSV tables and 2 JSON files, verbatim from upstream (the Google Fonts catalogue is not shipped) |
| `references/quick-reference.md` | every UX rule by category |
| `references/pro-rules.md` | native and mobile app pre-delivery checklist |
| `LICENSE-MIT.txt` | upstream MIT licence, kept with these files |
