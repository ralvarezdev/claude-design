---
status: done
project: claude-design
date: 2026-11-22
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
  - backlog/claude-design.md
---

# Estate cards: landing chrome, palette, motion

Follows the [landing pages estate review](../reviews/2026-11-21-landing-pages-estate-review.md), which found the
landing chrome forked five ways and six accents with no rule. `@ralvarez-ts/ui-landing` 0.3.0 now owns the chrome, so
the design system shows it.

## Why

A page built from the system had no header, footer, band, rail or film to copy, and the landings carried their own
colour and motion values. Each card below mirrors the real markup and classes, so a designer and the package cannot
disagree.

## Landing chrome

- Modules `site-header`, `site-footer`, `band`, `section-rail`, `film` in `design-system/components/`, with the
  package's class names (`ui-site-header__bar`, `ui-band-status`, `is-filming`, ...). Tokens are the system's
  (`--color-*`), not the package's role names.
- `tokens/roles/band.css`: the band's inverse surface and status colours. They are fixed zinc, as in the package, and do
  not follow `data-palette`. The default band here is light, because the system's default page theme is dark.
- Five cards: `comp-site-header` (live menu disclosure plus a 390 px frame with the menu open), `comp-site-footer`,
  `comp-band`, `comp-section-rail` (a specimen forced visible: the real rail only shows from 1360 px) and `comp-film`
  (a port of the engine's play, pause and replay contract).
- `components/preview.css`: `body.pv-aa` sets the label and note colour to `--color-muted`. The default `--color-faint`
  measures 2:1 on tokyo-night dark and failed axe `color-contrast` on every new card. Existing cards are unchanged.

## Estate palette

- `tokens/estate.css`: the mark or accent colour and the page of ralvafi, ralvapass, ralvasend, ralvagym, ralvadocket,
  repuestos-edge and ralvarez.dev, dark and light, each copied from the product's own tokens (the file header lists the
  paths). ralvapass and ralvasend have no accent hue, so their entry is their ink. Nothing is invented.
- `preview/palette-estate.html`: every product on its own page with the live hex and its non-text contrast, and the
  ralvadocket / ralvafi collision measured in OKLab: hues 217.3 and 213.5 degrees in dark (distance 0.157), 216.8 and
  217.8 in light (distance 0.017, about the smallest difference anyone notices). ralvafi's actions are ink; its teal is
  the mark and data hue.
- `ralvaledger` is a labelled empty slot. No hue is proposed; the owner decision stays open in the backlog.
- The review said the ralvagym app is teal on cool grey. Its web tokens are now Magnesio (`--series` `#c5f03a` dark,
  `#507200` light), the same as the landing, so the app no longer differs.

## Motion

- `tokens/foundation.css`: `--duration-1..4` = 160 / 320 / 640 / 1100 ms (the scale ralvafi, ralvasend and ralvagym
  define), `--duration-theme` 520 ms and `--ease-in-out` (`useTheme` defaults), `--duration-count` 1200 ms and
  `--ease-out-quart` (the CSS twin of `film.ts` `easeOut`, within 0.006 of `1 - (1 - p)^4`), `--stagger` 70 ms.
  `--ease-out` was already the curve all five landings share. `--duration-fast|base|slow` stay for component hover.
- Under `prefers-reduced-motion: reduce` every duration, `--t-*` and `--stagger` is 0, and the `.caret` blink stops
  (`components/text.css`). Scripted motion stays behind `html.has-motion`.
- Cards `motion-tokens` and `motion-reduced`, checked with the media feature emulated: durations resolve to 0 ms, the
  count-up writes `1,284` at once, the caret has `animation-name: none`, nothing is left hidden.
- `section-rail` now reads `--duration-1`. The package's `section-rail.css` reads `--duration-2` with a 160 ms
  fallback, so the three landings that define 320 ms get 320 ms and ralvadocket gets 150 ms: the fallback is step 1 of
  the scale, not step 2. Worth a fix in the package.

## Agent guide

`AGENTS.md` is filled: purpose, the three commands, layout, the conventions that the code alone does not teach (module
and card edits, scoped specimens, axe rules, motion, sourcing values) and boundaries. It points at `docs/README.md`
instead of restating the docs conventions.

## Not covered

`site-footer` has no version, licence or sibling products: the package footer does not carry them. Hero, section and
the eyebrow policy are still open in the backlog.
