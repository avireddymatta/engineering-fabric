# Sources: brand

| upstream path | commit | license | what was taken | what was changed and why |
|---|---|---|---|---|
| `nextlevelbuilder-ui-ux-pro-max / .claude/skills/brand/` (installed copy identical) | 8509e35047841af7ea840330e6b583047bdbb724 | MIT, Copyright (c) 2024 Next Level Builder; `LICENSE-MIT.txt` | everything: 4 Node scripts and 2 test files, 11 references, `templates/brand-guidelines-starter.md` | frontmatter: description rewritten, explicit-only, `argument-hint` corrected (it offered `review` and `create` subcommands that do not exist; only `update` does), `license` added. Body: one "Pack rules first" paragraph added (starter font and palette are examples, questions only when needed, stale image-model names in `asset-organization.md`); project file paths written as `./assets/...` and overwrite-flag advice reworded to need the user's yes. Everything else verbatim |

Scripts were read in part, not run. `sync-brand-to-tokens.cjs` writes `./assets/design-tokens.json` and `.css` and calls the sibling `../design-system/scripts/generate-tokens.cjs` through `execFileSync`; it refuses when tokens already exist unless forced. No network calls or environment variables found.

## Validation 2026-12-20

Syntax, whole design-studio pack: 12 of 12 Node scripts pass `node --check`; 66 of 66 Python files compile (`compile()` without writing bytecode, Python 3.14.7); no CRLF in any script. Runs used a throwaway copy of the pack, so nothing was written to the pack. On a scratch project whose `docs/brand-guidelines.md` is this skill's `references/brand-guideline-template.md`: `inject-brand-context.cjs --json` printed the context JSON, exit 0; `sync-brand-to-tokens.cjs --dry-run` reported what it would write and "Dry run - no files changed", exit 0, and the project folder held only the guidelines file afterwards; `extract-colors.cjs --palette` printed the palette header. Without a project, the scripts exit 1 naming the missing `docs/brand-guidelines.md`, as `SKILL.md` says (paths are relative to the working directory). None has a `--help` option. Python tests need pytest (not installed); not run.
