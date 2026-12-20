# Stack notes: React 19, Vite, Tailwind CSS v4

Read when the product uses one of these and the change touches a version-sensitive API. **Read the installed version from the lock file first**; every line below carries the version it applies to and the date it was checked. Anything not listed: "verify against current docs" (the `research-and-sources` skill).

## React

**Version line:** React 19 stable since 5 December 2024. Verified 2026-12-20 against https://react.dev/blog/2024/12/05/react-19 (date, `useActionState` tuple, `use` conditional and not for promises created in render, `ref` as a prop and the future `forwardRef` deprecation, metadata hoisting) and https://react.dev/reference/react-dom/hooks/useFormStatus (from `react-dom`, parent form only).

- **Actions.** Async functions in transitions handle pending state, errors and optimistic updates. `useActionState` returns `[state, action, isPending]`; `useOptimistic` shows the expected result during the request and reverts on failure; `<form action={fn}>` and `formAction` accept functions; `useFormStatus` (from `react-dom`) reads the parent form's pending state. If the product already uses a form library, follow the product; do not mix two form models in one screen.
- **`use`** reads a promise (suspending) or a context during render and may be called conditionally. It does not support a promise created during render: pass one in from a loader, cache or parent.
- **`ref` is a prop** for function components in 19. `forwardRef` still works; the React team says it will be deprecated and removed in a future version. New components take `ref` as a prop; do not churn existing ones without reason.
- **Document metadata.** `<title>`, `<meta>` and `<link>` rendered in any component are hoisted to `<head>`.

**React Compiler.** Version line: 1.0 stable since 7 October 2025, works with React 17 and later (React 17 and 18 need a minimum target and `react-compiler-runtime`). Verified 2026-12-20 against https://react.dev/blog/2025/10/07/react-compiler-1, including the memoisation guidance below. It memoises automatically **only when the build enables it**: check the build config for the compiler plugin before changing memoisation advice. With it enabled, new code relies on the compiler and uses `useMemo` and `useCallback` only where precise control is needed (for example a value used as an effect dependency); existing manual memoisation is left alone or removed only with testing, because removal can change compiled output. Without it, memoise only after a profiler shows a costly re-render.

**Habits that hold across versions.**
- Derive values during render; an effect that copies props into state is a bug source. Effects are for synchronising with something outside React (react.dev, "You Might Not Need an Effect").
- Fetch shared server data through the product's data layer (a query cache or router loaders), not `useEffect` plus `fetch` in each component: that loses caching, deduplication and race handling.
- Keep state as low as it can go: local, then lifted to the nearest common parent, then the URL for anything shareable (filters, tabs, pagination), then the server cache, then context for read-mostly values, then a global store for truly app-wide client state.
- List keys are stable ids, never array indexes for lists that reorder, insert or delete.
- Do not assign `ref.current` during render; use an effect, or `useEffectEvent` where your React version provides it (verify against current docs).

## Vite

**Version line:** Vite 8, released 12 March 2026, uses Rolldown as its single bundler and Oxc as its compiler, with a compatibility layer that converts existing `esbuild` and `rollupOptions` settings (verified 2026-12-20 against https://vite.dev/blog/announcing-vite8; the announcement does not name the replacement for `build.rollupOptions`). Vite 7 and earlier build with Rollup and transform and minify with esbuild.

- **Config keys depend on the major version.** On Vite 7 or earlier, use `build.rollupOptions` and esbuild options; Rolldown and Oxc key names do not apply there. On Vite 8, check the current docs for the native key names before writing new config. Never copy a config snippet without checking which major it was written for.
- **`VITE_` is not a security boundary.** Every `VITE_`-prefixed variable is inlined into the client bundle. Secrets never take that prefix. `loadEnv(mode, root, '')` with an empty prefix loads every variable into the config; never pass those into `define`. (Verified 2026-12-20 against https://vite.dev/guide/env-and-mode and https://vite.dev/config/; the `define` rule is this library's advice, not a Vite statement.)
- **`vite build` transpiles TypeScript without type-checking** (https://vite.dev/guide/features, verified 2026-12-20). The project's type-check command is a separate gate.
- **`vite preview` is not a production server.** It serves the build locally for a check (https://vite.dev/guide/cli, verified 2026-12-20).
- **Dev server on a network or a phone.** `server.host: true` listens on all addresses. `server.allowedHosts` limits which host names the server answers (default: `localhost`, `.localhost` subdomains and IP addresses; setting it to `true` opens it to DNS rebinding, verified 2026-12-20 against https://vite.dev/config/server-options). A "blocked request" on a custom host name means adding that name, not `true`.
- **Path aliases on Windows.** Build them with `fileURLToPath(new URL('./src', import.meta.url))`; `.pathname` yields a leading slash before the drive letter and percent-encodes spaces.
- **After a deploy,** old tabs can request chunk files that no longer exist; handle the dynamic-import failure (reload once) rather than showing a blank screen.

## Tailwind CSS

**Version line:** Tailwind CSS v4 is configured in CSS. The `@theme` lines below were verified 2026-12-20 against https://tailwindcss.com/docs/theme.

- `@import "tailwindcss";` then `@theme { --color-brand-600: ...; }`. A variable in a theme namespace (`--color-*`, `--font-*`, `--spacing-*`, `--breakpoint-*`) creates the matching utilities and is emitted as a CSS variable usable in arbitrary values and inline styles. By default only the variables in use are emitted; `@theme static` emits all of them.
- Use `@theme` for tokens that should have utilities and `:root` for variables that should not.
- `--color-*: initial;` inside `@theme` removes the default palette so only the product's tokens exist; that is how a product enforces "tokens only".
- A `tailwind.config.js` with `theme.extend`, `@tailwind base` and HSL channel variables is the v3 shape. Do not add v3 configuration to a v4 project; for migration, read the official upgrade guide.
- Class names must appear whole in source; building them by string concatenation (`'bg-' + color`) hides them from the scanner.

## Errors corrected from the sources

- A Vite skill presented Rolldown-era keys (`build.rolldownOptions`, `minify: 'oxc'`) as general and also said "Rolldown (v7+)"; Rolldown became the bundler in Vite 8 (above).
- A React performance skill described the React Compiler as an RFC in canary; it is stable since 1.0 (above).
- A component-library guide used a v3 Tailwind config beside v4 docs; v4 is CSS-first (above).
