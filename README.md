# claude-design

The personal brand design system of Ramón Álvarez — the visual and content language behind [`ralvarez.dev`](https://ralvarez.dev) and the artifacts around it (slides, READMEs, social cards, app UIs).

It is reverse-engineered from the canonical specs in the site repo, so the values here are meant to match the site rather than drift from it: a Tokyo Night default palette adapted for the brand, modular flavours (palette, light/dark mode, style, accent, density and roles), tokens, components, UI kits and preview cards.

## Layout

```
design-system/
  README.md            the system itself: palette, type, layout, tone, components
  SKILL.md             the skill entry point for generating branded artifacts
  registry.js          manifest of every card, kit and module
  colors_and_type.css  entry point: fonts, tokens and global styles
  themes.css           light-mode component polish
  tokens/              foundation, palettes, styles, accents, density, roles, aliases
  components/          component CSS, imported by components/index.css
  ui_kits/             page-level kits
  preview/             one HTML card per component or state, plus the gallery
  screenshots/         reference captures
scripts/check-registry.py  registry/files consistency gate
docs/                  plans, reviews, changes and backlog
```

## Previewing and checking

`design-system/index.html` is the gallery: open it in a browser, or serve the folder with any static server (`python3 -m http.server` from `design-system/`) if a preview needs it.

The registry gate is stdlib-only and read-only:

```sh
python3 scripts/check-registry.py
```

It fails on an unregistered page, a missing or unimported module, a ready card that does not link the system, or a hard-coded Tokyo Night colour.

## Docs

- [`design-system/README.md`](design-system/README.md) — the authoritative spec.
- [`docs/`](docs/) — reviews, changes and backlog; conventions in [`docs/README.md`](docs/README.md).
- `AGENTS.md` — working rules for agents on this repo.
