# claude-design — agent guide

The personal design system of Ramón Álvarez and the estate's shared look: tokens, flavours (palette, theme, style,
accent, density, roles), CSS component modules, preview cards and UI kits, plus the `ralvarez-dev-design` skill that
generates branded artifacts from them. Static HTML and CSS only: no build, no package. Out of scope: product code
and the `@ralvarez-ts/*` packages themselves. Cards mirror them, they do not replace them.

## Commands

- Build: none. Serve the gallery with `python3 -m http.server` from `design-system/`, then open `index.html`.
- Test: `python3 scripts/check-registry.py` (stdlib, read-only; exits 1 on any error).
- Lint: the docs-architect skill's `scripts/docs_lint.py docs`, run with `python3 -I`. A card is also checked in a
  browser: light and dark (`?theme=light&picker=0`), 390 and 1440 px, axe, and `prefers-reduced-motion` emulated.

## Layout

- `design-system/tokens/`: foundation (type, space, motion), palettes, styles, accents, density, roles, `estate.css`.
- `design-system/components/`: one CSS module per component, all imported by `components/index.css`.
- `design-system/preview/`: one HTML card per component or token set. `registry.js` lists every card, kit and module.
- `design-system/ui_kits/`: page-level kits (legacy, being converted to modules).
- `scripts/check-registry.py`: the registry gate. `docs/`: plans, reviews, changes, backlog; see `docs/README.md`.

## Conventions

- A card links `colors_and_type.css` and `components/index.css`, loads `theme-picker.js`, and reads tokens as CSS
  variables. A Tokyo Night hex in a card fails the gate; a value that is not a token goes in `tokens/`, not the card.
- Adding a module takes three edits: `components/<name>.css`, its `@import` in `components/index.css`, and an entry
  in `registry.modules`. Adding a card takes the file plus one line in `registry.items`.
- A scoped light or dark specimen needs `data-palette` and `data-theme` together on the element.
- Landing modules (`site-header`, `site-footer`, `band`, `section-rail`, `film`) keep `@ralvarez-ts/ui-landing`'s
  class names and markup. Change them only when the package changes.
- Cards pass axe at WCAG 2.2 AA: use `body.pv.pv-aa`, one `<h1 class="pv-label">` and a `<main>`; `--color-faint`
  text does not clear 4.5:1 on every palette.
- Motion reads `--duration-*` and `--ease-*`, never a literal. Scripted motion runs only under `html.has-motion`.
- A value copied from a product (`tokens/estate.css`, `tokens/palettes/`) cites its source file. Never invent a hue.

## Boundaries

- Always: run `scripts/check-registry.py` after a card, module or token change, and look at the card in a browser.
- Ask first: renaming a token, palette or module; a new hue for a product (ralvaledger has none: owner decision).
- Never: commit new PNG captures; hand-edit `registry.js` into non-JSON (the gallery and the gate both parse it).

## Docs

Conventions for `docs/` live in the docs-architect skill and `docs/README.md`; do not restate them here.
