---
status: done
project: claude-design
date: 2026-11-07
related:
  - changes/2026-11-07-modular-flavours.md
  - reviews/2026-11-07-theme-audit.md
  - backlog/claude-design.md
---

# Components as CSS modules and a card registry: stage 2

Builds on [Modular flavours](2026-11-07-modular-flavours.md). The preview cards redefined the same scaffolding and
the same buttons, badges and terminals inline, with Tokyo Night values hard-coded, so they ignored every palette,
style and accent. Logos and marks were left out on purpose.

## What changed

- `design-system/components/`: twelve modules (`preview`, `button`, `badge`, `status`, `input`, `kbd`, `nav`, `tree`, `terminal`, `card`, `mesh`, `swatch`) plus the global `text` and `brand-mark` moved out of `base.css`. `components/index.css` imports them all.
- 21 preview cards converted to link `components/index.css` and `theme-picker.js`, keeping only tiny layout CSS inline. The colour, elevation and spacing cards now show the active flavour's roles with live-resolved values (`swatch.js`) and no longer say "Tokyo Night".
- `registry.js`: one manifest line per card or kit page. `index.html`: a gallery built from it with filters, a modules table, and one picker that drives every frame.
- `theme-picker.js` accepts `postMessage` state from a parent frame.
- `scripts/check-registry.py`: fails on unregistered pages, missing or unimported modules, ready cards that do not link the system, and hard-coded Tokyo Night colours.

## Class renames

Cards that now load every module through `components/index.css` could not keep bare names that would collide, so some
card-local classes were renamed (`.dot` to `.badge-dot`, the status glyph classes to `.st-*`, `.row` in the kbd card to `.kb-strip`,
bare `input` and `.filter` to `.input`, the feature icons to `.feat-icon`). No kit page links the modules yet, so none broke.

## Impact

- Existing kit pages are unchanged and keep working; they do not link `components/`.
- To style a page from the modules, link `colors_and_type.css` and `components/index.css`.

## Verification

- Dark default against the original for each of the 21 cards: 0 to 3.3% of pixels differ, except `color-base` (25.8%) and `color-accent` (35.4%), where tiles were added (borders, accent variants, status roles).
- No JS errors and no hard-coded palette colours on any converted card; `check-registry.py`: 36 items, 12 modules, 0 errors, 0 warnings.
- Gallery in headless Chromium: 36 tiles, group tabs and filter work, and one picker change reached 28 frames (the rest are the products kit and brand cards, which do not load the picker).
- Not covered: pixel comparison in light mode (the old cards never switched), and any run in Firefox or WebKit.
