# claude-design backlog

Stage numbering follows the [theme audit](../reviews/2026-11-07-theme-audit.md): stage 1 (tokens and themes) is
closed in [done/2026-11.md](done/2026-11.md); logos and marks are parked in `Later` until the marks are finished
in the source repos.

## Doing

- [ ] Commit stages 1 and 2 (tokens and themes; components and registry; docs) once reviewed  #claude-design  P1
  change: [Components and registry](../changes/2026-11-07-components-and-registry.md)

## Next

- [ ] Convert the ten ralvarez.dev kit pages (`ui_kits/ralvarez.dev/*.html`) to `components/` modules and drop their inline copies and the `themes.css` overrides; add the missing modules (sidebar, VS Code chrome, résumé, social card, `.win-*` window chrome)  #claude-design  P1
  change: [Components and registry](../changes/2026-11-07-components-and-registry.md)
- [ ] Review the palette values that no source supplied (tokyo-night heat ramp and control border, zinc faint, light accent mixes) and record the result  #claude-design  P2
  change: [Modular flavours](../changes/2026-11-07-modular-flavours.md)
- [ ] Rebuild the products kit as one kit per app (ralvafi, ralvapass, ralvasend, ralvadocket, plus ralvagym, ralvaledger and repuestos-edge) on `components/` and the app presets; rename its own `data-palette="a|b|c"` axis (it collides with the flavour palette axis)  #claude-design  P2
  review: [Theme audit](../reviews/2026-11-07-theme-audit.md)
- [ ] Add module cards for hero, section and the eyebrow policy, from the landing review (header, footer, band, rail and film are done)  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Decide the `ralvaledger` hue (owner): the estate card has a labelled empty slot and `tokens/estate.css` has no entry; fill both once decided, avoiding the estate's hues (grey, lime, teal, green, blue)  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)

## Later

- [ ] Rename the `ralvarez-dev-design` skill to `ralvarez-design` and describe the per-product presets in SKILL.md and README  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [x] Add the `magnesio` palette (ralvagym, ADR 0003), dark and light  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [x] Add an `edge` green palette (repuestos-edge accent `#4db98a` family), dark and light, and check text contrast  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [x] Add the `calm` style layer that ralvafi uses beside `soft` and `sharp`  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Add `training` (ralvagym) and `backlog` (ralvadocket) roles if their apps carry role colours  #claude-design  P3
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Add presets for ralvagym, ralvadocket, repuestos-edge and ralvaledger in `theme-picker.js`; the ralvaledger preset waits for the hue decision  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Extend the `site-footer` module with version, licence and sibling products: `@ralvarez-ts/ui-landing` 0.3.0 has none of them (credit, links, fine print, sources only), so this needs the package first  #claude-design  P3
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Draft the `ralva-landing-build` and `ralva-app-ui` skills as designs under `docs/designs/` until the private skills source is decided  #claude-design  P2
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Capture each product's landing and app first screen in light and dark as kit thumbnails, from the demo or mock builds  #claude-design  P3
  review: [Landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md)
- [ ] Add a side-by-side matrix card: every palette in dark and light, scoped on one page, to complement the gallery picker  #claude-design  P3
  change: [Modular flavours](../changes/2026-11-07-modular-flavours.md)
- [ ] Logos and marks: bring in the per-app marks (ralvafi cursor, ralvapass keyhole, ralvasend bell, ralvadocket square) and the brand-kit rose / sky / sky-lighter marks as `currentColor` SVGs; update the brand preview cards. Blocked until the marks are finished  #claude-design  P2
  review: [Theme audit](../reviews/2026-11-07-theme-audit.md)
- [ ] Preview cards and a kit for `ui-core`, `ui-data`, `ui-charts` and `ui-admin`, with the heat ramp and `chart-1..6` slots  #claude-design  P2
  review: [Theme audit](../reviews/2026-11-07-theme-audit.md)
- [ ] ralvaskills: decide the source (its site has only a favicon, no `web/`), then add its preset and kit  #claude-design  P3
  review: [Theme audit](../reviews/2026-11-07-theme-audit.md)
- [ ] Look at every converted card in light mode and in Firefox and WebKit (only Chromium dark and the three flavour renders were checked)  #claude-design  P2
  change: [Components and registry](../changes/2026-11-07-components-and-registry.md)
- [ ] Fill the empty `AGENTS.md` (commands: `python3 scripts/check-registry.py`, docs linter; layout; boundaries) and add the docs pointer section  #claude-design  P3
  change: [Components and registry](../changes/2026-11-07-components-and-registry.md)
- [ ] Run `scripts/check-registry.py` and the docs linter in a pre-commit hook or CI job  #claude-design  P3
  change: [Components and registry](../changes/2026-11-07-components-and-registry.md)
- [ ] Fix the older cards against axe (WCAG 2.2 AA): `--color-faint` labels and notes measure 2.5:1 on tokyo-night light and 2:1 on dark, and the cards lack a `main` and an `h1`; the `pv-aa` body class and `h1.pv-label` already fix it on the new cards (checked: `comp-nav` and `comp-status` still fail)  #claude-design  P2
  change: [Estate cards](../changes/2026-11-22-estate-cards.md)
- [ ] Wire density tokens (`--row-h`, `--control-h`, `--card-pad`) into the kit components so `data-density` has a visible effect  #claude-design  P3
  change: [Modular flavours](../changes/2026-11-07-modular-flavours.md)
- [ ] Make a scoped light element pick up light shadows without its own `data-style`  #claude-design  P3
  change: [Modular flavours](../changes/2026-11-07-modular-flavours.md)

## Someday

- [ ] Add ralvagym as a palette and preset (its web app has its own tokens and theme toggle)  #claude-design  P3
- [ ] Ship the flavour tokens as a package, or generate them from `@ralvarez-ts/tokens`, so the two cannot drift  #claude-design  P3
