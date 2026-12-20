# End-to-end tests

Examples use Playwright Test 1.x terms; the rules apply to any browser automation runner. Verify API details against current docs.

If the project has its own end-to-end standard, runner scripts or test environment, the project card points to it and it wins. This reference covers what such a standard usually needs.

## 1. Verify the target before anything mutates

State-changing journeys run only against an authorised sandbox:

- **Identity:** the environment answers a check only it can answer (for example a test-only endpoint returning `{ environment: "e2e", runId }`), and the test asserts it before the first write. A hostname or an environment variable alone does not establish this.
- **Data:** synthetic accounts and records only.
- **Outbound effects:** payments, email, push and SMS, external postings and integrations are stubbed or pointed at sinks.

If any of these cannot be confirmed, stop before the mutation, use a local fixture, and report the run as BLOCKED. Never run a mutating journey against production.

## 2. Each test owns its data

- Create what the test needs, preferably through the API (faster and less flaky than through the UI), tagged with a unique run id.
- Clean up in a fixture teardown or after-each hook that runs even when the test fails.
- Never depend on records another test created, or on execution order.
- Parallel workers must not share mutable records.

## 3. Locate and wait the way the runner intends

- Locate by role and accessible name (`getByRole`, `getByLabel`), then by test id; avoid CSS and XPath chains.
- Use **web-first assertions** that retry until a timeout (`await expect(locator).toBeVisible()`, `toHaveText`, `toHaveCount`). A one-shot read such as `expect(await locator.count()).toBeGreaterThan(0)` does not retry and is a flake source.
- Actions on locators already wait for the element to be attached, visible, stable and enabled.
- Do not wait for `networkidle`; current docs discourage it for testing. Wait for the outcome a user would see.
- To wait for a specific response, start waiting **before** the action that triggers it, then await it after; starting after the action races the response.
- No fixed sleeps. A fixed delay is acceptable only when the behaviour itself is time-based, with a comment saying why.

## 4. Authentication

Sign in once per role in a setup step and reuse the saved storage state; do not drive the sign-in form in every test. Keep one storage state per role (persona) so permission differences stay visible. Storage-state files contain session tokens: keep them out of version control and out of shared artifacts.

## 5. Artifacts

Traces, screenshots and videos help diagnose failures; record them on failure or on first retry. They can contain cookies, headers, request bodies and personal data: keep them local, and share only an inspected, redacted artifact or a written summary.

## 6. Flaky versus broken

- Run the failing test alone with repetition (`--repeat-each`) and record "failed N of M".
- Fails consistently alone: broken; debug it.
- Passes alone, fails in the suite: shared data or order dependence.
- Retries in CI are a diagnostic, not a fix: a test that passes only on retry is reported as flaky with its rate.
- Quarantine (`test.fixme` or a skip) only with an open item that names the rate and suspected cause.
- A run made while sources were being edited, or while another suite shared the environment, is not evidence. One suite at a time on shared environments.

## 7. Visual comparison

Compare screenshots against a committed, reviewed baseline. No baseline means INCONCLUSIVE, never PASS; a newly written baseline is reviewed by a person before it becomes the reference. Mask dynamic regions (times, counts) rather than loosening the threshold.

## 8. Keep the suite fast and meaningful

Few end-to-end tests, each covering a whole user journey that lower levels cannot see. Push logic checks down to unit or integration tests. Set up state through the API, assert through the UI.
