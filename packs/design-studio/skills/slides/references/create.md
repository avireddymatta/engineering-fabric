# Create a persuasive HTML deck

Library rewrite (2026-12-20). The upstream file was a one-line stub that pointed back to the `slides` skill itself, so it held no workflow. This version assembles the steps the upstream `design-system` skill described for its slide system.

Task: the arguments after `create` (topic and, optionally, slide count).

## Steps

1. **Pin the context.** Audience, the one decision you want from them, the setting (pitch, sales call, board, all-hands, launch), the time slot, slide count (default 9). Ask only for what is missing and matters.
2. **Pick a strategy.** `python ../design-system/scripts/search-slides.py "<context words>" -d strategy`, then read the match in `slide-strategies.md`. Write the slide list: one line per slide with its purpose and the emotion beat ("what is" frustration against "what could be" hope; pattern breaks near one third and two thirds).
3. **Per slide, pick the shape.** `search-slides.py "<slide goal>" --context --position <n> --total <count>` gives layout, type scale, colour treatment and background. Copy formula: `-d copy`. Chart type: `-d chart` (check its "when to avoid").
4. **Tokens.** The deck reads `assets/design-tokens.css`. If the project has none, create them with the `design-system` skill from the brand's colours and fonts.
5. **Build.** Start from `html-template.md`; lay out with `layout-patterns.md`; write the copy with the chosen formula. Either hand-build, or write a JSON slide list and run `generate-slide.py --json <file> --output <path>` (pitch-style types only), then edit.
6. **Validate.** `python ../design-system/scripts/html-token-validator.py --type slides <deck.html>` and fix every hard-coded colour, font or size it reports.
7. **Look at it.** Open the deck at 1920 by 1080 and at a laptop width; step through every slide with the keyboard; check chart labels, contrast and text size from the back of a room (24 px or more).
8. **Report.** Strategy used, slide list, file path, validator result, and every placeholder still waiting for real content.

## Never

- Invent metrics, logos, testimonials or customer names.
- Ship the `--demo` deck content.
- Use the persuasive structure for a status or decision deck; that is the `business-docs` skill's job.
