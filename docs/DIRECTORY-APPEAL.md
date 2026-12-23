# Appeal text for engineering-fabric-skills 0.1.0 (withdrawn)

> Withdrawn by the maintainer on 23 December 2026. Kept as history. A new submission would use an edition rebuilt for 0.2.

Use only if the automated refusal remains after the corrected version is submitted. Route: developer portal, Submissions, the plugin, "Appeal this decision". One appeal per decision, by a member who can edit the plugin. Appeal before editing or resubmitting the refused version; a new commit replaces it. Fill in the bracketed items from the portal.

---

Plugin: engineering-fabric-skills, version 0.1.0, commit 4340072 (scan on 2026-12-21). Submitted by [organization]. Status shown: [paste].

**What it is.** A text-only set of skills and one agent definition that guide a coding agent through engineering work: sizing a change, asking the right questions, security review, testing, debugging and reporting. The package contains Markdown and JSON only. It has no hooks, scripts, MCP or LSP servers, dependencies, binaries or network calls. It reads and stores no data and needs no credentials.

**What the findings were.** [Paste the exact findings.] We reviewed each:

1. `ci-and-containers.md` mentioned a package manager's production-dependency flag as advice for container builds. It was not a command to run and changed no setting. We have reworded it to name no command.
2. `review-checklist.md` is a list of code patterns a reviewer should look for (for example shell execution built from input). It contains no download or run instruction. We reworded the bullets to avoid command-like text.
3. The `setup` skill previously offered to append a short instruction block to a user's `CLAUDE.md` after the user said yes. We made it read-only; the user pastes the block in themselves.
4. Credential wording is security guidance that tells reviewers to look for leaked secrets, and it reads none.

**Why it is within the policy.** It performs no action on its own: no installation, no download, no remote instruction retrieval, no persistent configuration change, no data sent anywhere. Where the skills mention installing or sending, they tell the model not to without the user's explicit grant. The README states this.

**Scan history.** Scan of e7263f5: "Needs a person's approval" (no file or line given). After the wording changes below, 2d13f5d and 7447273 were refused for images and fonts the review cannot check; we removed the plugin icon and the text pointing to it, so the package now has no image or font. Scan of 4340072: the only blocker is again "Needs a person's approval", still with no location. The security scan passed on every version. The credential-use finding is waived.

**What we checked for each example in the finding.** Sends data elsewhere, a key to a second domain, or fetches instructions from a server: no network calls, URLs fetched at run time, MCP or LSP servers or hooks; the only URLs are links in documentation. Runs a little-known package or installs another plugin: no packages, launchers or plugin commands (the build now fails on any). A lasting change to the user's machine: none; the setup skill is read-only and the user starts it. Where skills mention installing, publishing or sending data, they tell the model not to without the user's grant.

**Request.** Please have a person review commit 4340072, or tell us which specific file or text still requires approval so we can change it. Contact: [owner].
