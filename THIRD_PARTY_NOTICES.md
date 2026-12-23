# Third-party notices

Engineering Fabric's own text is Apache-2.0 (see `LICENSE`). Some folders contain material taken from other projects. Each such folder carries its own licence file, and `licenses/` holds a copy of every licence text used. The exact upstream commit for each source is pinned in `upstream/sources.json`. Per-skill detail (what was taken and what was changed) is in each skill's `SOURCES.md`.

## Material copied or adapted, with its licence

| Upstream | Licence | Where it is used | Licence text |
|---|---|---|---|
| addyosmani/agent-skills | MIT, Copyright (c) 2025 Addy Osmani | ideas restated across core skills; one script snippet copied (`packs/engineering-specialists/skills/docs-and-decisions/scripts`, `core/skills/ui-engineering/scripts`) | `licenses/MIT-addyosmani-agent-skills.txt` |
| affaan-m/ECC | MIT, Copyright (c) 2026 Affaan Mustafa | SQL examples in `database-change` | `licenses/MIT-affaan-m-ecc.txt` |
| qq15725/modern-screenshot | MIT, Copyright (c) 2021-present wxm | `scripts/modern-screenshot.umd.js` in the impeccable skill (byte-identical to npm 4.7.0 `dist/index.js`) | `licenses/MIT-modern-screenshot.txt` |
| phosphor-icons/core | MIT, Copyright (c) 2023 Phosphor Icons | icon name metadata only, in `ui-ux-pro-max/data` | `licenses/MIT-phosphor-icons-core.txt` |
| mattpocock/skills | MIT, Copyright (c) 2026 Matt Pocock | one shell template in `root-cause-debugging/scripts`; ideas | `licenses/MIT-mattpocock-skills.txt` |
| obra/superpowers | MIT, Copyright (c) 2025 Jesse Vincent | scripts in `delegate-and-gate` and `root-cause-debugging`; ideas | `licenses/MIT-obra-superpowers.txt` |
| nextlevelbuilder/ui-ux-pro-max-skill | MIT, Copyright (c) 2024 Next Level Builder | the design pack's `ui-ux-pro-max`, `ui-styling`, `banner-design`, `brand`, `design-system`, `identity-assets`, `slides` skills and their data files (the Google Fonts catalogue is not shipped) | `licenses/MIT-nextlevelbuilder-ui-ux-pro-max.txt` |
| pbakaus/impeccable | Apache-2.0, with its own NOTICE | the `impeccable` skill in the design pack (modified; the change notice is in its `SKILL.md`) | `licenses/Apache-2.0-pbakaus-impeccable.txt`, `licenses/NOTICE-pbakaus-impeccable.md` |
| JuliusBrussee/caveman | Apache-2.0 with NOTICE (MIT text for versions before 3.0) | ideas restated in the communication pack; nothing copied verbatim | `licenses/Apache-2.0-juliusbrussee-caveman.txt`, `licenses/MIT-juliusbrussee-caveman-pre-3.0.txt`, `licenses/NOTICE-juliusbrussee-caveman.txt` |

## Ideas only, nothing copied

MIT: DietrichGebert/ponytail, colbymchenry/codegraph and the Understand Anything project (knowifylab). Apache-2.0: dbt-labs agent skills, mmccalla's coding-agent skill library. These informed the design; no text or code was taken, so no licence text ships for them.

## Deliberately excluded

| Upstream | Why |
|---|---|
| a repository whose README says MIT but which ships no licence file (the "karpathy skills" collection) | no licence text to rely on: ideas only, nothing copied |
| Anthropic's `doc-coauthoring` skill | no licence file in the source: not used, not read for wording |
| a skills repository licensed under Commons Clause plus MIT (borghei) | the Commons Clause restricts selling; ideas only, nothing copied |

## Held back

See `docs/FUTURE-ADDITIONS.md`: the eight ECC domain modules (licence inconsistent upstream) and the Google Fonts catalogue (no clear redistribution terms) are not shipped. Nothing with an unresolved licence is distributed.

This file is a good-faith inventory, not legal advice.
