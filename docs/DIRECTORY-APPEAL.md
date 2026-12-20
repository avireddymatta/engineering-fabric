# Draft appeal: engineering-fabric-skills (not sent)

Use only if the automated refusal remains after the corrected version is submitted. Route: developer portal, Submissions, the plugin, "Appeal this decision". One appeal per decision, by a member who can edit the plugin. Appeal before editing or resubmitting the refused version; a new commit replaces it. Fill in the bracketed items from the portal.

---

Plugin: engineering-fabric-skills, version 0.1.0 [and commit]. Submitted by [organization]. Status shown: [paste].

**What it is.** A text-only set of skills and one agent definition that guide a coding agent through engineering work: sizing a change, asking the right questions, security review, testing, debugging and reporting. The package contains Markdown and JSON only. It has no hooks, scripts, MCP or LSP servers, dependencies, binaries or network calls. It reads and stores no data and needs no credentials.

**What the findings were.** [Paste the exact findings.] We reviewed each:

1. `ci-and-containers.md` mentioned a package manager's production-dependency flag as advice for container builds. It was not a command to run and changed no setting. We have reworded it to name no command.
2. `review-checklist.md` is a list of code patterns a reviewer should look for (for example shell execution built from input). It contains no download or run instruction. We reworded the bullets to avoid command-like text.
3. The `setup` skill previously offered to append a short instruction block to a user's `CLAUDE.md` after the user said yes. We made it read-only; the user pastes the block in themselves.
4. Credential wording is security guidance that tells reviewers to look for leaked secrets, and it reads none.

**Why it is within the policy.** It performs no action on its own: no installation, no download, no remote instruction retrieval, no persistent configuration change, no data sent anywhere. Where the skills mention installing or sending, they tell the model not to without the user's explicit grant. The README states this.

**Request.** Please review the corrected version [commit], or tell us which specific text still requires approval so we can change it. Contact: [owner].
