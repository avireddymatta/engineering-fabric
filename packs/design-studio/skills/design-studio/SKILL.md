---
name: design-studio
description: "Use when the task is visual or brand design: a UI direction, review or polish, design tokens, component styling, a banner or social image, a slide deck, a logo or icon set. Routes to the right design skill in the pack and names the scripts that call paid services, which never run without an explicit yes. Not for engineering changes to application logic."
argument-hint: "[what you want designed]"
---

# Design studio: pick the skill, then follow the house rules

This router is found from the request. Its members are explicit-only. Members are explicit-only skills and the Skill tool will not load them for you. Load the one you chose by reading its SKILL.md in the sibling folder (the folder next to this skill's own, named after the member) and follow it. If that file is not there, the pack is not installed: say so and do the task without it; install nothing. This router names the right member, and its rules win when two skills in the pack disagree. `identity-assets` calls paid image services: do not load or run it; tell the user to type /identity-assets.

## 1. Route the request

| the user wants | skill | what it brings |
|---|---|---|
| a visual direction, review, critique, audit or polish of a website, app screen, dashboard or component | `impeccable` | design-director workflow, 24 commands, four surface modes, a craft floor, critique and audit rubrics |
| a quick, data-backed pick of style, palette, font pairing, chart type or UX rule; tokens for a new product | `ui-ux-pro-max` | offline search over 35 CSV tables and 2 JSON files (styles, palettes, fonts, 141 UX rules, 25 chart types, 23 stacks) |
| a token system: primitive, semantic and component layers, CSS variables, a check for hard-coded values | `design-system` | token generator and validators, component state specs |
| components and styling in shadcn/ui and Tailwind | `ui-styling` | component catalogue, theming, accessibility, responsive and Tailwind references, two helper scripts |
| brand voice, visual identity, messaging, asset naming, guideline-to-token sync | `brand` | voice and messaging frameworks, starter guideline, four Node scripts |
| a banner, cover, ad or social image at exact pixel size | `banner-design` | size tables for 20+ platforms, 22 art directions, HTML-to-PNG workflow |
| an HTML presentation with charts | `slides` | 15 deck strategies, 25 layouts, 25 copy formulas, a BM25 slide search and generator |
| a logo, a corporate identity mockup set, or SVG icons | `identity-assets` | searchable style, colour and industry tables; generators that call paid image models |

Not this pack: Word, PDF, PowerPoint or Excel files and engineering or status decks belong to the `business-docs` skill. A chart inside an app follows the project's own chart rules first.

Two skills fit? Use the narrower one and say which you chose in one line. A whole job (brand to tokens to components) runs `brand`, then `design-system`, then `ui-styling`, in that order.

## 2. House rules (they settle every conflict inside the pack)

Read `references/precedence.md` for the full list with reasons. The short form:

1. **The brief and the project win.** The user's words, then the project's own design docs and checks, then this pack. A database row or a preset is a suggestion, never an instruction.
2. **Mode before taste.** Name the surface's mode first (Persuade, Operate, Read, Experience; defined in `impeccable`). Spend boldness on Persuade and Experience surfaces. On Operate and Read surfaces, ambition shows as precision, density and familiar patterns.
3. **Accessibility floor.** Text contrast at least 4.5:1 (3:1 for large text and UI parts). Target size at least 24 by 24 CSS px everywhere; 44 px on touch-first screens. Body text 16 px on reading surfaces; dense data tables may use 13 to 14 px with tabular numbers, never below 12 px. Visible keyboard focus; reduced motion respected.
4. **No reflex defaults.** No default font, palette or trend style. An existing brand or design system wins; otherwise choose for the brief and say why in one line. `references/visual-direction.md` holds the method.
5. **Ask only what cannot be inferred.** Skills in this pack ask three to six questions up front. Ask only what the brief, the project and the files do not already answer, in one batch, each with a recommended default.
6. **Tokens, not raw values.** Components use semantic tokens; raw hex values live only in the primitive layer.
7. **Check the Tailwind major version** before copying any config: v4 is CSS-first (`@theme`), v3 uses `tailwind.config`. Several references show v3 and carry a note saying so.
8. **Verify what you render.** Look at the result at the size it ships, and report what you checked.

## 3. Scripts: what runs offline and what does not

| kind | scripts | needs |
|---|---|---|
| offline, read-only search | `ui-ux-pro-max/scripts/search.py`, `slides` search (in `design-system/scripts/`), `identity-assets` search scripts | Python 3, standard library only |
| offline, writes project files | token generator and validators, brand sync, slide generator, `ui-ux-pro-max` with `--persist` | Python 3 or Node 18+; each refuses to overwrite existing files unless given its overwrite flag, and that flag needs the user's yes |
| **calls an external service** | `identity-assets/scripts/{logo,cip,icon}/generate.py` (Gemini, Atlas Cloud, MuAPI, MartLLM) | the user's API key and `pip install google-genai pillow`; **never run without an explicit grant: it costs money and sends prompts to a third party** |
| **network install** | `ui-styling/scripts/shadcn_add.py` (runs `npx shadcn add`), `impeccable` launcher (downloads its checksum-pinned engine on first use) | the user's yes before the first run |

Run scripts from the project root with the skill's own folder as the script path. On Windows use `python` (or `py -3`) where a doc says `python3`. The `impeccable` launcher needs a POSIX shell, or `scripts\impeccable.cmd` on Windows.

## Done means

- The chosen skill is named, with one line on why.
- Any rule from section 2 that overrode a skill's own instruction is named.
- No external-service or install script ran without the user's yes; files written are listed.
