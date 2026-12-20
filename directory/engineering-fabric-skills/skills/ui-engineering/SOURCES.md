# Sources: ui-engineering

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

All text is restated except the files listed under "Copied verbatim".

## Copied verbatim

| file | from | commit | license |
|---|---|---|---|
| `scripts/audit-a11y.sh` | addyosmani-agent-skills `skills/accessibility-engineering/scripts/audit-a11y.sh` (byte-identical, hash checked on copy) | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT, notice in `scripts/LICENSE-addyosmani` |
| `scripts/LICENSE-addyosmani` | addyosmani-agent-skills `LICENSE` | same | MIT |

## Restated

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/frontend-ui-engineering/SKILL.md` | 6d9652ef3c1d | MIT | ideas: verify with the project's own commands, never install a tool to check; every state handled; semantic tokens, spacing scale; colour never the only signal; state-location ladder; composition; APG patterns for composite widgets | CORRECTED "WCAG 2.1 AA" (line 180) to 2.2 AA. DROPPED "components over 200 lines: split", "skeletons not spinners" and "subtle or no shadows" as universal rules (they conflict with products that have their own design language); DROPPED the fixed four breakpoints (the product's supported widths decide); DROPPED "avoid the AI aesthetic" palette rules to the design pack. "Don't skip heading levels" kept only as W3C advice |
| addyosmani-agent-skills `skills/accessibility-engineering/SKILL.md` (script only) | same | MIT | the audit script and its rule: refuse a total when an engine fails | ADDED the warning that it fetches packages with `npx` and the condition under which to run it |
| affaan-m-ecc `skills/frontend-a11y/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas: label pairing, error linking, `aria-invalid`, icon-button names, decorative images hidden, no positive tab index, no `aria-hidden` on focusable elements, reduced motion | CORRECTED: its combobox example lacks the active-descendant wiring of the APG pattern (replaced by "follow the APG pattern"); `role="status"` with `aria-live="assertive"` (conflicting); every field error as `role="alert"` (noisy; announce a summary). Heading-skip example presented as a requirement: restated as advice |
| affaan-m-ecc `skills/vite-patterns/SKILL.md` | same | MIT | ideas: `VITE_` prefix not a security boundary; `loadEnv` empty-prefix trap; build does not type-check; `vite preview` not a production server; `server.host` for containers; stale chunks after deploy | CORRECTED version attribution: "Vite 8+" header with "Rolldown (v7+)" and `build.rolldownOptions` presented generally; Rolldown is Vite 8's bundler (vite.dev announcement, 12 March 2026). CORRECTED the alias snippet (`.pathname` breaks on Windows paths). ADDED `allowedHosts` from the Vite docs |
| affaan-m-ecc `skills/react-performance/SKILL.md` and `skills/react-patterns/SKILL.md` | same | MIT | ideas: performance priority ladder (waterfalls, bundle, then re-renders); do not roll your own fetch hooks for shared data; derive in render | CORRECTED "React Compiler (RFC, in canary)" to stable 1.0 (react.dev, 7 October 2025); DROPPED FID (replaced by INP in 2024); DROPPED the `useLatest` pattern that writes a ref during render; DROPPED Next.js-only sections and micro-optimisations; ADDED React 19 APIs (`use`, `useActionState`, `useOptimistic`, ref as prop) from the React 19 post |
| affaan-m-ecc `skills/frontend-patterns/SKILL.md` | same | MIT | nothing kept | its hand-rolled `useQuery` contradicts the "use the data layer" rule; card verdict REMOVE |
| claude-plugins-official frontend-design `skills/frontend-design/SKILL.md` (official plugin) | 73e22af437e0d09b6534854ac0f3d4884dd9d9a3 | Apache-2.0 | UX-writing ideas: name things by what people control; a control says what it does; the same verb through the flow ("Publish" then "Published"); errors give direction and do not apologise; structure is information; quality floor (responsive, focus, reduced motion) | aesthetic direction, typography pairing and the "signature element" process left to the design pack, original to this project |
| nextlevelbuilder-ui-ux-pro-max (via card `uiux.md`) | 8509e35047841af7ea840330e6b583047bdbb724 | MIT | ideas: three token layers; unsaved-changes guard; tabular numerals; status colours fail contrast on white | CORRECTED its v3 Tailwind integration to v4 `@theme`; the warning-colour contrast failure turned into a general rule |
| Nielsen Norman Group, ten usability heuristics; W3C WCAG 2.2 | public guidance, not pinned | public | `references/usability-heuristics.md`: restated in our own words, no text copied | written independently from public guidance |

## External facts, verified 2026-12-20 (primary source opened)

- WCAG 2.2 new criteria, their levels, 4.1.1 removed, Recommendation date 5 October 2023: w3.org/WAI/standards-guidelines/wcag/new-in-22/.
- Skipping heading ranks is advice ("should be avoided where possible"): w3.org/WAI/tutorials/page-structure/headings/.
- React 19 release date and APIs, `forwardRef` future deprecation: react.dev/blog/2024/12/05/react-19.
- React Compiler 1.0 stable, React 17+, memoisation guidance: react.dev/blog/2025/10/07/react-compiler-1.
- Vite 8 release date, Rolldown and Oxc, compatibility layer: vite.dev/blog/announcing-vite8.
- `server.allowedHosts` and `server.host`: vite.dev/config/server-options.
- Tailwind v4 `@theme`, namespaces, CSS variables, `:root` distinction, `initial` reset: tailwindcss.com/docs/theme.

## Stated with "verify against current docs"

- (Target-size exceptions and large-text pixel equivalents: verified 2026-12-20, see Validation below.) `useEffectEvent` availability per React version; Vite 8 native key names; Core Web Vitals thresholds (carried from the `testing` skill's browser reference, not re-opened here); the 44-pixel comfortable touch size (platform guidelines).
- The audit script's pinned engine versions (4.13.0, 9.1.1): both exist on the npm registry, checked 2026-12-20; newer majors exist (pa11y 10.0.0, axe CLI 4.14.1 at that date) and were not adopted.

## Claims about agent-harness behaviour

None made in this skill.

## Validation 2026-12-20

Script `scripts/audit-a11y.sh`: `bash -n` OK, LF line endings. Not run against a page: it fetches two npm packages through `npx`, which this pass did not allow. Its no-network branches were run: no arguments and an unknown mode print usage and exit 1. Flags and exit codes were checked against the tools' own documentation: pa11y exits 0 clean, 1 on a technical fault, 2 when the page has errors, and `--reporter json` writes a JSON array (pa11y README); `@axe-core/cli` takes `--dir` and `--save`, and exits non-zero on violations only with `--exit` (axe-core-npm `packages/cli/README.md`). Both pinned versions exist on the npm registry (checked 2026-12-20). **Defect fixed:** file mode passed a relative path, but pa11y documents local files as absolute paths only; the script now refuses a missing file (exit 1) and makes the path absolute (Windows form under Git Bash via `pwd -W`). The path conversion was run on a scratch file.

Claims re-checked against official pages (URLs are in the references): React 19 (date, `useActionState`, `use`, `ref` as a prop, metadata hoisting, `useFormStatus`), React Compiler 1.0, Vite 8 (date, Rolldown and Oxc, compatibility layer), Vite `server.host` and `server.allowedHosts`, `VITE_` exposure, `loadEnv` empty prefix, no type-check in `vite build`, `vite preview` not for production, Tailwind v4 `@theme` namespaces, `:root`, `--color-*: initial`, emitted variables; WCAG 2.2 date and new criteria, 2.5.8 exceptions, 1.4.3 large text, 3.3.8; W3C headings tutorial; MDN live regions; Core Web Vitals. Counted as 24 claims: 21 verified, 3 corrected (large bold text is about 18.5 px, not 18.66; 3.3.8 wording made W3C's "reduces the burden"; live regions: initial markup rather than "must exist"). One added: Tailwind emits only the variables in use unless `@theme static`. Still "verify": `useEffectEvent` availability, Vite 8 native key names, the 44-pixel comfortable touch size.
