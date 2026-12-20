# External systems: ERP, SAP-style interfaces, vendor APIs

Every fact about a named product carries its source and the date it was read. Products change: re-check before a fact decides a design, and write the version you confirmed next to the decision. Facts marked **Unverified** could not be confirmed in an official source on 2026-12-20.

## The shape of every integration

1. **One adapter per external system.** It translates their model, codes and errors into your domain terms (an anti-corruption layer). Nothing outside the adapter imports their client or their field names.
2. **Their responses are untrusted input.** Validate shape and values; reject or quarantine what does not parse.
3. **Timeouts, retries and breaker** per `idempotency-and-retries.md`.
4. **Outbound effects go through the outbox.** Never call the ERP inside your database transaction.
5. **Record the external reference** (document number, message id) on your record the moment you have it; it is how reconciliation and support find things.
6. **Master data ownership is written down**: for each entity (material, vendor, cost centre, customer), which system is the source of truth, which copies it, and how often. Two writable masters is a defect.
7. **Reconcile on a schedule.** A report comparing your records with theirs by key and by totals, with differences listed for a person to act on. It catches lost messages, partial postings and manual changes on their side.
8. **Environments.** Know which of their systems is test and which is production, by identity, not by URL guess. Calls to any of them from your work need a grant naming the target.

## Vendor quirks to check for, every time

- Rate limits and how they announce them (429, custom headers, silent throttling).
- Paging style and whether pages are stable while data changes.
- Time zones and date formats in payloads; numeric precision and units.
- Whether writes are synchronous or queued on their side; what "success" means.
- Idempotency support (a key header, a client reference field) or the lack of it.
- Error bodies with 200 status.
- Token lifetime, refresh and clock skew.
- Maintenance windows and change freezes.

## SAP-style OData services

| fact | source |
|---|---|
| Modifying requests need a CSRF token: first send a non-modifying request with header `X-CSRF-Token: Fetch`; the token comes back in the `X-CSRF-Token` response header and as a cookie; cookies must be sent back; a failed validation answers 403 | Re-verified 2026-12-20 against the SAP NetWeaver 7.4 "Cross-Site Request Forgery Protection" page, https://help.sap.com/doc/saphelp_nw74/7.4.16/de-DE/b3/5c22518bc72214e10000000a44176d/content.htm (also: cookie name `sap-XSRF_<SID>_<client>`; 500 on internal error). The Gateway 2.0 SP12 and NW 7.52 versions of the page did not load (JavaScript shell only) |
| The SAP Cloud SDK for JavaScript fetches the token for non-GET requests with a HEAD request carrying `x-csrf-token: fetch`, and keeps the returned cookies | Verified 2026-12-20: https://sap.github.io/cloud-sdk/docs/js/features/connectivity/csrf (v4): HEAD with `X-CSRF-Token: fetch` to the URL with a trailing slash, then without; if no token, the request goes without one; `Set-Cookie` from the fetch is used |
| For `$batch`, the token goes on the outer request, not the inner ones | **Unverified**: no official SAP page found (help.sap.com search 2026-12-20 returned community posts only). OData v4.01 8.2.4 says headers on a batch apply to inner requests that set none, and `If-Match` goes on inner requests, which does not settle the token question |
| Optimistic concurrency: a stale `If-Match` gets 412 Precondition Failed; an operation that requires an ETag but receives no `If-Match` gets 428 | Re-verified 2026-12-20: https://docs.oasis-open.org/odata/odata/v4.01/odata-v4.01-part1-protocol.html 8.2.4. OData v2 not checked (unverified) |
| Server-driven paging returns a partial page with a next link; delta links (change tracking) come only on the final page | Re-verified 2026-12-20, same page, 8.2.8.5 and 8.2.8.9. The v2 JSON property name was not checked (unverified) |

Practical consequences: keep the session (cookies) and token together per client; on 403 with a token error, re-fetch once, then fail; read the ETag before update and send it back; follow next links rather than computing offsets.

## RFC / BAPI and IDoc interfaces (unverified)

Unverified: could not confirm against an official source on 2026-12-20 (searched help.sap.com for the BAPI programming model and `BAPI_TRANSACTION_COMMIT`; only SAP Community posts and third-party function-module listings came back). Treat every line below as a question to ask the SAP team, not a fact.

- **RFC and BAPI calls** are synchronous function calls. Many BAPIs do not commit on their own; the caller issues an explicit commit call in the same session, and a failure return table may accompany a technically successful call. Read the return messages, not only the transport status.
- **IDocs** are asynchronous documents with status records on the SAP side; "sent" is not "posted". Reconciliation reads the status records.
- Middleware (an integration platform) often sits between; its own retry and queue behaviour adds a second layer of at-least-once delivery.

## Identity and payment providers

- Treat callbacks as webhooks (`events-and-outbox.md`): verify signatures, deduplicate, fetch authoritative state.
- Never store raw card data; never log tokens.
- Test with the provider's sandbox only when granted; test doubles otherwise.
