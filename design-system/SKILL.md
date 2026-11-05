---
name: ralvarez-dev-design
description: Use this skill to generate well-branded interfaces and assets for ralvarez.dev (Ramón Álvarez's personal brand), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy
assets out and create static HTML files for the user to view. If working on
production code, you can copy assets and read the rules here to become an
expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they
want to build or design, ask some questions, and act as an expert designer who
outputs HTML artifacts **or** production code, depending on the need.

## Quick orientation

- **`README.md`** — the canonical brief. Tone, voice, content fundamentals, visual foundations (palette, type, layout, hover/press, backgrounds, transparency, animation), iconography rules, page-archetype map.
- **`colors_and_type.css`** — all tokens as CSS custom properties. Drop into any HTML file via `<link rel="stylesheet" href="…/colors_and_type.css">` and you get the full palette, type scale, radii, shadows, transitions, and semantic element styles.
- **`preview/`** — small atomic spec cards (palette, type, components). Useful to skim when picking the right token.
- **`ui_kits/ralvarez.dev/`** — five hi-fi page archetypes. Open `ui_kits/ralvarez.dev/index.html` for the grid.

## Page archetypes (when to pick which)

| Archetype     | File                                    | Best for                                          |
| ------------- | --------------------------------------- | ------------------------------------------------- |
| **Landing**   | `ui_kits/ralvarez.dev/Landing.html`     | First-impression marketing pages, hero + grid     |
| **VS Code**   | `ui_kits/ralvarez.dev/VSCode.html`      | Project case studies, code-heavy content          |
| **TUI**       | `ui_kits/ralvarez.dev/TUI.html`         | Live status, dense data, "what am I doing now"    |
| **Terminal**  | `ui_kits/ralvarez.dev/Terminal.html`    | Bio / about / personal pages — terminal IS the page |
| **Sidebar**   | `ui_kits/ralvarez.dev/Sidebar.html`     | Article list + article body, two-column reading   |

## Brand non-negotiables

- **Logo:** `0xRA · ralvarez.dev` — the locked mark. Use the `.brand-mark` helper class in `colors_and_type.css`. Markup: `<span class="brand-mark"><span class="bm-0x">0x</span><span class="bm-ra">RA</span><span class="bm-tail">ralvarez.dev</span></span>`. Reads as a hex memory address.
- **Palette:** Tokyo Night (default). Backgrounds darker than canonical TN. Accents = blue (links/CTA) · purple (eyebrows) · cyan (mono/code).
- **Type:** Inter (sans) + JetBrains Mono (mono/code/eyebrows). Both via Google Fonts. Modest scale; no monster heroes.
- **Tone:** minimal → polished → confident. No exclamation marks. No emoji except `⭐` on GitHub star counts. Lowercase nav labels. Sentence case headings.
- **Mono is signal** — repo names, versions, timestamps, commands always in JetBrains Mono.
- **No drawn illustrations.** No photos. Mesh gradient + scanline are the only background treatments.
- **Animation budget:** hover/transitions only. No bounces. The caret blinks, period.

When in doubt: re-read `README.md`, then the closest archetype file in `ui_kits/ralvarez.dev/`. Copy patterns; don't invent.
