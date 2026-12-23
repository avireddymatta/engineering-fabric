# HTTP contract defaults

Use these where the project card is silent. A project's own conventions always win; mixing two conventions in one API is worse than either.

Verified 2026-12-20 against RFC 9110 (https://www.rfc-editor.org/rfc/rfc9110.html: 9.2.1, 9.2.2, 10.2.3, 15.5.4, 15.5.21, 15.6.4), RFC 6585 (428, 429), RFC 5789 (PATCH), RFC 9457, RFC 9745 (Deprecation) and draft-ietf-httpapi-idempotency-key-header-09. The status table is a house default built on those definitions, not a quotation of them.

## Status codes

| situation | status | note |
|---|---|---|
| read succeeded | 200 | |
| created | 201 with `Location` | |
| accepted for later processing | 202 with a status resource URL | long work, imports, exports |
| succeeded, nothing to return | 204 | |
| malformed request (bad JSON, wrong type) | 400 | |
| validation failed on a well-formed request | 400 **or** 422, one choice per project | RFC 9110 defines 422 Unprocessable Content (well-formed but cannot be processed); sources disagree on using it for validation |
| not authenticated | 401 | |
| authenticated, may not perform this **action** on a resource they can see | 403 | only when the resource's existence is not a secret to this caller; RFC 9110 15.5.4 lets a server that hides existence answer 404 instead |
| resource does not exist, **or exists outside the caller's scope** | 404, identical body | the refusal pair must be indistinguishable (below) |
| state conflict, duplicate, idempotency key still in flight | 409 | |
| version precondition failed (`If-Match` stale) | 412 | 428 Precondition Required (RFC 6585) when an `If-Match` is required and missing |
| idempotency key reused with a different payload | 422 | per the IETF draft (see `idempotency-and-retries.md`) |
| rate limited | 429 with `Retry-After` | RFC 6585: the response MAY carry `Retry-After`; the limiter's store is shared across instances (the `security` skill) |
| unexpected failure | 500, generic body | details go to logs with a correlation id |
| upstream failed / unavailable | 502 / 503 with `Retry-After` | RFC 9110: a 503 MAY carry it; its value is seconds or an HTTP-date |

## The refusal pair (correcting a common source)

A widely copied example looks up the record, returns 404 when it is missing and 403 when it belongs to someone else. That tells any caller which identifiers exist in other tenants or accounts. Instead:

- Look up **within the caller's scope** (the query itself carries the tenant or owner filter), so "not yours" and "not there" are the same result.
- Return one status and one body for both. Keep timing similar: do not run extra work only for the existing-but-foreign case.
- 403 remains right for "you can see this record but may not do this action on it" (read access without approve access).
- Test it: request a missing id and a foreign id, and assert status, body and headers are equal apart from the correlation id.

## Error body

RFC 9457 problem details (`application/problem+json`; members `type`, `title`, `status`, `detail`, `instance`; it obsoletes RFC 7807) is the standard default. Add a stable `code` and, for validation, a list of `{ field, code, message }`. `detail` helps the client correct the request; it is not debugging output. Never include stack traces, SQL, file paths or internal ids.

A user-facing message names the next move: "This invoice is locked by another editor; ask them to release it, or try again later", not "Forbidden".

## Collections

- Page every list. A maximum page size is enforced server-side, whatever the client asks.
- Order is stable and ends in a unique key (`createdAt desc, id desc`); without the tiebreaker, rows repeat or vanish between pages.
- Cursor (keyset) paging for large or changing sets and feeds; offset paging when people jump to page N and the set is small. Cursors are opaque to clients.
- Filters and sorts from an allowlist. An unknown filter or sort field is a 400, never ignored: an ignored filter returns everything, and an ignored sort returns a plausible wrong order. Verify by sending a misspelt filter in a test.
- Say whether `total` is exact, estimated or absent; exact counts on large tables are expensive.
- Exports equal the screen: the same filters, scope and ordering as the list endpoint, from the same query.

## Methods

GET, HEAD, OPTIONS and TRACE are safe; PUT, DELETE and the safe methods are idempotent (RFC 9110 9.2.1, 9.2.2). POST is not; PATCH "is neither safe nor idempotent" but can be issued idempotently, for example with `If-Match` (RFC 5789). A state transition with business meaning (`approve`, `cancel`) is an explicit action endpoint or command, carrying the expected version.

## Versioning and deprecation

- Start with one version; add fields and endpoints without a new version.
- Breaking: removing or renaming a field, changing a type or meaning, tightening validation, changing defaults, changing authentication, changing error codes clients branch on.
- For consumers you do not deploy: announce; mark responses (`Deprecation: @<unix-seconds>` is RFC 9745, March 2025, a structured-field date; `Sunset` is RFC 8594, an HTTP-date that must not be earlier than the Deprecation date); measure who still calls the old form; remove at zero, then answer 410 for a period.
- For consumers you deploy in the same change: change both, no version.

## Naming

Follow the existing API. With no existing API: plural nouns for collections, one casing for JSON fields matching the client language, booleans as `isX`/`hasX`, enum values in one consistent style. Consistency beats any particular choice.
