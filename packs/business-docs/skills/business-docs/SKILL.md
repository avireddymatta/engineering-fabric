---
name: business-docs
description: "Use when someone asks for a work document others will read, approve or act on: engineering report, design document, status report, decision memo, proposal or spec, as Word, PDF, PowerPoint, Excel or shared Docs. Picks the format and document skill, supplies a template and a quality check. Not for code changes or casual notes."
argument-hint: "[report | design-doc | status | decision | proposal] [topic]"
---

# Business documents: right format, house structure, checked

This skill decides **what** the document says and how it is structured. The official document skills on the user's account decide **how the file is built**. Do not copy or re-implement them.

## 1. Pick the format, then the producer

| the reader will | format | produced by |
|---|---|---|
| edit, comment, track changes, sign off in Word | `.docx` | the official Word skill (docx) |
| read or print a fixed, final copy; fill or merge forms | `.pdf` | the official PDF skill (pdf) |
| be presented to in a meeting | `.pptx` | the official PowerPoint skill (pptx) |
| work with numbers: filter, recalculate, chart | `.xlsx` | the official Excel skill (xlsx) |
| comment and edit together in the browser | shared doc | the official Docs skill (docs), when it is available |
| read it in the repository next to the code | Markdown | written directly; no producer needed |

Rules: one primary format per document. Numbers that someone will recalculate go in a spreadsheet, linked or attached, not pasted as an image. A persuasive deck for an outside audience is the `slides` skill; a status or decision deck is this skill plus the PowerPoint producer. If the producer skill is not available, write Markdown and say which format was intended.

## 2. Pick the kind and its template

| kind | use when | template |
|---|---|---|
| engineering report | something was investigated, measured, or went wrong, and the reader needs findings and what to do | `templates/engineering-report.md` |
| design document | a change is proposed and needs review before building | `templates/design-doc.md` |
| status report | regular progress to people who did not do the work | `templates/status-report.md` |
| decision memo | someone must choose between options, or a choice must be recorded | `templates/decision-memo.md` |
| proposal | asking for time, money or approval for new work | `templates/proposal.md` |

A spec for software is a design document with the "Requirements" and "Interfaces" sections filled in fully. A post-incident review is an engineering report.

## 3. Write it in the house style

Full rules with examples: `references/house-style.md`. The core:

1. **Bottom line first.** The first paragraph says the conclusion, the decision needed, or the status, in plain words. A reader who stops there acts correctly.
2. **One reader in mind.** Name them at the top (who, what they already know, what they will do with this). Cut what they do not need.
3. **Facts carry their source.** Every number has a unit, a date or period, and where it came from. A measured fact, an estimate and an assumption are labelled as such.
4. **Short declarative sentences.** Plain words. Define every abbreviation once. No unexplained internal ids.
5. **Options are fair.** Each option gets its real strengths. The recommendation says what would change it.
6. **Asks are explicit.** Who must do what, by when.
7. **Tables for comparison, prose for reasoning, diagrams for structure and flow.**
8. **Length is earned.** A one-page answer beats a ten-page one. Detail goes to an appendix.

## 4. Ask only what changes the document

Before drafting, check the request and any files for: reader, purpose, decision needed, deadline, format. Ask only for what is missing and changes the outcome, in one batch, each with a recommended default. Otherwise state assumptions in one line and write.

## 5. Check before hand-off

Run `references/quality-checklist.md`. At minimum:

- The first paragraph alone is enough to act on.
- Every number traced to a source; every date absolute (no "next Tuesday").
- Nothing invented: no made-up figures, quotes, names or commitments. Gaps are marked `[TO CONFIRM: ...]`.
- No confidential or personal data that the reader should not see.
- The producer skill's own verification ran (it renders or opens the file); say what was checked.

## Done means

- Format and producer named with one line of reason; kind and template named.
- File path (or doc link) given; open `[TO CONFIRM]` items listed in the reply.
