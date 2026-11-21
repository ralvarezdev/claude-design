# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.2.0] - 2026-11-21

### Added

- Modular token layers under `design-system/tokens/`: foundation, aliases,
  density, accents, roles, styles and five palettes (`tokyo-night`, `teal`,
  `ink`, `graphite`, `zinc`), each in dark and light.
- Component stylesheets under `design-system/components/` (button, badge,
  card, input, kbd, nav, status, terminal, tree, mesh, swatch and more),
  imported through `components/index.css`.
- `registry.js`: one manifest of every preview card, kit page and module.
- `design-system/index.html`: a gallery built from the registry, with
  filters and one picker that drives every frame.
- `scripts/check-registry.py`: gate that fails on unregistered pages,
  missing modules and hard-coded palette colours.
- `docs/` tree with templates, backlog, estate plan, theme audit, landing
  page reviews and change notes.

### Changed

- `colors_and_type.css` and `themes.css` are now entry points over the
  token layers and `base.css`; defaults need no `data-*` attribute.
- `theme-picker.js` reads flavours from the registry and accepts state
  from a parent frame.
- 21 preview cards use the shared components instead of inline styles and
  hard-coded Tokyo Night values.
- Some card-local class names were renamed to avoid collisions (for
  example `.dot` to `.badge-dot`, status glyphs to `.st-*`).
- `design-system/README.md` documents the modular layout.

## [0.1.0] - 2026-11-05

### Added

- First import of the ralvarez design system: brand brief, skill entry,
  colour and type tokens, light/dark themes with a persisted picker, and
  25 preview cards.
- UI kits for the ralvarez.dev page archetypes and for the product
  landing pages.
- Social card screenshots, favicon and image slot helper.

[Unreleased]: https://github.com/ralvarezdev/claude-design/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/ralvarezdev/claude-design/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/ralvarezdev/claude-design/releases/tag/v0.1.0
