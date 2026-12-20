# Security review checklist

For the `review` skill's security lens and for workers checking their own change. Walk only the sections the diff touches. Each hit is a finding with file, line, the concrete input that exploits it, and the fix.

## Access

- [ ] Every query on tenant- or owner-scoped data carries the scope in the query, from the token, not the body.
- [ ] New routes are denied by default; the rule for each action is explicit.
- [ ] Ids in bodies (bulk actions, links, copies) are checked like ids in paths.
- [ ] Missing and foreign objects give identical refusals.
- [ ] Role and permission checks are on the server; the client hides, the server refuses.
- [ ] Money, approval and state-changing actions recompute prices, totals and allowed transitions server-side.

## Authentication and sessions

- [ ] Token verification checks signature with an allowlisted algorithm (`none` refused; never mix public-key and MAC algorithms), expiry, issuer and audience; reject a token missing `iss` or `aud` where they are relied on. Some libraries check `iss`/`aud` only when given the expected values (OWASP JWT Cheat Sheet, verified 2026-12-20).
- [ ] Session cookies are `HttpOnly`, `Secure`, with an explicit `SameSite=Strict` (preferred) or `Lax`; SameSite is defence in depth, not a replacement for CSRF tokens (OWASP Session Management Cheat Sheet, verified 2026-12-20).
- [ ] Password storage uses a slow, salted algorithm from a maintained library: OWASP prefers Argon2id (minimum 19 MiB, 2 iterations, parallelism 1), then scrypt; bcrypt for legacy (work factor 10+, 72-byte input limit); PBKDF2-HMAC-SHA-256 with 600,000+ iterations where FIPS-140 is required (OWASP Password Storage Cheat Sheet, verified 2026-12-20). Reset tokens are single-use and short-lived.
- [ ] Login, reset and invite endpoints are rate limited on a shared store.

## Injection sinks (any language)

- [ ] SQL built by concatenation or by an "unsafe" raw-query function with input.
- [ ] Shell execution through a shell (`exec` with a command string, `system`, `shell=True`, a shell's `-c` option) with any input; use an argument array without a shell.
- [ ] Dynamic code: `eval`, `new Function`, string-based timers, template compilation from input.
- [ ] HTML from data: `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, framework escape hatches for raw HTML; sanitise with a maintained library or render as text.
- [ ] Deserialisation of untrusted data with formats that execute code (pickle-style object serialisation, unsafe YAML loaders, framework object deserialisers).
- [ ] XML parsing with external entities enabled.
- [ ] Paths built from input without resolve-and-contain (`untrusted-content.md`).
- [ ] Regular expressions built from input, or with nested quantifiers on input (catastrophic backtracking).
- [ ] Redirects to a URL from input without an allowlist (open redirect).

## Crypto and transport

- [ ] No home-made crypto; no deprecated APIs (cipher creation without an IV, ECB mode, MD5 or SHA-1 for security).
- [ ] TLS verification never disabled, including "only in tests" flags that reach production config.
- [ ] Random values for tokens come from a cryptographic generator.
- [ ] Third-party scripts loaded from a CDN carry subresource integrity or are self-hosted.

## CI workflows

Verified 2026-12-20 against https://docs.github.com/en/actions/reference/security/secure-use (GitHub Actions): intermediate environment variable for untrusted input, pin actions to a full-length commit SHA from the action's own repository, `GITHUB_TOKEN` read-only by default, avoid `pull_request_target` and never check out untrusted code in it.


- [ ] No untrusted event data (titles, bodies, branch names, commit messages) interpolated directly into a `run:` script; pass it through an environment variable and quote it.
- [ ] Workflows triggered by forks or pull-request-target events do not check out and run the contributor's code with secrets.
- [ ] Third-party actions pinned to a full commit; tokens given least permissions.
- [ ] Production secrets are not available to CI jobs that run on unreviewed code.

## Data exposure

- [ ] Responses map to explicit shapes; no raw storage rows.
- [ ] Error bodies carry no stack traces, SQL, paths or internal ids.
- [ ] Logs carry no secrets, tokens, passwords or full personal records.
- [ ] Caches key on tenant and viewer where the content differs by them; shared caches never store per-user responses.

## Files and fetches

- [ ] Upload size, type (sniffed) and storage location checked; served with a safe content type and `Content-Disposition`.
- [ ] Server-side fetch of user-supplied URLs follows the rules in `untrusted-content.md`.

## Secrets and dependencies

- [ ] Staged diff scanned for credentials before commit (a case-insensitive search of added lines for words like password, secret, api_key, token, private key headers).
- [ ] New dependencies justified; lockfile updated; no unreviewed install scripts.
