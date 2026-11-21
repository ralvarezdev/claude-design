---
status: done
project: claude-design
date: 2026-11-07
related:
  - reviews/2026-11-07-theme-audit.md
  - backlog/claude-design.md
---

# Modular flavours: stage 1 (tokens and themes)

Resolves the token-naming and Tokyo Night decisions in the
[theme audit](../reviews/2026-11-07-theme-audit.md).

## What changed

- `colors_and_type.css` is now an entry point that imports a layered set of modules under `design-system/tokens/` and `base.css`.
- Six axes, each one `data-*` attribute: palette, theme, style, accent, density, roles. Defaults need no attribute.
- Palettes: `tokyo-night` (the previous look, default), `teal` (`@ralvarez-ts/tokens`), `ink` (ralvafi), `graphite` (ralvapass), `zinc` (ralvasend), each in dark and light.
- Styles: `site` (previous geometry), `soft`, `sharp`. Accents: `rose`, `sky`, `sky-lighter` (brand kit). Roles: `finance`, `delivery`.
- Canonical names are the packages' `--color-*`; the old `--bg`, `--ac` and friends are aliases, so existing pages need no edits.
- `themes.css` no longer hard-codes Tokyo Night hex values; it reads tokens.
- `theme-picker.js` drives all axes, with app presets, `?query` overrides for screenshots and `window.RalvarezTheme`.

## Decisions taken

- Token names: adopt `--color-*`, keep legacy names as aliases.
- Tokyo Night stays as a named palette for ralvarez.dev next to the package palettes.

## Verification

- Computed values of every palette in dark and light, the three styles and the three accents, checked in headless Chromium, including scoped (nested) recomputation.
- Eight existing pages (Landing, Terminal, Sidebar, five previews and the products kit), dark and light, compared with `HEAD`: under 0.1% of pixels differ, all from the new picker button.
- Picker: preset, mode flip, persistence across reload, `?preset=` override, `picker=0`, `reset()`; no console errors.

## Not done (next stages)

- Preview cards and kits still hard-code about 25 Tokyo Night hex values; they follow a palette only where they use tokens.
- Palette values not in the sources were chosen here: tokyo-night heat ramp, zinc `faint`, tokyo-night `border-strong` and the light accent mixes. Review them.
- Marks, per-app kits, `ui` and chart components, ralvaskills.
