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

## Not covered

`site-footer` has no version, licence or sibling products: the package footer does not carry them. Hero, section and
the eyebrow policy are still open in the backlog.
