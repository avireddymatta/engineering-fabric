# Sources: api-and-integration

Directory edition: files this table lists under `scripts/` (and any hooks) ship only in the full GitHub edition. SQL files appear as text under `references/sql/`.

Nothing is copied verbatim. All content is restated in new words or is original.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/api-and-interface-design/SKILL.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas restated: contract first; Hyrum's law; one error strategy; validate at boundaries and treat third-party responses as untrusted; additive change over modification; predictable naming | Offset-only pagination replaced by a choice of cursor or offset with a unique tiebreaker; its 400/422 ambiguity turned into "one choice per project, the card decides" |
| addyosmani-agent-skills `skills/deprecation-and-migration/SKILL.md` | same | MIT | ideas restated: consumers found before change; announce, measure usage, remove at zero; strangler for replacements | Version-and-deprecate made conditional: before go-live with a rebuild ruling, producer and consumers change together |
| addyosmani-agent-skills `skills/security-and-hardening/references/hardening-patterns.md` | same | MIT | none taken here | **Error corrected:** its access-control example returns 404 when missing and 403 when owned by someone else (`:78-90`), an existence oracle. Replaced by the scoped lookup and identical refusal pair in `references/http-contract.md` |
| affaan-m-ecc `skills/api-design/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas restated: status code table, cursor versus offset trade-off, filter allowlist, versioning lifecycle | **Errors corrected:** 404 when missing and 403 when not owned (`:315-317`), the same existence oracle; 400 and 422 both used for validation; the legacy `X-RateLimit-*` headers and arbitrary rate tiers dropped (a standard RateLimit header is an IETF draft; not cited here). DROPPED: framework snippets |
| affaan-m-ecc `skills/backend-patterns/SKILL.md` | same | MIT | ideas restated: retry with backoff, job queue | **Errors corrected:** an in-memory job queue that loses work on restart and contradicts its own shared-store rule; retries with no jitter that retry non-idempotent writes and 4xx responses. Replaced by the retry conditions and budget in `references/idempotency-and-retries.md` |
| affaan-m-ecc `skills/error-handling/SKILL.md` | same | MIT | ideas restated: typed domain errors translated once at the boundary; never leak internals | **Errors corrected:** promises circuit breakers but shows none (now described); its `retryIf` checks a status the wrapped `fetch` never throws on, so it can never fire (called out in the retry reference). Demoted from a skill to sections of this one |
| affaan-m-ecc `skills/hexagonal-architecture/SKILL.md` | same | MIT | ideas restated: facade first, strangler per slice, port-level contract suites, ports model capabilities, one adapter per external system | **Error corrected:** its example charges the payment before saving the order, so a crash leaves a charge with no order. Replaced by "outbound effects go through the outbox" and record-before-call |
| mattpocock-skills `skills/engineering/codebase-design/SKILL.md` | 6634aff3416b6cd9cc6ac825ab68349096ff35eb | MIT | ideas restated: an interface is everything a caller must know, including errors, ordering and performance; one adapter is a hypothetical seam, two a real one | used for the contract definition and the "do not split before something varies" rule |
| addyosmani-agent-skills `skills/api-and-interface-design/SKILL.md` (idempotency section) | same | MIT | ideas restated: idempotency keys derived from intent; atomic claim; payload hash; three outcomes; retention outliving re-delivery | its key examples rewritten; status codes aligned to the IETF draft read directly |
| original | n/a | n/a | refusal-pair test; exports equal the screen; outbox, inbox and poison-message rules; webhook in and out; master-data ownership and reconciliation; vendor quirks list; SAP OData facts table; RFC/IDoc notes; contract-test selection table | gaps found while writing (outbox, SAP, contract tests, sagas, retry budgets) |

## Claims about external technology

| claim | status |
|---|---|
| RFC 9457 problem details: members, media type, obsoletes RFC 7807, no implementation details | verified: rfc-editor.org RFC 9457, read 2026-12-20 |
| Idempotency-Key draft status codes 400 / 422 / 409, draft 09 of 2026-11-21, not an RFC | verified: datatracker.ietf.org, read 2026-12-20 |
| SAP Gateway CSRF fetch, cookie, 403 on failure | verified: help.sap.com Gateway 2.0 SP12 page, read 2026-12-20 |
| SAP Cloud SDK fetches the token with HEAD for non-GET | verified: sap.github.io/cloud-sdk CSRF page, read 2026-12-20 |
| `$batch` token on the outer request only | not verified (community sources); marked verify |
| OData v4.01 412 / 428, next link, delta link on the final page | verified: OASIS OData v4.01 Part 1, read 2026-12-20 |
| RFC/BAPI commit behaviour, IDoc status records | not verified; marked verify |
| `Sunset` header RFC 8594; a `Deprecation` header RFC | not verified during development; the deprecation header is marked verify |

## Claims about agent-harness behaviour

None.

## Validation 2026-12-20

Nothing here could be executed (no service or SAP system); every claim was checked against its source page.

- **Verified (21):** RFC 9110 safe and idempotent methods, Retry-After format, 403-may-be-404, 409, 412, 422, 410, 503 + Retry-After; RFC 6585 428 and 429 (Retry-After is a MAY); RFC 5789 PATCH neither safe nor idempotent; RFC 9457 members, media type, obsoletes 7807, no implementation details; Idempotency-Key draft 09 (still an Internet-Draft, expires 2027-05-25; 400/422/409, each a SHOULD); RFC 9745 Deprecation (structured-field date) and its relation to Sunset RFC 8594; SAP CSRF fetch, header, cookie, 403 (NetWeaver 7.4 help page); SAP Cloud SDK JS v4 HEAD fetch with trailing-slash fallback; OData v4.01 412/428 (8.2.4), next link (8.2.8.5), delta link on the final page only (8.2.8.9); outbox pattern and at-least-once duplicates (microservices.io); SRE book retry budget (10%, three attempts, retry at the layer above); AWS Builders' Library multiplying retries and single-layer retry.
- **Corrected (3):** the `Deprecation` header "verify" replaced with RFC 9745 and its syntax; "layers that each retry three times give 27" reworded to "make three attempts" (three retries would be 64); the Gateway 2.0 SP12 citation replaced, because that page and the NW 7.52 page did not load (JavaScript shell only).
- **Left unverified (5), labelled in the files:** CSRF token placement for `$batch` (community sources only); RFC/BAPI commit behaviour and IDoc status records (help.sap.com search returned community and third-party pages only); OData v2 differences (two items); the full-jitter formula (AWS Architecture Blog body did not load).
- `contract-tests.md`: no product-specific claim.
