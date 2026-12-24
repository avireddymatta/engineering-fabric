# Engineering Fabric 0.2.0-rc.1

> **History.** Describes 0.2.0-rc.1 only. Files, skills and packs named here may no longer exist; they are in the tag `v0.2.0-rc.1`. Current: [README](../README.md).

**Engineering judgement, where it matters.** A release candidate with a much smaller core. It loads guidance only when a change carries a real risk and stays out of everyday work.

## What changed since 0.1

- **Seven short skills instead of 25.** Each loads only on its risk: access, stored data, money and approvals, metrics and AI, screens, unfamiliar business rules, and testing when you ask.
- **No hooks in the core,** and no coordinator before every change.
- **An independent reviewer, only when you ask.** Say "have this independently tested".
- **73% less always-on text** than 0.1 (about 1,120 tokens instead of 4,160). This is not a cut in total tokens.
- **The longer guides moved** to an optional pack, `engineering-fabric-specialists`.
- **28 script and hook defects fixed,** each with a regression test. The most serious: setup could delete your own text in `CLAUDE.md`.
- Every skill header is now valid YAML.

## What we measured

Single runs with Claude Sonnet 5.6, plain Claude against 0.2:

| | Plain | 0.2 |
|---|---|---|
| Refund: another tenant's order refused exactly like a missing one | 0 of 3 | 8 of 8 |
| Approval: another tenant's request refused exactly like a missing one | 0 of 3 | 10 of 10 |
| AI feature answers clearly when the AI service fails | 0 of 3 | 8 of 8 |
| Planted defects found in small apps | 77 of 78 | 77 of 78 |

It does not make Claude better at ordinary coding, and one large build cost clearly more. Samples are small, and we ran the tests ourselves. Everything, including what failed: [Evidence](https://github.com/avireddymatta/engineering-fabric/blob/v0.2.0-rc.1/docs/EVIDENCE.md).

## Install

```
claude plugin marketplace add avireddymatta/engineering-fabric#v0.2.0-rc.1
claude plugin install engineering-fabric@engineering-fabric
```

Then once, in a session: `/engineering-fabric:setup`, and start a new session.

**Coming from 0.1:** follow the [upgrade steps](https://github.com/avireddymatta/engineering-fabric/blob/v0.2.0-rc.1/docs/MIGRATION.md). The old `CLAUDE.md` block names a skill that has moved.

## Known limits

Tested with Claude Code on Windows 11 and Ubuntu. macOS is untested. The text-only directory edition is still 0.1.
