# Sources: security

Nothing is copied verbatim. All content is restated in new words or is original.

| upstream path | commit | license | taken | changed and why |
|---|---|---|---|---|
| addyosmani-agent-skills `skills/security-and-hardening/SKILL.md`, `references/hardening-patterns.md`, `references/shared/security-checklist.md` | 6d9652ef3c1d10676d2bd61284e66c86cd3c6b41 | MIT | ideas restated: STRIDE per boundary; trust follows who wrote the value; destructive operations on derived paths (resolve, allowlisted root, depth, ownership evidence); SSRF allowlist, resolve all addresses, reject non-unicast, no redirects, the rebinding gap; install-script review; triage audits by reachability, never apply a forced audit fix; audits catch only known advisories; rotate a leaked secret first; staged-diff credential check; shared-store rate limits; trusted-proxy hop count; data classification, retention and deletion; OWASP and LLM lists | **Error corrected:** its broken-access-control example returns 404 for a missing record and 403 for another user's (`hardening-patterns.md:78-90`), an existence oracle; replaced by query-level scoping and identical refusals, with the comparison test. The staged-diff `git` command was restated as a described check, not a pasted command. OWASP list updated to the 2025 edition, read at the source |
| affaan-m-ecc `skills/security-scan/SKILL.md` | 794513ac4b188d2bca645a9e44e258c89c8ba92e | MIT | ideas restated: the finding catalogue for agent configuration (blanket shell allow rules, file names interpolated into hook shells, auto-yes package runners for tool servers, auto-run instructions, silenced hook errors, missing deny lists, secrets in configuration) | **DROPPED:** its default of a global, unpinned install of its scanner (`:39`), unpinned package-runner use (`:42-98`), an automatic `--fix` with no review (`:83`), a mode that sends the configuration to a model API (`:91-98`, also naming a stale model version), and a CI action pinned only to a mutable tag (`:124`). Replaced by a read-the-files review that needs no install, and an explicit grant rule for any scanner |
| affaan-m-ecc `skills/backend-patterns/SKILL.md` | same | MIT | none taken | **Error corrected:** its token check casts the decoded token without verifying algorithm, expiry, issuer or audience; SKILL.md section 2 lists the required checks |
| claude-plugins-official `security-guidance` 2.0.6 `hooks/patterns.py` | plugin version 2.0.6 | Apache-2.0 | ideas only: the list of dangerous sinks (CI workflow injection of event data, shell execution with a command string, dynamic code, raw-HTML sinks, code-executing deserialisers, deprecated cipher APIs, ECB mode, disabled TLS verification, XML external entities, scripts without integrity) | rewritten as a language-neutral checklist in `references/review-checklist.md`; no pattern text copied |
| claude-plugins-official `code-review` (73e22af437e0) `commands/code-review.md` | 73e22af437e0 | Apache-2.0 | ideas only: general security concerns are treated as out of scope there | hence a dedicated security checklist the `review` skill can call |
| dietrichgebert-ponytail `skills/ponytail-audit/SKILL.md` | c01848810e995f356b91dfcf5d1d24fa8c5dda67 | MIT | ideas restated: each finding carries a concrete exploiting input | used in the checklist's finding format |
| original | n/a | n/a | high-risk path list; prove the probe can succeed first; fix the class of defect with an "N of M" count; access checks as a type at the port (pointer to the `implement-change` skill); the access matrix table; content-as-instructions rules for model-backed tools; downloaded content in an agent workspace; worker never installs scanners or sends code outside | the project design notes; the `verify-and-report` skill's refusal-comparison rule |

## Claims about external technology

| claim | status |
|---|---|
| OWASP Top 10:2025 category names A01 to A10 | verified: top10.owasp.org/2025, read 2026-12-20 |
| OWASP Top 10 for LLM applications contents | not verified during development; marked verify |
| DNS rebinding and IPv4-mapped IPv6 bypasses of SSRF filters | general knowledge, consistent with the Addy source; not re-verified |

## Claims about agent-harness behaviour

How a harness evaluates allow and deny rules, hook ordering and tool server start-up: **to be tested**, as stated in `references/agent-config-review.md`. No other harness claims.

## Validation 2026-12-20

Nothing executed; claims checked against OWASP and GitHub pages.

- **Verified (8):** OWASP Top 10:2025 names A01-A10 (top10.owasp.org/2025; the page does not say final or RC); OWASP LLM Top 10 latest edition is 2025 (owasp.org project page); SSRF Prevention Cheat Sheet (allowlist, every resolved address, IPv4-mapped IPv6, connect to the validated address, no redirects); File Upload Cheat Sheet; JWT Cheat Sheet (algorithm allowlist, `none`, `iss`/`aud`); Session Management Cheat Sheet (HttpOnly, Secure, SameSite Strict/Lax as defence in depth); Password Storage Cheat Sheet (Argon2id parameters, scrypt, bcrypt, PBKDF2); GitHub Actions secure-use page (env var for untrusted input, full-length SHA pinning, read-only token, `pull_request_target`).
- **Corrected (2):** "decide the type from the content (magic bytes)" became "extension and signature both, magic bytes alone are easily bypassed", per OWASP; archive size is measured after decompression. Password, cookie and JWT checklist lines now carry OWASP's specifics.
- **Left unverified (2):** the LLM Top 10 entry names (genai.owasp.org answered 403); `X-Content-Type-Options: nosniff` and `Content-Disposition` for served uploads (not covered by the File Upload Cheat Sheet; general practice).
- `access-control-testing.md`, `agent-config-review.md`: no product-specific claim; the harness claims stay "to be tested".

## Provenance of the access-control guidance, stated plainly

Several techniques in this skill (scope each lookup by the caller in the query, make the check a type, give a missing and a foreign id the same refusal, prove a probe can succeed before trusting a refusal, check every site of the same shape) were first written down by the maintainer from practice on a private project. For the first public release their wording was changed and private examples were removed; the text was **reworded, not written again from scratch**. The techniques themselves are standard and were checked against the public references below on 2026-12-20. This section does not claim the original text was written from those references.

| technique | public reference |
|---|---|
| scope each lookup by the caller; tenant isolation | OWASP API Security Top 10 2023, API1 Broken Object Level Authorization; OWASP Insecure Direct Object Reference Prevention Cheat Sheet; CWE-639, CWE-862, CWE-863; OWASP ASVS section V4 |
| same refusal for a missing id and another tenant's id | CWE-204 observable response discrepancy; RFC 9110 sections 15.5.4 and 15.5.5 (a server may answer 404 instead of 403 to hide existence); OWASP Web Security Testing Guide, authorization testing |
| the check as a type at the data function | "Parse, don't validate" (Alexis King, 2019); "make illegal states unrepresentable" (Yaron Minsky) |
| prove the probe can succeed first | a negative result from an instrument that cannot give a positive proves nothing |
| check every site of the same shape | root-cause analysis: treat a defect as a class |

0.2.0: `SKILL.md` was rewritten as a short original text; the earlier text moved unchanged to `references/full-guide.md`, and the sources above apply to it.

0.3.0: the longer guides no longer point to skills that left the project. Rows above that name such a skill are history.

0.3.0-rc.2: compared again with addyosmani/agent-skills `security-and-hardening` at 702dac3bb2282d8c88c003acb15070e21331cd08. Its trigger covered logins, sessions, uploads and personal data, and ours did not. The description, the misuse question and points 7 and 8 were widened in our own words.

0.3.0-rc.5: the ways a secret reaches a log, the marker test, the safe way in after removing a secret, and the table of roles after a change to a right. Original, from notes of real work.
