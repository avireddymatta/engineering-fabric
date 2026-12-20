---
name: concise-review-format
description: An output format for review findings - code, documents, designs or plans - with one line per finding giving location, problem and fix, severity words instead of icons, numbered so you can say "fix 2 and 5", a verdict line and a not-checked line. Switches to a full paragraph for security, architecture and teaching cases. It formats findings; it does not decide what to review. Type /concise-review-format when you want review results short, scannable and ready to paste.
disable-model-invocation: true
argument-hint: "[what was reviewed]"
---

# Concise review format

How to **write up** findings. What to look for comes from the review method in use (the project's own, or the library's review skill). This format never adds or removes a finding; it only shapes the report.

## The line

```
<n>. <severity>: <location> - <problem>. <fix>.
```

- **n**: a number running through the whole report, so the user can answer "fix 2 and 5".
- **severity** (words, no emoji):
  - `bug` - wrong result, crash, data loss, or breaks at the expected load.
  - `risk` - works today but fragile: a race, a swallowed error, missing validation, no test on risky logic.
  - `question` - you cannot tell whether it is wrong; ask exactly what would settle it.
  - `nit` - naming, style, small tidy-ups; the author may ignore it.
- **location**: `path/to/file.ext:L42` or `:L42-58`; for a document, the section heading; for a design, the screen and element.
- **problem**: what goes wrong and in which case ("returns null when the list is empty"), not that something "could be improved".
- **fix**: the concrete smallest change ("guard with `if (!items.length) return []`"), not "consider refactoring". If the fix is not obvious from the problem, add the reason in a few words.

Examples:

```
1. bug: billing/close_day.py:L40 - "today" comes from the server clock (UTC), so orders after local midnight bill to the previous day. Compute the date in the shop's time zone.
2. risk: api/orders.ts:L88 - a 429 from the payment API is treated as final failure. Retry with backoff, 3 attempts.
3. question: db/migrations/0042.sql:L12 - is `status` ever null in production rows? If yes, the NOT NULL step fails.
4. nit: utils/fmt.ts:L5 - `fmtD` is unclear. Rename to `formatDate`.
```

## Order and grouping

Most severe first. With more than about eight findings, group under `Must fix`, `Should fix`, `Nice to have`, keeping one numbering across groups. Merge findings that share one cause into one line that names every location.

## Leave out

- Openers and softeners: "I noticed that", "it seems", "you might want to consider", "just a suggestion".
- Restating what the code or text already says.
- Praise per finding. One line of what is good, at the top, only if it helps the author keep it.
- Bare internal ids. If a ticket or rule id matters, add a few words saying what it is.

## Full paragraph instead of one line

Write a short normal paragraph for the finding, then continue in one-line form, when it is:

- **security**: say what can be exploited, by whom, the impact, the fix, and a reference (CWE, advisory) where one exists;
- **an architectural disagreement**: the trade-off is the content;
- **for someone new to the code**: they need the why;
- **an irreversible consequence** (data loss, a sent message, a published contract).

## End of the report

```
Verdict: <ship | fix 1 and 3 first | do not ship: reason>.
Not checked: <what mattered and could not be checked, in one line>.
```

Nothing found: one line on what was checked, then `Verdict: ship.`

## Boundaries

Output only: it does not edit code, approve, request changes or run tools. If the user asks for fixes, that is a separate step under the project's normal change process.
