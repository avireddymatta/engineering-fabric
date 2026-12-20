# Dependencies and supply chain

## Adding a dependency

Ask before adding: could a few lines of our own replace it? Then check:

- maintained (recent releases, issues answered), widely used, licence compatible with the project;
- its own dependency tree size;
- install-time scripts: read what they do, or install with scripts disabled where the package manager allows and the package works without them;
- the exact name (typosquatting) and publisher.

Adding or upgrading a dependency is a change to the lockfile; review the lockfile diff like code.

## Pinning

- Lockfiles committed and used in CI (the package manager's clean-install mode).
- Container base images pinned to a version, ideally a digest; never a floating `latest`.
- CI actions and reusable workflows pinned to a full commit hash, with the version in a comment (GitHub's guidance, verified 2026-12-20: `review-checklist.md`, CI workflows).
- Tools invoked through a package runner (an `npx`-style one-off) pinned to a version; never with an auto-yes flag that installs whatever is current.

## Audits

- A package-manager audit lists known advisories only; a clean audit is not proof of safety.
- Triage each finding by reachability: is the vulnerable function called, with attacker-controlled input, in production code? Development-only and unreachable findings are recorded, not rushed.
- Never apply an automatic fix that jumps major versions or rewrites the lockfile wholesale without review and tests.
- **Running an audit, a scanner or any tool that downloads or installs code needs a grant** from the user when the tool is not already installed and pinned in the project. Use what the project already has; otherwise propose the command and its effect, and wait.

## Secrets in history

A committed secret is compromised from the moment it was pushed or shared. Order:

1. Rotate or revoke it at the provider.
2. Check its access logs for use.
3. Remove it from the current tree and add a check that would have caught it.
4. Rewriting history is a separate, user-granted operation; it never replaces rotation, because clones and caches keep the old commits.

Check staged changes before each commit for credential-like additions: names such as password, secret, api_key, token, private key headers, and long high-entropy strings. Use the project's secret scanner when one is installed.
