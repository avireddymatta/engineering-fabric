# Threat model, per change

Proportionate: one table for the boundaries this change touches, not a document for the whole system.

## Steps

1. **Draw the crossings.** Every place data moves between parties who trust each other differently: user to browser, browser to API, API to database, API to a queue, service to service, your code to a vendor, a file or URL into your process, a model's output into a tool call, CI to production.
2. **Name who wrote each value.** A value keeps the trust level of its author through every hop. A comment a user typed, stored, then shown to an administrator is user input on the administrator's screen. A document summarised by a model, then turned into a tool call, is the document author's instruction.
3. **Ask the six questions per crossing** and keep only the threats the change opens or closes:

| threat | question | typical control |
|---|---|---|
| Spoofing | can someone claim to be another user or service? | verified tokens, signed webhooks, mutual TLS between services |
| Tampering | can someone change data in transit or at rest that they should not? | integrity checks, server-side recomputation of totals and prices, versioned updates |
| Repudiation | can someone deny an action that mattered? | an audit trail written in the same transaction |
| Information disclosure | can someone read what they should not, including by error messages, timing or differing refusals? | query-level scoping, identical refusals, redacted logs |
| Denial of service | can someone exhaust a resource cheaply? | rate limits on a shared store, page size caps, upload limits, timeouts |
| Elevation of privilege | can someone do what their role does not allow? | per-action rules, deny by default, server-side role checks |

4. **Write the result as rows**: boundary, threat, control, and the test that proves the control.

## Abuse controls

- Rate limits live in a store shared by every instance; an in-memory limiter allows N times the limit behind N instances.
- Behind proxies, set the framework's trusted-proxy setting to the actual hop count; trusting every forwarded header lets a client choose its own IP.
- Limit login, password reset, invitation and any endpoint that sends messages or costs money, per account and per source.
- Expensive queries (exports, searches, reports) are bounded by page size, time and concurrency.

## Privacy

- Classify personal data at design time: what, why, who may see it, how long it is kept.
- Collect the minimum; keep it only as long as the purpose needs; make deletion and export real, including in backups and derived stores where the law requires.

## Current reference lists

OWASP Top 10:2025 (re-verified 2026-12-20 at https://top10.owasp.org/2025; the page does not say whether it is final or a release candidate): A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures, A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions. For model-backed features, the OWASP Top 10 for LLM Applications, whose latest edition is 2025 (verified 2026-12-20 on https://owasp.org/www-project-top-10-for-large-language-model-applications/). Unverified: its entry names; genai.owasp.org answered 403 on 2026-12-20, so read the list there before citing an entry.
