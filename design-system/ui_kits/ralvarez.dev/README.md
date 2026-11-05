# ralvarez.dev — UI kit

Hi-fi recreations of the five page archetypes that make up Ramón Álvarez's
personal site. Built against the design tokens in `../../colors_and_type.css`
— so every accent color, radius, shadow, and type variable resolves to the
canonical brand value.

Open `index.html` for the overview card grid. Each card opens one full screen.

## Files

| File              | Archetype | Source mockup | Route in production |
| ----------------- | --------- | ------------- | ------------------- |
| `index.html`      | Overview  | —             | (this kit only)     |
| `Landing.html`    | Landing   | `x7`          | `/`                 |
| `VSCode.html`     | VS Code   | `x5`          | `/projects`, `/projects/[slug]` |
| `CaseStudy.html`  | Case study | `x5` derived | `/projects/[slug]` (article body) |
| `TUI.html`        | TUI       | `x9`          | `/now`              |
| `Terminal.html`   | Terminal  | `x1`          | `/about`            |
| `Sidebar.html`    | Sidebar   | `x3`          | `/writing`, `/writing/[slug]` |
| `NotFound.html`   | 404       | new           | `*` (catch-all)     |
| `SocialCard.html` | OG image  | new           | (static og:image — 1200×630) |
| `Resume.html`     | Résumé    | new           | `/resume` (print-ready) |

## Theme toggle (light / dark)

Landing, Sidebar, Terminal, CaseStudy, NotFound, and Resume include `themes.css`
and `theme-picker.js` — the floating sun/moon toggle bottom-right swaps between
**dark** (Tokyo Night, default) and **light** (Tokyo Day adapted). Choice persists
via localStorage and applies pre-paint via a `data-theme="light"` attribute on `<html>`.

The VS Code and TUI layouts intentionally do **not** include the toggle — each
uses its own canonical palette (Catppuccin Mocha for VS Code, TN-tinted for
TUI) that's part of the metaphor.

## What they cover

Each layout demonstrates a different facet of the same brand. Together they're
a near-complete component set:

- **Nav variants** — fixed-blurred (Landing), titlebar+tabbar (VS Code), TUI titlebar (TUI), none (Terminal), sticky sidebar (Sidebar)
- **Hero patterns** — gradient display name, terminal `whoami`, "what is the owner working on"
- **List patterns** — project grid (cards), file tree (VS Code), TUI list with focus rings, `ls -la` directory listing, article list
- **Status pills, version tags, language tags, kbd chips, status indicators**
- **Terminal blocks** — full-page (Terminal), inset card (Landing, Sidebar), TUI-rendered (TUI)

## Where to start when adding a new screen

1. Pick the archetype whose page chrome fits — usually one of these five.
2. Copy that file. Strip its content area; keep the chrome and the local CSS overrides.
3. Compose the body from the patterns already in the file. The vocabulary is
   small on purpose.

## What was simplified

These are visual recreations — they cut corners on real behavior:

- The VS Code tab bar, activity bar, and file tree look right but don't switch state.
- The TUI keybindings render but don't respond. (j/k navigation, `/` filter, etc.)
- The "search writing" inputs accept text but don't filter.
- All project / activity data is mock; the live site fetches from the GitHub API.
- Theme + font picker (Tokyo Night vs Catppuccin vs Nord etc.) is **not** implemented here. The kit is shown in the default Tokyo Night palette only. The VS Code page is the one exception — it uses Catppuccin Mocha as its base because that's the canonical VS Code look.

## Caveats

- Color, type, and spacing tokens come from `colors_and_type.css`. If you change a token there, every screen here picks up the change automatically.
- The fonts (Inter + JetBrains Mono) are loaded from Google Fonts. Offline use needs the TTF files bundled.
