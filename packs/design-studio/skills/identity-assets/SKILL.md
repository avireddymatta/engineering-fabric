---
name: identity-assets
description: Logo, corporate identity and icon work - offline search of 55 logo styles, 55 colour palettes, 55 industry guides, 50 identity deliverables (business card, letterhead, signage, vehicle, apparel), mockup contexts and 15 icon styles to write a design brief; plus generators that create logos, identity mockups and SVG icons through paid external image models. Type /identity-assets when you want a logo or identity brief, mockups of a brand on real objects, or an icon set.
disable-model-invocation: true
argument-hint: "[logo | cip | icon] [brand or prompt]"
license: MIT
---

# Identity assets: logos, identity mockups, icons

Two halves, with different rules.

| half | scripts | cost and risk |
|---|---|---|
| **brief** (search, offline) | `scripts/logo/search.py`, `scripts/cip/search.py` | none: Python 3 standard library, reads local CSV files |
| **generate** (external service) | `scripts/logo/generate.py`, `scripts/cip/generate.py`, `scripts/icon/generate.py` | **calls an external service; needs the user's key; never run without a grant.** Each run costs money and sends the prompt and brand name to a third party |

`scripts/cip/render-html.py` is offline: it builds an HTML presentation from mockup images already on disk.

## 1. Write the brief (always first, always offline)

```bash
python scripts/logo/search.py "<industry> <2-3 style words>" --design-brief --brand-name "Name"
python scripts/logo/search.py "<words>" --domain style|color|industry
python scripts/cip/search.py "<industry or style words>" --cip-brief --brand "Name"
python scripts/cip/search.py "<words>" --domain deliverable|style|industry|mockup
```

Turn the results into a one-page brief: the mark's idea, style, palette with reasons, typeface direction, where it will appear, what to avoid. Guides: `references/logo-design.md`, `references/logo-style-guide.md`, `references/logo-color-psychology.md`, `references/cip-design.md`, `references/cip-deliverable-guide.md`, `references/cip-style-guide.md`, `references/icon-design.md`. Colour and type choices follow the `design-studio` house rules (no reflex defaults; contrast checked).

Many jobs end here: the brief goes to a designer, or the mark is drawn by hand as SVG.

## 2. Generate (only with an explicit grant)

Before the first call, tell the owner: which service, which model, how many images, that it is billed to their key, and that the prompt leaves the machine. Proceed only on a yes.

Setup (the owner does this; never read or print their key files):

```bash
python -m pip install google-genai pillow     # Gemini; the MuAPI and MartLLM providers need no extra package
```

Keys come from the environment: `GEMINI_API_KEY` (or `GOOGLE_API_KEY`), `ATLASCLOUD_API_KEY`, `MUAPI_API_KEY`, `UBERLLM_API_KEY`. The scripts also read `.env` files in the skill folder, `~/.claude/skills/` and `~/.claude/`; this library's copy imports only those named keys from them (upstream imported every key).

```bash
python scripts/logo/generate.py --brand "Name" --style minimalist --industry tech [--provider gemini|atlas|muapi|uberllm]
python scripts/cip/generate.py --brand "Name" --logo <logo.png> --deliverable "business card" --industry consulting [--model flash|pro]
python scripts/cip/generate.py --brand "Name" --logo <logo.png> --industry consulting --set     # full set: many billed calls
python scripts/cip/generate.py --brand "Name" --deliverable "letterhead" --prompt-only        # shows the prompt, no image call
python scripts/icon/generate.py --prompt "settings gear" --style outlined [--batch 4] [--sizes "16,24,32,48"] --output-dir ./icons
python scripts/cip/render-html.py --brand "Name" --industry consulting --images <mockup folder>
```

- Logos: deliver the master on a white background, plus a transparent or SVG version when asked. Offer an HTML preview in one line; do not block on it.
- Icons: the generator asks a text model for SVG markup. Check every SVG renders, uses `currentColor` or tokens, and has a consistent viewBox and stroke.
- Model ids drift: image model names in the scripts (for example `gemini-2.5-flash-image`, `gemini-3-pro-image`, `gemini-3.1-pro-preview`) can be retired by the provider. Override with `GEMINI_FLASH_IMAGE_MODEL` / `GEMINI_PRO_IMAGE_MODEL`; check the provider's current model list when a call fails with "model not found".
- A failure is reported with its error text. Do not patch the scripts unless the owner asks.

## 3. Check every generated asset

Readable at 16 px (icons) and 32 px (logo mark); works in one colour; no stray text or artefacts; contrast against light and dark backgrounds; trademark caution: a generated mark is not cleared for registration, and the owner should hear that.

## Files

| path | what |
|---|---|
| `data/logo/*.csv` (3), `data/cip/*.csv` (4), `data/icon/styles.csv` | the search databases |
| `scripts/logo/core.py`, `scripts/cip/core.py` | BM25 search engines |
| `scripts/**/tests/` | upstream pytest suites (not run by the library; read a test before running it) |
| `references/logo-prompt-engineering.md`, `references/cip-prompt-engineering.md` | prompt patterns for the generators |
| `LICENSE-MIT.txt` | upstream MIT licence |
