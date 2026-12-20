# House style for work documents

Original guidance for the library. It applies to every kind of document in this skill and to any format.

## Structure

- **Bottom line up front.** Conclusion, decision needed or status in the first paragraph. Reasoning follows. Appendix holds raw detail.
- **Headings are statements where possible.** "Approvals are slow because of manual routing" tells more than "Analysis".
- **One idea per paragraph**, first sentence carries it.
- **Tables** for anything compared across the same attributes. **Lists** for steps and parallel items. **Prose** for reasoning and trade-offs. **Diagrams** for structure, flow and timelines.

## Sentences

- Short and declarative. Active voice: who does what.
- Plain words. Prefer "use" to "utilise", "about" to "approximately", "now" to "at this point in time".
- Every abbreviation spelled out on first use. No internal ids without a few words saying what they are.
- No filler openers ("It is important to note that"), no hedging stacks ("may potentially").
- No metaphor where a fact will do. A reader should never have to decode a sentence.

## Numbers

| rule | not | but |
|---|---|---|
| unit always | "latency is 40" | "p95 latency is 40 ms" |
| period and date | "errors went up" | "errors rose from 12 to 31 per day between 2026-11-01 and 2026-11-30" |
| denominator | "5 failed" | "5 of 212 runs failed" |
| source | "usage is 30%" | "usage is 30% (billing export, November)" |
| precision fits the evidence | "38.4721%" from 13 samples | "about 4 in 10 (13 samples)" |
| absolute dates | "next Friday" | "2026-12-26" |

Label each claim as **measured** (we ran or counted it), **estimated** (calculated from stated inputs) or **assumed** (believed, not checked).

## Fairness and honesty

- Give each option its real strengths; a straw man discredits the recommendation.
- Report what did not work and what was not checked.
- Never invent figures, quotes, names, dates or commitments. Mark gaps `[TO CONFIRM: what, from whom]`.
- Separate facts from opinions: "The test failed 5 of 212 times" is a fact; "the test is unreliable" is a judgement built on it.

## Diagrams

- A title that says what the diagram shows.
- Boxes named by what they are to the reader, not by code names.
- Arrows labelled with what moves (data, request, approval).
- Fits on one page; split rather than shrink.
- Text diagrams (ASCII or Mermaid) are fine in Markdown; the producer skill can render them for Word, PDF or slides.

## Length

| kind | usual length |
|---|---|
| decision memo | 1 to 2 pages |
| status report | 1 page |
| engineering report | 2 to 6 pages plus appendix |
| design document | 3 to 10 pages plus appendix |
| proposal | 2 to 8 pages plus appendix |

Over the usual length: say why in the summary, or cut.

## Audience variations

- **Executive reader:** summary, asks, risks, cost. Detail on request.
- **Engineering reader:** method and evidence matter; include commands, versions, data sources.
- **Client reader:** their terms, their outcomes; no internal names; check what may be shared.
