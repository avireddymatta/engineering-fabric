# React component tests

Applies to React 18 and 19 with React Testing Library 14 to 16, user-event 14, and MSW 2; verify against current docs before relying on an API detail.

Use the project's own test runner, setup file and render helper if it has them; this reference fills gaps, it does not replace them.

## What a component test asserts

What a user sees and does: render with the providers the screen has in production, drive it with accessible queries and user events, assert visible output and observable effects (a request sent, a callback fired with the right data). Never assert component state, props passed to children, hook calls or render counts.

## Queries, in priority order

1. Accessible to everyone: `getByRole` (with `name`), `getByLabelText`, `getByPlaceholderText`, `getByText`, `getByDisplayValue`.
2. Semantic: `getByAltText`, `getByTitle`.
3. Escape hatch: `getByTestId`.

A test that cannot find an element by role or label has often found an accessibility defect. `getBy*` throws when absent, `queryBy*` returns null (use it to assert absence), `findBy*` waits (use it for elements that appear after async work). Avoid `container.querySelector`.

## Interaction

Create one `userEvent.setup()` per test and `await` every call. Prefer it to `fireEvent`, which dispatches a single synthetic event without the browser's sequence (focus, key down, input, key up).

## Async

- Something appears: `await screen.findBy…`.
- A side effect happens: `await waitFor(() => expect(…))`, one expectation per wait.
- Something disappears: `waitForElementToBeRemoved`.
- Never a fixed `setTimeout` followed by an assertion.
- Treat `act(...)` warnings as defects (state updated after unmount, an unawaited update), not noise. When you need `act` directly, import it from the testing library or from `react`; the one in `react-dom/test-utils` is deprecated in React 18.3 and later (verify for your version).

## Network: mock at the network layer

MSW intercepts requests, so the component, its hooks and the fetch library run as in production.

- Start the server in setup with `onUnhandledRequest: "error"`, so an unmocked request fails the test instead of passing silently.
- Reset handlers after each test; close the server after all.
- Override per test with `server.use(...)` for error and empty cases (500, 404, an empty list), and give each its own test.
- Response bodies mirror the real API's shape: take them from a recorded response or the shared contract types.

## Providers

One render helper wraps the providers the app uses (data-fetching client, router, theme, i18n). For a data-fetching client: create a **new client per test** with retries off, and create it outside any wrapper component, because a client created inside the wrapper is recreated on re-render and loses its cache.

## Hooks

Test a hook through its public API with `renderHook`, a `wrapper` for its context, and `act` around state changes. If a hook is only meaningful inside one component, test the component instead.

## Accessibility in component tests

`axe` in component tests catches missing labels, invalid ARIA, missing alt text and some structure problems. It cannot judge colour contrast reliably in a DOM emulator, which has no real CSS layout; contrast, focus visibility and layout belong in a real browser (`browser-verification.md`).

## Snapshots

Avoid snapshots of rendered markup: they break on every style change, get approved without reading, and test structure rather than behaviour. Acceptable for stable serialised output of pure functions. Visual regressions belong to real-browser screenshot comparison.

## When to leave the DOM emulator

A DOM emulator cannot do real layout (flex, grid, viewport size), scrolling, drag and drop, clipboard, iframes, downloads, or cross-origin flows. For those, use a real-browser component test or an end-to-end test (`e2e.md`).

## Anti-patterns

Mocking React or the framework's hooks; mocking child components by default; shared mutable state between tests; asserting render counts; ignoring `act` warnings; chasing a coverage percentage instead of behaviours.
