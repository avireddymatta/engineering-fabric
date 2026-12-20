---
name: banner-design
description: Fixed-size marketing images built in HTML/CSS and exported to PNG - social covers and headers, ad banners, website heroes, print banners, and social post images for Instagram, Facebook, X, LinkedIn, YouTube, Pinterest and TikTok - with exact platform sizes, safe zones, 22 art directions and two or three options per request. Type /banner-design when you need a banner, cover, ad or social image at a specific size.
disable-model-invocation: true
argument-hint: "[platform or size] [style] [content]"
license: MIT
---

# Banner and social image design

Make the image in HTML/CSS at the exact target size, export it to PNG, check it at that size. No sibling skills or scripts are required. Browser research, image generation and screenshot tools are used only when the runtime provides them and the owner allows it.

References: `references/banner-sizes-and-styles.md` (sizes, safe zones, 22 art directions) and `references/social-photos-design.md` (social post sizes, HTML template, four screenshot methods, platform tips).

## 1. Settle the brief

From the request and any brand files, fill in: purpose, platform and size, headline, supporting copy, call to action, logo, brand colours and fonts, style, number of options (default 3). Ask only for what is missing and matters, in one batch, each with a recommended default. Use supplied brand rules; never invent them.

## 2. Choose two or three art directions

Read the size reference for the target format. Pick complementary directions and give one line each on how it serves the purpose. Need palette or font ideas: the `ui-ux-pro-max` skill (`--domain color`, `--domain typography`).

## 3. Build each option

- Exact pixel dimensions from the reference; critical content inside the central 70 to 80 percent (safe zone).
- At most two typefaces; headline 32 px or more; body 16 px or more; text contrast at least 4.5:1.
- One call to action, an action verb, at least 44 px tall.
- Ads: keep text under about 20 percent of the image (Meta reduces delivery of text-heavy ads).
- Visuals: owner-supplied or properly licensed assets first; CSS-built gradients, shapes and type next; generated imagery only through a tool the user has authorised. Keep generated imagery free of text so the copy stays editable.
- Compose headline, copy, call to action and logo in HTML over the visual.

## 4. Export and check

1. Render each option in a browser at the exact size (device scale factor 2 where the tool supports it; wait for fonts to load).
2. Capture the element as PNG. Methods, from simplest: Chrome headless, the runtime's browser tool, Playwright, Puppeteer (`references/social-photos-design.md` section "Screenshot Export"). No capture tool: deliver the HTML and say PNG export is pending.
3. Check pixel size, safe-zone crop, font rendering, readability at thumbnail size and file-size limits.

Output layout (adjust to the project's asset folder if it has one):

```
assets/banners/<campaign>/<style>-<width>x<height>.png
```

Kebab-case names; prefix `YYMMDD-` for time-bound campaigns.

## 5. Present

Show the options side by side with: style name, the image (or HTML preview), the one-line rationale, path and size. Iterate on feedback.

## Quick sizes

| platform | type | px |
|---|---|---|
| Facebook | cover | 820 x 312 |
| X | header | 1500 x 500 |
| LinkedIn | personal banner | 1584 x 396 |
| YouTube | channel art | 2560 x 1440 |
| Instagram | post / portrait / story | 1080 x 1080 / 1080 x 1350 / 1080 x 1920 |
| Facebook, LinkedIn, X | link or post image | 1200 x 630 / 1200 x 627 / 1200 x 675 |
| Pinterest | pin | 1000 x 1500 |
| YouTube | thumbnail | 1280 x 720 |
| Google Ads | medium rectangle / leaderboard | 300 x 250 / 728 x 90 |
| Website | hero | 1920 x 600 to 1080 |

Platforms change sizes; when a size matters for a paid placement, confirm it on the platform's current help page.

## Print

300 DPI, CMYK, 3 to 5 mm bleed. HTML exports are RGB: say so, and hand print files to a tool that converts colour, or to the printer, with that note.

## Done means

- Every option exported (or marked pending) at the exact size and checked.
- Brand rules used were supplied, not invented; generated imagery only with authorisation.
