# Front-end performance basics

Read when a change could make a screen slower, or when the task is to make one faster. Measure first; a change that does not move a measurement is reverted, not kept.

## Order of attack (largest wins first)

1. **Waterfalls.** Requests that wait for each other (a parent fetches, renders, then a child fetches). Start independent requests together, prefetch on route intent, load data in the route rather than deep in the tree.
2. **Bundle size.** Split by route; load heavy, rarely used parts (editors, charts, export) on demand; import the specific module rather than a whole library's barrel; check the build's bundle report before and after.
3. **Long lists and tables.** Render only the visible rows (virtualisation) once a list reaches a few hundred rows; paginate or window on the server for thousands.
4. **Re-renders.** Only after a profiler shows a costly component re-rendering without need: move state down, split a context that changes often, then memoise (see the React Compiler note in `react-vite-tailwind.md`).
5. **Micro-optimisations** (caching array length, hoisting tiny objects) are not worth review time on modern engines.

## Thresholds

Core Web Vitals "good" thresholds at the 75th percentile of page loads: LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1. INP replaced FID as a Core Web Vital on 12 March 2024. Verified 2026-12-20 against https://web.dev/articles/vitals and https://web.dev/blog/inp-cwv-march-12 (the 75th percentile is taken separately for mobile and desktop). For tools behind a sign-in, lab measurements on a realistic machine and data set matter more than field scores.

## Measuring honestly

- Compare against a baseline from the same machine, browser, build mode and data volume. Development builds are slower and not representative.
- Use a production build for timing; use the framework's profiler for render cost.
- A backgrounded browser tab throttles timers and animation frames; measure in a foreground tab.
- Seeded data is often smaller than real data; test with a volume close to the largest real case.

## Habits that prevent regressions

- Images carry width and height (or an aspect ratio) so the layout does not shift; below-the-fold images load lazily.
- Fonts: preload the one used above the fold; use a font-display strategy that shows text immediately.
- Do not block the main thread with large synchronous work in event handlers; split it or move it to a worker.
- Debounce searches that hit the server; cancel superseded requests.
