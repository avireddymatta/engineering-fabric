# From 0.3.0-rc.2 to 0.3.0

What should be true before the release candidate becomes a stable release. **Stable means dependable, not proven better.** A gain in finished software is a separate claim and needs its own evidence.

No test campaign is planned. The evidence comes from ordinary development and from [feedback notes](FEEDBACK.md).

## Criteria

| area | ready when | today |
|---|---|---|
| **Real use** | used for normal work in at least two different applications over several weeks, including at least one large feature with approvals, stock, money or access rights | not started |
| **Reliability** | no session broken by the plugin; the guidance arrives once in long, compacted and cleared sessions; no unresolved serious defect | good in short tests; long real sessions not yet seen |
| **Compatibility** | works beside each project's own rules, skills and hooks; every conflict found is solved or documented | two existing applications tried once each |
| **Other coding agents** | not required for 0.3.0; what is known is written down and nothing more is claimed | [written down](COMPATIBILITY.md) for Codex and GitHub Copilot |
| **Choice of skills** | the notes show no repeated case of a needed skill staying silent, or of one starting without need | 10 of 10 and 2 of 2, single runs |
| **Working together** | several skills, project skills and the reviewer add to each other without repeating work | one large task |
| **Engineering results** | the notes hold real examples of rules found, defects prevented and defects escaped; no sign that Fabric makes results worse | 0.2 only |
| **Reviewer** | its findings are mostly real; false or trivial ones do not cost more time than they save | one run, no false defects |
| **Overhead** | about 2,300 tokens at the start of a session or fewer, and the developer does not find it slow or intrusive | measured; the experience over time is unknown |
| **Install and upgrade** | clean install, upgrade and going back work on Windows and Linux; macOS tried once or clearly named as untested | done on Windows and Linux; macOS untested |
| **Known limits** | the release notes list every open problem in plain words | done for rc.2; repeat for 0.3.0 |

## Deciding

Read the notes and go through the table once. Three results are possible:

- **Release 0.3.0**: every row is met, or its gap is small and named in the release notes.
- **Another candidate**: something needed fixing. Repeat only the checks that the fix touches.
- **Remove or replace**: a part gives trouble or no benefit. A smaller 0.3.0 is a good result.

A serious defect stops the release until it is fixed. Time alone does not make a release ready, and neither does the absence of notes: no notes means nothing is known.

How to publish: [RELEASING.md](RELEASING.md). Update the version, change log and release notes, and replace the words "release candidate".
