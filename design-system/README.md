# ralvarez.dev — Design System

The personal brand design system of **Ramón Álvarez** — backend engineer building
CLI tools, gRPC services, AI pipelines, and embedded systems. This is the
visual + content language used across `ralvarez.dev`, his Astro-based personal
site, and any related artifacts (slides, READMEs, social cards).

The site exists to **prove what the owner ships** and host long-form writing
that compounds over time. Portfolio is the primary axis; writing is the growth
bet.

---

## Sources

This design system is reverse-engineered from the canonical specs in:

- **GitHub** — `ralvarezdev/ralvarez.dev` (private, Hugo + net/http — design docs only)
  - `docs/brief.md` — locked design rationale
  - `docs/concepts.md` — three concept directions (α restrained · β punctuated · γ terminal projects)
  - `docs/site-architecture.md` — final route map + chosen layouts
  - `docs/ui-proposals/variants/x1, x3, x5, x7, x9.html` — the five chosen mockups
  - `docs/ui-proposals/variants/design-tokens.html` — palette + font pairing catalog
- **GitHub** — `ralvarezdev/ralvarezdev` (public, README-as-code Go struct)

If you have access to those repos, browse them for more depth. Everything below
is the durable extraction — colors, type, motifs, content patterns, components.

---

## Flavours (modular tokens)

Six independent axes, each one `data-*` attribute on `<html>` (or on any element for a scoped preview).
Every axis has a default, so a page with no attributes is the ralvarez.dev look it always was.

| Axis | Attribute | Values (first is the default) | Source |
|---|---|---|---|
| Palette | `data-palette` | `tokyo-night` · `teal` · `ink` · `graphite` · `zinc` | ralvarez.dev · `@ralvarez-ts/tokens` · ralvafi · ralvapass · ralvasend |
| Mode | `data-theme` | `dark` · `light` | all |
| Style | `data-style` | `site` · `soft` · `sharp` | ralvarez.dev · tokens `soft` · tokens `sharp` |
| Accent | `data-accent` | none · `rose` · `sky` · `sky-lighter` | brand kit |
| Density | `data-density` | `comfortable` · `compact` | kit, ralvapass, ralvasend |
| Roles | `data-roles` | none · `finance` · `delivery` (space separated) | ralvafi money roles · ralvasend states |

App presets (`theme-picker.js`, `?preset=` or `RalvarezTheme.preset()`): `ralvarez.dev` (tokyo-night, site),
`kit` (teal, soft), `ralvafi` (ink, sharp, finance), `ralvapass` (graphite, sharp, compact),
`ralvasend` (zinc, sharp, compact, delivery), `ralvadocket` (teal, sharp).

```
colors_and_type.css      entry: fonts + imports. Link this one file.
themes.css               light-mode component polish (reads tokens only)
base.css                 element defaults, brand mark
tokens/foundation.css    type, spacing, motion, language colours
tokens/palettes/*.css    surfaces, text, accent, status (dark + light)
tokens/styles/*.css      radius, elevation, reading size, focus
tokens/accents/*.css     brand-kit accent override
tokens/density.css       row / control / card sizes
tokens/roles/*.css       domain semantics
tokens/aliases.css       legacy --bg / --ac names + derived tints (zero specificity)
theme-picker.js          picker UI, presets, ?query overrides, window.RalvarezTheme
```

Rules that keep the layers independent:

- **Roles are `--color-*`** (the `@ralvarez-ts/tokens` names). The old `--bg`, `--bg-s1..s3`, `--fg*`, `--ac`, `--ac-2`, `--ac-3`, `--ok`, `--warn`, `--danger` still work as aliases; new work uses `--color-*`.
- **A palette owns colour, a style owns geometry.** Styles never set a colour role; palettes never set radius or shadow. Shadows derive from `--color-accent`, so they follow the palette.
- **An accent only repaints** accent and primary roles, so it works over any palette.
- **Scoped previews** (side-by-side palettes on one page) must put the axes they depend on on the same element, for example `data-palette="ink" data-theme="light" data-style="sharp"`. A light element without `data-style` keeps the root style's dark shadows.
- **Add a palette:** copy a file in `tokens/palettes/`, change the selector, import it in `colors_and_type.css`, add it to `OPTIONS.palette` in `theme-picker.js`.
- Note: `--border-strong` keeps its old meaning (a subtle emphasised hairline) as an alias of `--color-border-hi`. `--color-border-strong` is the package's >=3:1 control boundary.

## Components and the registry

Shared CSS lives in `components/`, one module per component, each importable alone or all through
`components/index.css`. Modules read tokens only, so every card and page follows the active flavour.

| Module | Holds |
|---|---|
| `preview` | card scaffolding: `body.pv`, `.pv-label`, `.pv-row`, `.pv-note` |
| `button` · `badge` · `status` · `input` · `kbd` | controls and indicators |
| `nav` · `tree` · `terminal` · `card` · `mesh` | structure and surfaces |
| `swatch` (+ `swatch.js`) | colour, shadow, radius and spacing tiles; `swatch.js` shows the live resolved value |
| `text`, `brand-mark` | global; loaded by `colors_and_type.css` |

`registry.js` is the single manifest: every card and kit page is one line (`id`, `group`, `path`, `modules`, `flavours`,
`status`, `h`). `index.html` builds the gallery from it, with one flavour picker driving every frame
(`postMessage` to the frames; initial state through the query string).

- **Add a card:** write `preview/<name>.html` (head: `colors_and_type.css`, `components/index.css`, `theme-picker.js data-ui="none"`; `<body class="pv">`), add one line to `registry.js`.
- **Add a module:** `components/<name>.css`, import it in `components/index.css`, add it to `registry.js` `modules`.
- **Check:** `python3 scripts/check-registry.py` fails on an unregistered page, a missing or unimported module, a ready card that does not link the system, or a hard-coded Tokyo Night colour.
- Statuses: `ready` (tokens only), `legacy` (kit pages with inline styles, only partly flavour-aware), `pending-marks` (brand cards; the marks are being finished elsewhere).

Known gaps are tracked in `docs/backlog/claude-design.md`: the `ralvarez.dev` kit pages and the products kit still carry inline
styles and hard-coded Tokyo Night colours; the brand cards wait for the finished marks.

---

## Audience & purpose

- **Primary: Recruiters / clients.** Fast skim, credentials-first, low jargon, contact obvious. The homepage is optimized for this audience.
- **Secondary: Fellow devs / peers.** Tolerates density, code samples land, recognizes mono accents and terminal motifs.

A 30-second scan must convey "this person ships polished tooling and can be hired." Peer-flavored signals (mono accents, `whoami`, RSS feed, `uses` page) are **layered over** the recruiter-first skeleton — never in place of it.

---

## Content fundamentals

### Tone (locked)
Three adjectives, in order: **minimal → polished → confident.**
Filters used to keep copy in line:

| Adjective    | Means                                                  | Filters out                          |
| ------------ | ------------------------------------------------------ | ------------------------------------ |
| minimal      | whitespace > ornament; one accent beats three          | dense, decorative, busy              |
| polished     | trust signal for recruiters; no default-styled HTML    | raw, intimate, unfinished            |
| confident    | states what is shipped; no self-deprecating hedge      | playful, warm, contemplative, modest |

Explicitly **NOT** picked: *dense, playful, warm, raw, intimate, experimental, contemplative, self-deprecating.*

### Voice patterns
- **First person, present-tense.** "I build things that work in the real world." "I obsess over ergonomics, discoverability, and zero-to-useful time."
- **States what is shipped, not what is planned.** "Currently shipping rsk" — not "I'm hoping to release rsk soon."
- **Concrete over abstract.** Project names, versions, repo links — never generic claims like "I've worked with many technologies."
- **Sentence case** for titles and labels. Not Title Case. Not ALL CAPS (except mono eyebrows).
- **No marketing words.** Avoid: *solutions, leverage, synergy, passionate, journey, ecosystem, robust, cutting-edge, seamless.*
- **No exclamation marks.** Period.
- **Lowercase nav labels** — `projects`, `writing`, `now`, `uses` (mono, lowercase).
- **Mono is signal.** Repo names, commands, versions, timestamps — always in `JetBrains Mono`, often colored cyan (`--ac-3`).

### Specific examples (drawn from source)

- **Hero:** *"Backend developer building **CLI tools** and **developer tooling**. Currently shipping **rsk** — a skill registry for Claude Code."*
- **Project blurb:** *"A skill registry CLI for Claude Code. Cache, version, and share reusable AI skills across machines and teams."* (one short sentence; concrete verbs)
- **Now page:** *"Shipping rsk v1.0 — registry caching and worktree support. Also building this site."* (two sentences, scoped, dated)
- **Footer CTA:** *"Let's build something."* / *"Available for select projects and collaborations."* (no exclamation; "select" carries the confidence)
- **About copy:** *"I build CLI tools and developer tooling for the AI-native era. Background in backend systems. Obsessed with ergonomics, discoverability, and zero-to-useful time."*
- **Status pill:** *"open to work · backend / infra"* (mono, lowercase, separator-driven)

### Emoji & Unicode
- **No emoji** in core copy — except a single `⭐` next to GitHub star counts. That's it. Treat any other emoji as off-brand.
- **Unicode glyphs** are used **structurally**, not decoratively:
  - `›` breadcrumb separator
  - `·` inline metadata separator (`Go · TypeScript`)
  - `─` titlebar separator
  - `▶`, `▾` tree disclosure markers
  - `●`, `◐`, `○` status indicators (active / wip / archived)
  - `→` link arrow ("Read case study →", "See all 26 projects →")
  - `⬡`, `◈`, `◎` geometric feature icons (sparingly — homepage feature strip only)

### Casing rules
| Surface              | Casing                                |
| -------------------- | ------------------------------------- |
| Display name / hero  | `Ramon Alvarez` (Title Case)          |
| Page titles / h1     | Sentence case (`Pinned work`)         |
| Nav labels           | `lowercase`                           |
| Section eyebrows     | `UPPERCASE` + .12em tracking          |
| Repo / command names | `lowercase, mono` (`rsk`, `whoami`)   |
| Status labels        | `lowercase` (`active`, `wip`, `arch`) |

---

## Visual foundations

### Palette — Tokyo Night (adapted)
Tokyo Night provides **mood and accent colors but not a layout system.** The editorial archetype (whitespace, grid, type) provides layout; the palette tints it. Background is pushed darker than canonical TN (`#04050d` vs `#1a1b26`) to give the cards and accents more room to glow.

See `colors_and_type.css` for the full token list. Quick map:

- **Backgrounds:** near-black → s1/s2/s3 progressively lighter
- **Foreground:** `--fg` `#dce6ff` → `--fg-muted` `#8892c8` → `--fg-faint` `#3a3f62`
- **Accents:** blue `#7aa2f7` (links / CTA) · purple `#bb9af7` (sigils / eyebrows) · cyan `#7dcfff` (code / mono inline)
- **Status:** green active · yellow wip / version · red archived

The site supports a **theme + font picker** (Tokyo Night · Catppuccin Mocha · Nord · Dracula · Gruvbox · Monochrome · Everforest). Tokyo Night is the default and the only one this system commits to in detail.

### Typography
- **Sans:** Inter — display, headings, body, UI labels
- **Mono:** JetBrains Mono — code, terminal blocks, eyebrows, kbd, version pills, timestamps, repo names inline in prose
- **Scale:** modest. `clamp(72,10vw,120) / 48 / 36 / 24 / 18 / 17 / 15 / 13.5 / 12 / 10.5`. No 160px display monsters.
- **Tracking:** `-.05em` on the giant hero, `-.04em` on display, `-.02em` on h2/h3, `+.12em` on uppercase eyebrows.
- **Body line-length capped at ~70ch.** Wider for project grids only (~1100px).
- **Hero name uses a gradient text fill** (white → light blue → blue) — the one ornament that's allowed.

### Layout
- **Single column** on mobile.
- **Reading content:** max 720–820px.
- **Project grids / feature strips:** up to 1100px.
- Page chrome (nav) is **fixed and translucent** with `backdrop-filter: blur(20px)` and a thin border-bottom.

### Backgrounds
The site uses **two background treatments**, depending on archetype:
1. **Mesh gradient** (landing / sidebar pages) — four radial gradients in TN accent colors at corners + a faint 80px grid masked to the center. Always under everything, never the focus.
2. **Solid dark + scanline overlay** (terminal page only) — `repeating-linear-gradient` 0/1/3 px scanlines at 3 % opacity over a flat `#060709` background, plus a single ambient radial glow in the top-left corner.

No photographic imagery. No illustrations. No textures beyond scanlines.

### Cards
The system has two card families:
- **Project cards** (landing): `rgba(12,16,32,.5)` bg · 1 px hairline border · 16 px radius · a radial accent blob top-right at 6 % opacity that lifts to 12 % on hover · `transform: translateY(-3px)` + stronger shadow on hover.
- **Feature cards** (homepage strip): same surface, slightly smaller radius (14 px) · a top-edge highlight gradient (`linear-gradient(90deg, transparent, white-5 %, transparent)`).
- **Article cards** (writing list): no background, just a 1 px border-bottom separator. The most restrained surface.

### Borders & dividers
- **Hairline 1 px** everywhere — borders, dividers, separators.
- `var(--border)` `#181d35` is the default; `var(--border-strong)` for emphasis.
- Dividers between content sections use the same color, never a stronger one.

### Shadows
- **Cards:** `0 16px 48px rgba(0,0,0,.5)` at rest; deeper on hover.
- **Primary CTA button:** double-layer — `0 0 0 1px rgba(122,162,247,.3), 0 8px 32px rgba(122,162,247,.25)` — gives a glow halo, not a hard drop.
- **Terminal windows:** triple-layer — inset white highlight (top 1 px), deep drop shadow, and a faint blue ambient glow.
- **Nav CTA hover** glows `0 0 24px rgba(122,162,247,.15)`.

### Hover & press states
| Element            | Hover                                                | Press                          |
| ------------------ | ---------------------------------------------------- | ------------------------------ |
| Nav link           | Text → `--fg-muted`, bg → `rgba(255,255,255,.04)`    | (no special)                   |
| Project card       | Border tint blue, `translateY(-3px)`, deeper shadow  | (no special)                   |
| Primary CTA        | `translateY(-2px)`, brighter glow                    | Back to base position          |
| Secondary CTA      | Border + bg both step up one tier, text → `--fg`     | (no special)                   |
| Tree file row      | bg → `rgba(255,255,255,.04)`, text → `--fg`          | active = blue-tinted bg + bar  |
| Link arrow (→)     | `gap` grows from 5 px → 8 px (arrow slides right)    | (no special)                   |
| Terminal `ls` row  | bg → `rgba(122,162,247,.06)`                         | (no special)                   |

### Animation
- **No bounces, no springs, no big reveals.** Hover transitions are `.15s cubic-bezier(.4,0,.2,1)`.
- **Only animations:** terminal caret blink (1.1s step-end infinite), translateY lifts on cards.
- **No scroll-triggered fade-ins.** Content is just there.
- `html { scroll-behavior: smooth }` is fine.

### Transparency & blur
- **`backdrop-filter: blur(20px)`** on the fixed nav, `blur(8px)` on floating badges.
- Card backgrounds use `rgba()` values rather than solid colors so the mesh gradient bleeds through subtly. Example: `rgba(12,16,32,.5)`.
- Tint overlays for tags: always 5–10 % alpha of the accent over a 20–25 % alpha border of the same accent.

### Layout primitives
- **Fixed nav** at top — 60 px tall, 60 px horizontal padding, full-width, blurred.
- **Center-aligned hero** — `min-height: 100vh` flex column.
- **Section eyebrow + h2 + sub** is the canonical section header pattern. Always centered for full-width sections; left-aligned in sidebar layouts.

---

## Iconography

The brand uses **almost no icons.** Where icons appear, they fall into four buckets:

1. **Inline SVG nav glyphs** — 14 px, `stroke="currentColor"`, hand-rolled in the sidebar layout (`x3`). Stroke weight 1.5. Used only in the writing-page sidebar nav (`projects`, `writing`, `now`, `uses`). Drawn as primitives (rect grid, three lines, clock, star).
2. **Unicode geometric symbols** — for status (`●`, `◐`, `○`), disclosure (`▾`, `▶`), separators (`·`, `─`, `›`), arrows (`→`), and the homepage feature strip (`⬡`, `◈`, `◎`).
3. **Window chrome dots** — `<span class="dot r/y/g">` red/yellow/green at 75 % opacity, 11 px circles. Macros for any terminal or VS Code window mockup.
4. **VS Code activity bar glyphs** — single Unicode characters: `⊞` files, `⌕` search, `⎇` branch, `⬡` extensions, `⚙` settings.

**No icon font is shipped.** No Lucide / Heroicons / Phosphor / Feather dependency. The vocabulary is deliberately small so a missing icon library is never a blocker.

**No emoji** — see Content Fundamentals. `⭐` is the only exception, used exclusively for GitHub star counts.

**Logo** — locked. The canonical mark is `0xRA` (`0x` in `--fg-faint`, `RA` in `--ac-3` cyan), an inline hex memory address that reads as a *pointer to Ramón*. It ties to the TinyGo / Arduino / Raspberry Pi side of the practice and instantly positions Ramón as someone who works below the application layer.

- **Full lockup** — `0xRA · ralvarez.dev` (tail in `--ac` blue or `--fg-muted` depending on surface). Use anywhere a wordmark would go.
- **Tight mark** — `0xRA` alone, for small navs.
- **Icon tile** — `RA` in cyan against a dark `--bg-s2` rounded-rect tile, optional `0x` superscript top-left. Use for favicon (`favicon.svg`), avatar, social-card corners. Drop the `0x` below 32 px — it becomes illegible.

The `.brand-mark` helper class in `colors_and_type.css` provides the canonical lockup. Variants:
- `.brand-mark.tight` — hide the `.bm-tail` (mark only)
- `.brand-mark.lg` — 22 px display scale
- `.brand-mark.nav` — tighter spacing, no separator dot

Markup:
```html
<span class="brand-mark">
  <span class="bm-0x">0x</span><span class="bm-ra">RA</span><span class="bm-tail">ralvarez.dev</span>
</span>
```

---

## Beyond ralvarez.dev: products, palettes and exploring

This system started as the personal brand. The product family (ralvarez-apps, ralvarez-ai) reuses its spirit with a
second vocabulary: `ui_kits/ralvarez-products/` (chrome, three palettes, six accents, soft/sharp corners, the mockup
preview bar). **Palettes, accents, corner style and the logo mark are axes to vary, not decisions already taken.** When
asked for a new page, prefer proposing two or three genuinely different directions (a new palette, a different
density, an unexpected device) behind the preview bar over refining one; record the pick and why. Mockup standards
live in the `mockup-architect` skill. Keep the credit footer ("A ralvarez-apps product" / "A ralvarez-ai product").

## Index

Files in this design system:

| File                                | What's in it                                            |
| ----------------------------------- | ------------------------------------------------------- |
| `README.md`                         | This file                                               |
| `SKILL.md`                          | Agent-Skill-compatible entry point for Claude Code      |
| `colors_and_type.css`               | All design tokens — CSS custom properties               |
| `themes.css`                        | Light-mode override (`<html data-theme="light">`)       |
| `theme-picker.js`                   | Floating sun/moon toggle (localStorage-persisted)       |
| `image-slot.js`                     | `<image-slot>` web component for user-fillable photos   |
| `favicon.svg`                       | `0x` + `RA` cyan-on-dark tile                            |
| `preview/`                          | Design System tab cards (palettes, type, components)    |
| `ui_kits/ralvarez.dev/`             | Hi-fi recreations — see kit's README                    |
| └── `index.html`                    | Card grid linking to every screen                       |
| └── `Landing.html` (x7)             | Startup-style landing page                              |
| └── `VSCode.html` (x5)              | Projects page as a VS Code window                       |
| └── `CaseStudy.html`                | Long-form project case study (inside VS Code editor)    |
| └── `TUI.html` (x9)                 | `/now` as a terminal UI dashboard                       |
| └── `Terminal.html` (x1)            | `/about` as a single zsh session                        |
| └── `Sidebar.html` (x3)             | `/writing` with a sticky sidebar                        |
| └── `NotFound.html`                 | 404 error page in terminal voice                        |
| └── `SocialCard.html`               | Open Graph image (1200×630) for link unfurls            |
| └── `Resume.html`                   | Print-friendly CV (`@media print` ready)                |

### Page archetype → route mapping

| Archetype    | Route                  | When to reach for it                                                           |
| ------------ | ---------------------- | ------------------------------------------------------------------------------ |
| **Landing**  | `/`                    | First impression; recruiter-optimized; one hero, one CTA, projects below       |
| **VS Code**  | `/projects/[slug]`     | Project case studies; the file-tree + tab metaphor IS the navigation           |
| **TUI**      | `/now`                 | Live-status dashboard; three panels + keybindings strip                        |
| **Terminal** | `/about`               | Personal / bio; the terminal IS the page, no nav chrome                        |
| **Sidebar**  | `/writing`, `/writing/[slug]` | Article list + article body; sticky sidebar with avatar, search, nav    |

These are not interchangeable. Don't put `/now` content in the Landing archetype.

---

## Caveats

- Fonts come from **Google Fonts** (Inter, JetBrains Mono) — no local TTFs are bundled. If you need to embed offline, fetch them separately. The substitution risk is low; both are widely available.
- **No real logo asset** exists yet. The brand mark is the wordmark `ralvarez.dev` set in JetBrains Mono 600 at 13 px. Color is `--ac` in the landing nav, `--fg-muted` elsewhere.
- The repo is private, so the design tokens HTML in source is the only canonical reference — extracted directly into `colors_and_type.css`.
- Most "data" on the site (project counts, star counts, commit log) is **mocked in the source spec.** Treat numbers in the UI kits as placeholders, not literal truth.
