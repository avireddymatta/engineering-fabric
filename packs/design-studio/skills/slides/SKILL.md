---
name: slides
description: Persuasive HTML slide decks - pitch, sales, launch, keynote, all-hands - built from 15 deck strategies with emotion arcs, 25 layouts, 25 copywriting formulas (PAS, AIDA, FAB) and Chart.js charts, with an offline BM25 slide search, a token-based generator and a token validator. Type /slides create <topic> [slide count] when you want a browser-based deck that has to convince an audience. For PowerPoint files or status and engineering decks, use business-docs instead.
disable-model-invocation: true
argument-hint: "create [topic] [slide-count]"
license: MIT
---

# Slides: persuasive HTML decks

For decks meant to convince (investors, buyers, a launch audience). A status report, engineering review or decision deck states facts plainly and follows the `business-docs` skill; a `.pptx` file uses the official PowerPoint skill.

The first word of the argument picks the playbook: `create` loads `references/create.md`. With no argument, ask what the deck is for, for whom, and how many slides, with a recommended default for each.

## Knowledge

| topic | file |
|---|---|
| step-by-step creation workflow | `references/create.md` |
| deck structures and emotion arcs by context (pitch, QBR, board, all-hands) | `references/slide-strategies.md` |
| 25 layouts with CSS | `references/layout-patterns.md` |
| copy formulas (AIDA, PAS, FAB and more) | `references/copywriting-formulas.md` |
| base HTML: navigation, progress bar, Chart.js | `references/html-template.md` |

## Engine (housed in the sibling `design-system` folder)

All offline, Python 3 standard library. Paths are relative to this skill's folder; run with the project root as working directory.

```bash
python ../design-system/scripts/search-slides.py "investor pitch"                 # strategy, layout, copy or chart, auto-detected
python ../design-system/scripts/search-slides.py "problem agitation" -d copy        # domains: strategy, layout, copy, chart
python ../design-system/scripts/search-slides.py "problem slide" --context --position 2 --total 9
python ../design-system/scripts/generate-slide.py --json <deck.json> --output <path/deck.html>
python ../design-system/scripts/html-token-validator.py --type slides <path/deck.html>
```

- `--context` adds layout, type scale, colour treatment and background for a slide's position in the arc.
- `generate-slide.py` builds a pitch-style deck from a JSON file shaped `{"title": "...", "slides": [{"type": "title", ...}]}` (types: `title`, `problem`, `solution`, `metrics`, `traction`, `chart`, `testimonial`, `cta`, `closing`). Pass `--output`; without it the deck goes to the assets/designs/slides folder of the project. Replacing an existing file needs `--force` and the user's yes. Its built-in fonts (Space Grotesk, Inter, JetBrains Mono, from Google Fonts) are defaults to replace with the brand's. `--demo` writes a sample deck with placeholder company content; do not ship it.
- The deck links `./assets/design-tokens.css` in the project. Create it with the `design-system` skill first, or the deck renders unstyled.
- A slide animation stylesheet named by older docs (`./assets/css/slide-animations.css`) is not shipped; animations come from the template's own CSS.

## Rules for every deck

1. One idea per slide; the headline states the point, not the topic.
2. Numbers carry their unit and period; every chart has a title that says what it shows and a labelled axis or direct labels.
3. Charts via Chart.js (from a CDN; the deck needs network when opened, or bundle the file for offline use).
4. Keyboard arrows, click and a progress bar for navigation.
5. Colours and fonts through CSS variables (`var(--color-primary)`), never raw values in slide markup.
6. Contrast and type size follow the `design-studio` house rules; projected text 24 px or larger.
7. Claims are the user's: never invent metrics, testimonials or customer names. Placeholders are marked as placeholders.
8. Print rules reset the on-screen scaling and offsets and put one slide on each page.

## Done means

- Strategy named, slide list with one-line purpose each, deck file path given.
- Token validator run, result reported; every number traced to a source the owner gave.
