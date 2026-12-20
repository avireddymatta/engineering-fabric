# Frontend performance

Measure in a production build, with the browser's performance tools and, for field numbers, real-user monitoring. Lab numbers on a fast laptop do not represent a mid-range phone on a slow network; throttle, or test on the target device.

## Core Web Vitals

Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness) and Cumulative Layout Shift (visual stability), assessed at the 75th percentile of real page loads. Thresholds and history: `measurement.md`. First Input Delay is retired; older checklists that still list it are out of date.

## Loading

- Ship less JavaScript: split by route, load heavy features on demand, remove unused dependencies; check the bundle analyser before and after.
- Do not block rendering on fonts, third-party scripts or large stylesheets.
- Images: correct dimensions set (prevents layout shift), modern formats, responsive sizes, lazy loading below the fold, the main image of the page not lazy.
- Fetch data in parallel where requests are independent; avoid waterfalls where a component fetches only after its parent finished fetching.
- Cache fingerprinted assets for a long time; never cache the HTML entry point that way.

## Responsiveness

- Long tasks (over 50 ms, per https://web.dev/articles/long-tasks-devtools, verified 2026-12-20) block input. Find them in a performance trace; split work, move it off the main thread, or defer it.
- Large lists: render only what is visible (virtualise) once rows number in the hundreds and each row is non-trivial; check that keyboard navigation, find-in-page and accessibility still work after virtualising.
- Debounce input that triggers expensive work; keep the input itself responsive.

## Rendering in component frameworks

- Find unnecessary re-renders with the framework's profiler before adding memoisation. Memoisation has a cost and is noise where nothing was slow.
- Keep state close to where it is used; a change high in the tree re-renders everything below it.
- Stable keys for list items; never the array index for lists that reorder or filter.
- Do not write to refs or other mutable state during render; update them in effects or event handlers.
- Compiler-based automatic memoisation exists for some frameworks; check whether the project uses it before hand-memoising (verify the current status for your framework version).
- Derived values are computed, not stored in state and synchronised with effects.

## Network

- Batch per-item requests into one; parallel per-item requests are still N requests and N server queries.
- Request only the fields the screen shows.
- Show cached data immediately and refresh it, with an honest freshness indicator, rather than blocking on every visit.

## Proof

Record before and after with the same build, device profile and route. For field metrics, compare the 75th percentile over comparable periods. Add a bundle budget or a timing budget to the build so the gain stays.
