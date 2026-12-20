# Sources: ui-styling

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `nextlevelbuilder-ui-ux-pro-max / .claude/skills/ui-styling/` (installed copy identical) | 8509e35047841af7ea840330e6b583047bdbb724 | MIT, Copyright (c) 2024 Next Level Builder; `LICENSE-MIT.txt`. The upstream folder also ships `LICENSE.txt` (Apache-2.0 text, kept as shipped) | `scripts/shadcn_add.py`, `scripts/tailwind_config_gen.py`, `scripts/requirements.txt`, `scripts/tests/` (2 test files and their requirements), six references | `SKILL.md` rewritten (336 to about 70 lines), explicit-only. **Dropped:** the "canvas" poster feature (`references/canvas-design-system.md` and `canvas-fonts/`, 81 font files, about 5 MB): it duplicates Anthropic's canvas-design skill available on the user's account, and its rules ("90% visual, 10% text", thin fonts) contradict interface work. Recoverable from the upstream repository at the pinned commit. **Dropped** dev artefacts `scripts/.coverage` and `scripts/tests/coverage-ui.json`. Library notes added to `references/shadcn-theming.md` (Tailwind v3 style) and `references/shadcn-components.md` (`useToast` deprecated, Sonner current; data table is basic). `tailwind_config_gen.py` labelled v3-only |

Scripts were read, not run. `shadcn_add.py` runs `npx shadcn@<version> add` (npm registry access, writes into the project); it supports `--dry-run` and sanitises names for cmd.exe. `tailwind_config_gen.py` writes a `tailwind.config.*` and refuses when one exists.

## Validation 2026-12-20

Syntax, whole design-studio pack: 12 of 12 Node scripts pass `node --check`; 66 of 66 Python files compile (`compile()` without writing bytecode, Python 3.14.7); no CRLF in any script. Runs used a throwaway copy of the pack, so nothing was written to the pack. `shadcn_add.py --help` and `tailwind_config_gen.py --help` printed usage, exit 0. `shadcn_add.py` was not run further (it fetches from the npm registry). Tests need pytest (not installed); not run.
