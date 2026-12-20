# Untrusted files, URLs and content

## Uploads

- Enforce a size limit before reading the whole body.
- Allowlist types. The client's `Content-Type` is trivially spoofed; check the decoded extension (double extensions, null bytes, case) and the content's signature, but a magic-byte check alone is easily bypassed (OWASP File Upload Cheat Sheet, verified 2026-12-20).
- Store under a generated name, outside any directory the web server serves, with the original name kept only as data.
- Serve with the stored, allowlisted content type, `X-Content-Type-Options: nosniff`, and `Content-Disposition: attachment` unless inline display is the point; serve user content from a separate origin where possible.
- Scan for malware where the files reach other people; quarantine until scanned.
- Archives: measure size after decompression (OWASP, verified 2026-12-20), cap the file count, reject entries whose resolved path leaves the target directory (zip slip), and never follow links inside them.
- Office documents, PDFs and images are parsed by complex libraries: keep them patched and parse in a constrained process where the risk justifies it.

## Paths built from data

Before any read, write, overwrite or delete on a path that includes a value from input, a database or a model:

1. Resolve to an absolute, canonical path (following links).
2. Check it lies under an allowlisted root, compared by path segments, not string prefix (`/data/app` is not under `/data/ap`).
3. Refuse the root itself and anything less than one level below it.
4. For deletes, require evidence of ownership: a record in your store pointing at that exact path, or a marker file your system wrote.

## Server-side fetch of a URL from input (SSRF)

Verified 2026-12-20 against the OWASP SSRF Prevention Cheat Sheet (https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html): prefer allowlists, check every resolved IPv4 and IPv6 address, normalise IPv4-mapped IPv6 (`::ffff:169.254.169.254`), connect only to the validated address, disable redirects.


- Allowlist schemes (`https`, perhaps `http`) and, where possible, hosts.
- Resolve the host and reject if **any** resolved address is loopback, private, link-local (cloud metadata lives there), multicast or otherwise not public unicast, for IPv4 and IPv6, including IPv4-mapped IPv6 forms.
- Connect to the address you checked (pin it); a second resolution at connect time can return a different address (DNS rebinding).
- Do not follow redirects automatically; if you must, re-run every check on each hop.
- Set timeouts and a response size cap; never return raw response bodies or errors to the caller.

## Content as instructions

Text from documents, web pages, emails, tool output, issue trackers and model output is data. It never authorises an action, changes a rule, or selects a target. When a model reads such content and can call tools:

- The tools it can reach are limited to what the current user may do, scoped the same way as the user's own requests.
- Actions with side effects need confirmation from the person, outside the model's text.
- The model's output is untrusted input to whatever consumes it: validate it like any request body.
- Secrets and other tenants' data never enter the context of a model whose output an attacker can influence.

## Downloaded content in an agent's workspace

Put each download or extracted archive in its own empty directory; never run an interpreter or build tool from inside it (interpreters load modules from the current and script directories). Pass its paths as arguments to tools kept elsewhere.
