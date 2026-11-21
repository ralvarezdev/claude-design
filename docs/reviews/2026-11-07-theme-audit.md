---
status: done
project: claude-design
date: 2026-11-07
related:
  - changes/2026-11-07-modular-flavours.md
  - backlog/claude-design.md
---

# Theme, token and mark audit

Stage 0 of the refresh: what the shared packages and the apps define today, and what this
design system covers. Decisions at the end are still open.

## Sources read

- `ralvarez-ts/tokens` (`tokens.css`, `soft.css`, `sharp.css`)
- `ralvarez-ts/ui` (`ThemeProvider`, package styles), `ralvarez-ts/charts`
- App web styles: ralvafi, ralvapass, ralvasend, ralvadocket (ralvaskills: site favicon only)
- `ralvarez-brand-kit` (org marks) and the per-app marks

## Axes the packages define

| Axis | Attribute | Values | Owner |
|---|---|---|---|
| Mode | `data-theme` | `dark` (default, no attribute needed), `light` | `ThemeProvider`, key `ui-theme` |
| Style | `data-style` | `soft` (round, 15px reading sizes), `sharp` (square, flat, ink primary and focus), ralvafi also `calm` | `tokens/soft.css`, `tokens/sharp.css` |
| Density | `data-density` | `compact`, `comfortable` | ralvafi, ralvapass, ralvasend |

This repo has one axis: `data-theme="light"` over a Tokyo Night default, switched by
`theme-picker.js`. No style or density axis.

## Palette by consumer

| Consumer | Base | Action / accent | Extra roles | Mark |
|---|---|---|---|---|
| `@ralvarez-ts/tokens` | `#0b0c0d` ladder | cyan `#0090ab` (`-text` `#27b5d0`, solid `#007d94`); 5-step teal heat ramp | status success / warning / danger | none |
| tokens `soft` | `#0c0e11` ladder | same cyan | reading sizes 12 / 15 / 22 | none |
| tokens `sharp` | same as soft | primary is off-white `#f1f2f3`, focus ring is ink | sentence-case labels | none |
| ralvafi | kit | ink `#efebe0` (amber or green by user choice); data hue is teal | `income`, `expense`, `pending`, `partial`, `draft`, `invest`, `net`, `bull` / `bear`, `chart-1..6` | cursor: bracket, block, bracket |
| ralvapass | sharp neutral `#0b0b0b` / `#111` | ink `#ededed`; settings preview accents `#35b4cc` / `#0d7c91` | console density vars | keyhole (circle + trapezoid), `currentColor` |
| ralvasend | zinc `#09090b` / `#131315` | ink `#fafafa` | `sent #4ade80`, `queued #fbbf24`, `failed #ff6f91` | bell in a tile |
| ralvadocket | sharp, brand `#0090ab` | `--action-fill` from primary | `surface-*`, `text-*`, `status-*` role layer | square in square (light / dark via media query) |
| ralvaskills | not read | not read | not read | site favicon only |
| ralvarez.dev (this repo) | Tokyo Night | blue / purple / teal (`--ac`, `--ac-2`, `--ac-3`) | `ok`, `warn`, `danger` | `0x` prefix mark; brand-kit candidates A to F, C recommended |
| brand kit | n/a | org themes `rose`, `sky`, `sky-lighter` | n/a | 9 orgs x 3 themes, stroke 5.2, radius 2.6 |

## Gaps in this repo

1. No style axis (soft, sharp, calm) and no density axis.
2. Token names differ: here `--bg`, `--ac`, `--ac-2`, `--ac-3`; the packages use `--color-*`. A kit built here cannot lift CSS from an app unchanged.
3. No per-app palettes, marks or product kits for ralvafi, ralvapass, ralvasend, ralvadocket, ralvaskills. The one product kit (`ui_kits/ralvarez-products`) predates the current app styles.
4. No preview cards for `ui-core`, `ui-data`, `ui-charts`, `ui-admin`, or the heat ramp and chart slots.
5. Marks: per-app marks and the brand-kit themes are not shown in the brand cards.

## Open decisions

1. **Token naming.** Adopt the packages' `--color-*` names and keep the old `--bg` / `--ac` names as aliases, or keep the old names and map in a layer.
2. **ralvarez.dev palette.** Keep Tokyo Night as its own theme next to the package themes, or move it onto the package ladder.
3. **Theme set to expose.** Proposal: mode (dark, light) x style (soft, sharp) x density, plus one named app preset per product.
4. **ralvaskills.** It has no `web/`. Treat its site as the source, or leave it for a later pass.
5. **Marks source.** Copy SVGs into this repo, or only draw them in the cards.
