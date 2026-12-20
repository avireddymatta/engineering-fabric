# Make the rule a type

When the same check is written by hand in several places, one site will eventually be missed. If the language can express it, make the compiler demand the check.

This is the idea behind "parse, don't validate" and "make illegal states unrepresentable": a function that needs a checked value takes a type only the check can produce.

- **Opaque or branded types**: `CheckedAccountId` that only `checkAccess(...)` can construct. The data function takes `CheckedAccountId`, not `string`.
- **Where to put the type**: on the lower-level function's parameter (the port), not on the request input. The same input can be trusted in one entry point and untrusted in another; branding it at the boundary pushes casts into the safe sites.
- **Never cast to satisfy the compiler.** A cast written only to make code compile turns the type back into a comment.
- **Adopt it by following the compiler**: after introducing the type, the compiler lists every call site that skipped the check. Review each; some are real defects.
- If the language cannot express it (plain JavaScript), use a single enforcing function plus a test or lint rule that fails when a data access bypasses it.

Scope: a type change touches many files. At assurance 1 and above, propose it; apply it only when the brief or the user allows the wider edit.
