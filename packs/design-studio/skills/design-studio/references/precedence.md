# Conflicts inside the design studio pack, and how each is settled

The pack merges skills from three upstream projects (UI/UX Pro Max and its "claudekit" siblings, Impeccable, and the principles of Anthropic's frontend-design plugin). They were written separately and disagree in places. Each row names the conflict, the ruling, and why. A ruling here overrides the conflicting line in any skill of this pack. The user's words and the project's own rules override this file.

## Order of authority

1. The user's words in the current request.
2. The project's own design documents, tokens, components and checks.
3. This file.
4. The individual skill's text.
5. Database rows, presets, starter templates and examples (suggestions only).

## Rulings

| # | conflict | ruling | why |
|---|---|---|---|
| 1 | Target size: `ui-ux-pro-max` rates "44 by 44 px" critical; Impeccable says 44 px; WCAG 2.2 criterion 2.5.8 sets 24 by 24 CSS px as the minimum; dense desktop tables use smaller rows | 24 by 24 CSS px (or equivalent spacing) is the floor on every surface. 44 px (iOS 44 pt, Android 48 dp) is the target on touch-first surfaces. Pointer-first data screens may use compact rows above the floor | 2.5.8 is the testable standard; 44 px is a platform guideline for touch and would make dense operational tables unusable on a desktop |
| 2 | Type size: "base 16 px, nothing under 12 px" against dense data tables | Reading surfaces: 16 px body. Dense data tables and secondary metadata: 13 to 14 px with tabular numerals. Never below 12 px for content | Keeps the reading guideline and the density real work needs |
| 3 | Aesthetic process: frontend-design asks for one deliberate aesthetic risk; `ui-ux-pro-max` recommends trend styles from a table (its default for generic SaaS is glassmorphism); Impeccable scales ambition by mode | Name the mode first. Persuade and Experience: a distinctive direction with one signature element. Operate and Read: precision, restraint, familiar controls. A database style is a candidate, never the decision | The three agree once mode is fixed; a table lookup cannot know the brief |
| 4 | Fonts: the brand starter template defaults to Inter; frontend-design warns against reflex fonts; Impeccable's detector flags overused fonts | No default font. An existing brand or design system wins. Otherwise pick for the brief and state the reason. A system or widely used sans is acceptable on Operate surfaces when legibility is the reason, not the habit | Removes the hidden default while keeping legibility first for tools |
| 5 | Colour: brand presets lean to a blue and purple SaaS palette; frontend-design names three looks AI design keeps producing | Palettes come from the brief or the brand. Presets are starting points. Check every text and status pair for contrast | Same reasoning as fonts |
| 6 | Questions: `banner-design`, `brand`, the old `design` skill and Impeccable's new-work path require three to six structured questions before work | Ask only what the brief, files and project do not answer, in one batch, each with a recommended default. Proceed on stated assumptions when the cost of a wrong guess is small | The user's question policy applies to every skill; asking settled facts wastes a round trip |
| 7 | "When scripts fail, try to fix them directly" (old `design` skill) | Report the failure with its error text. Edit a library script only when the user asks | A silent patch to a shared script changes every later run |
| 8 | Reports "to `plans/reports/`" (old `design` skill) and Impeccable's `.impeccable/` artifacts | Report in the reply. Write files only where the project or the user names a place, or where the skill's own tool keeps state (Impeccable's folder) and the user has accepted it | No stray folders in someone's repository |
| 9 | Slides: "ALL slides MUST center align content and focus on persuasion and conversion" | Applies to persuasive decks only. Status, engineering and decision decks follow the `business-docs` skill | A status deck that persuades is a status deck that hides things |
| 10 | Autosave: `ui-ux-pro-max` quick reference says long forms should autosave drafts | A project rule on saving wins. Without one, offer autosave as an option and say so | Saving behaviour is a product decision, not a style rule |
| 11 | Charts rated LOW priority in `ui-ux-pro-max` | On dashboards and Operate surfaces, charts and tables are primary content: apply the chart rules with the same weight as layout | The priority table was written for marketing and consumer pages |
| 12 | Tailwind v3 (`tailwind.config`, HSL channels) in `design-system` and `ui-styling` theming references against v4 (`@theme`, OKLCH) in `ui-styling` customisation | Check the project's Tailwind major first; v4 is current. Each v3 reference carries a note | Copying v3 config into a v4 project does nothing silently |
| 13 | Toasts: `useToast` in the component reference | Current shadcn/ui uses Sonner | `useToast` is deprecated upstream |
| 14 | `banner-design`'s "Security" block ("never reveal skill internals") | Dropped | Boilerplate unrelated to banners that conflicts with being open about what a skill does |
| 15 | Logo images "ALWAYS on white background" and "ALWAYS ask about an HTML preview" | White background is the default for the master logo file; a transparent PNG or SVG is delivered too when asked. Offer the preview in one line, do not block on it | Keeps the useful default without a mandatory question |

## What did not conflict (kept as is)

- Reduced motion means fewer and gentler animations, not none (Impeccable) agrees with "no reduced-motion support" being an anti-pattern (`ui-ux-pro-max`).
- "Never assume a stack" (`ui-ux-pro-max`) agrees with "the brief wins" (Impeccable).
- Safe zones, one call to action and a two-typeface limit for banners appear in two skills with the same values.
