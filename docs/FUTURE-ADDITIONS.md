# Possible future additions (not in the first release)

Nothing here ships until its redistribution rights are established and a maintainer has reviewed it.

## Domain modules from the ECC repository

Eight modules (quality and non-conformance, customs and trade compliance, production scheduling, returns and reverse logistics, inventory and demand planning, carrier relationship management, logistics exception management, energy procurement) were prepared as an optional domain pack and then held back.

What was found on 2026-12-20, from the upstream repository `affaan-m/ECC` (pinned in `upstream/sources.json`):

- The repository's licence file is MIT (Copyright (c) 2026 Affaan Mustafa).
- Each module's own frontmatter says `license: Apache-2.0`, `author: evos`, `origin: ECC`.
- No NOTICE file and no statement explains the difference, and the author could not be identified from the repository.

Both licences are permissive, so redistribution with attribution is plausible, but the inconsistency is unresolved. Before reintroducing: ask the ECC maintainers which licence applies and who holds the copyright, ship the matching licence text and attribution, and re-run the privacy scan. The upstream pin and the source row stay in `upstream/sources.json` so a later release can pick this up.

## Google Fonts catalogue for the design pack

The upstream design skill ships a font catalogue generated from the Google Fonts repository's metadata. That repository has no licence at its root (each font family has its own), so the catalogue was dropped. It can be regenerated locally by a user from the source; a clean alternative would be a small catalogue authored from the Google Fonts developer API terms.

## Engineering references derived from private project practice

Five reference files abstracted from a private project were removed from the first release. Independent replacements were written from public methods (state transition testing and decision tables, Nielsen's heuristics, "parse, don't validate"). Replacements for the review defect-class list and the verification principles were not written; the skills carry the short rules in their main text.
