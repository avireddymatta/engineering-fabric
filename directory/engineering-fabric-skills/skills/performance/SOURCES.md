# Sources: performance

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing is copied verbatim. All content is restated in new words or is original.

**Merge decided:** one skill replaces three upstream skills (a general performance skill, a framework-specific frontend performance skill, and the query parts of a database patterns skill). Frontend and backend depth live in references.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/performance-optimization/SKILL.md`, `references/optimization-patterns.md`, `references/shared/performance-checklist.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas restated: measure, identify, fix one thing, verify, guard; neutral changes are reverted; a ledger of attempts; beat the variance, not the mean; correctness gates the metric; reading a plan (scan, estimate drift, sort node); pool exhaustion signature and the instances-times-pool rule; cache keys include tenant and viewer; stampede protection; no cached errors; Core Web Vitals thresholds | **Errors corrected:** `Cache-Control: public` on API responses (`optimization-patterns.md:235`) lets shared caches store per-user data; replaced by `private` or `no-store` for per-user responses. Offset pagination ordered by a timestamp alone is unstable; a unique tiebreaker added. Fixed consumer-web budgets turned into proposals, with a note that internal expert tools differ |
| affaan-m-ecc `skills/react-performance/SKILL.md` (itself adapted from Vercel Labs react-best-practices, MIT) | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas restated: parallel independent requests, avoid waterfalls, route splitting, list virtualisation, stable keys, derived state computed | **Errors corrected:** "parallelise nested fetches with one request per item" (`:243-247`) is still N requests and N queries; replaced by batching. The `useLatest` pattern writes a ref during render (`:409-418`); now a "do not". The compiler described as an RFC in canary (`:424`) is stale; now "check whether the project uses it; verify status". FID still listed (`:438`); replaced by INP. The unsourced "saves 200-800 ms" claim for barrel files (`:133`) dropped. DROPPED: framework-version-specific micro-optimisations whose effect is within noise |
| affaan-m-ecc `skills/postgres-patterns/SKILL.md` | same | MIT | ideas restated: composite index order, covering and partial indexes, keyset pagination | "cursor pagination is constant time" corrected to an index seek (also recorded in the `database-change` skill's sources) |
| affaan-m-ecc `skills/frontend-patterns/SKILL.md` | same | MIT | ideas restated: virtualise long lists, debounce expensive input | framework code dropped |
| dietrichgebert-ponytail `skills/ponytail-audit/SKILL.md` | c01848810e995f356b91dfcf5d1d24fa8c5dda67 | MIT | ideas restated: state the assumed load; check-then-write, per-process state that must be shared, query per item, quadratic loops, lists that only grow; a concrete case per finding | moved into `references/backend-and-queries.md`, review section |
| original | n/a | n/a | axis gate "no measurement means no"; keep-or-revert table; the attempt ledger format; regression guards ranked by cost, with "prove the guard can fail"; worker and lead split for load tests and shared environments | the project design notes ("measure first, keep or revert ledger") |

## Claims about external technology

| claim | status |
|---|---|
| Core Web Vitals thresholds (LCP 2.5 s, INP 200 ms, CLS 0.1 at the 75th percentile) and INP replacing FID in March 2024 | verified 2026-12-20, see Validation below |
| `EXPLAIN (ANALYZE, BUFFERS)` executes the statement | verified 2026-12-20 against the PostgreSQL 19 `EXPLAIN` page, see Validation below |

## Claims about agent-harness behaviour

None.

## Validation 2026-12-20

No scripts. Claims checked: 6. Verified: Core Web Vitals thresholds and the 75th percentile (https://web.dev/articles/vitals), INP replacing FID on 12 March 2024 (https://web.dev/blog/inp-cwv-march-12), long tasks over 50 ms (https://web.dev/articles/long-tasks-devtools), `EXPLAIN ANALYZE` executing the statement with the `BEGIN; ... ROLLBACK;` advice (PostgreSQL 19 docs), `public` / `private` / `no-store` (RFC 9111). Corrected wording: `public` lets caches store a response they would otherwise not. Unverified, labelled in place: the `immutable` directive's source. The two table rows above are superseded by this section.
