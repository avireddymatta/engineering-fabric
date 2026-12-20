# Sources: business-docs

Original work for the library. Nothing was copied.

| source considered | decision | why |
|---|---|---|
| Official document skills on the user's account: docx, pdf, pptx, xlsx, docs (Anthropic, account-synced) | referenced by name as the producers; not copied | the user's instruction: their licences and availability are separate, and they update on their own |
| Anthropic `doc-coauthoring` (upstream `anthropics-skills`, commit c82f95bc9d46711013adb11f692bcd915f559ce0) | not used, not read for wording | no licence file; the library does not copy from it |
| Anthropic `internal-comms` | not used | not needed for the five document kinds the user listed |
| `slides` skill in the design-studio pack (this library) | referenced for persuasive HTML decks | keeps persuasive and factual decks apart |

The templates (engineering report, design document, status report, decision memo, proposal), `references/house-style.md` and `references/quality-checklist.md` are original, written from common professional practice. The number rules (unit, period, denominator, source; measured against estimated against assumed) follow the user's stated reporting preferences for plain, decodable writing, generalised so they contain nothing project-specific.
