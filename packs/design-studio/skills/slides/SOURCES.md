# Sources: slides

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `nextlevelbuilder-ui-ux-pro-max / .claude/skills/slides/` (installed copy identical) | 8509e35047841af7ea840330e6b583047bdbb724 | MIT, Copyright (c) 2024 Next Level Builder; `LICENSE-MIT.txt` | `references/layout-patterns.md`, `html-template.md`, `copywriting-formulas.md`, `slide-strategies.md` verbatim | `SKILL.md` rewritten; `references/create.md` rewritten: upstream was a stub that pointed back at the slides skill itself (circular, no workflow) |
| `.../design-system/SKILL.md` section "Slide System" | 8509e35047841af7ea840330e6b583047bdbb724 | MIT | the contextual decision flow, search commands, slide requirements, the sparkline idea | moved here as the slides workflow. "ALL slides MUST center align and focus on persuasion/conversion" scoped to persuasive decks (pack ruling 9). Added: always pass `--output` to the generator (its default path depends on install depth), replace its hard-coded fonts, never ship `--demo` content, never invent metrics |
| `.../design/references/slides-*.md` and `slides.md` | 8509e35047841af7ea840330e6b583047bdbb724 | MIT | nothing | byte-identical duplicates of this folder's references (checked by hash); dropped |

The engine (search, generator, validator, 8 CSV tables) stays in `../design-system/` as upstream ships it.