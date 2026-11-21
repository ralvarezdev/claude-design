---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
---

# ralvapass landing review

Scope: `ralvapass/site/` (src/sections, src/components, src/styles/*.css, index.html, lib, data, vite/wrangler config), `ralvapass/web/src` (styles, components), `ralvapass/mockups/claude-design` (2026-10-16, 2026-11-04). Read-only. `node_modules` absent: `@ralvarez-ts/tokens` installed version and `sharp.css` values not read. `site/.env` not read (deny rule); `SITE_URL` state unknown. `ralvarez-brand-kit` not checked.

## 1. Stack & build

| item | value |
|---|---|
| framework | React 19.3 + Vite 8 + TS, `@vitejs/plugin-react` 6 (site/package.json) |
| CSS | Tailwind 4 used only for `@theme` (`src/styles/tokens.css:7-9`), no preflight, no utilities |
| prerender | `scripts/prerender.mjs` in `build` (site/package.json `build`) |
| headers | `scripts/gen-headers.mjs` writes `_headers` (public `_headers` 1.9K) |
| design dep | `@ralvarez-ts/tokens` `^0.1.18` (package.json) |
| CSS | 22 files, 32,748 B raw; `cssCodeSplit: false` (vite.config.ts:19) |
| fonts | Inter 48 KB + JetBrains Mono 31 KB, latin woff2, self-hosted (`public/fonts/`), `font-display: swap` (tokens.css:15-26) |
| font preload | Inter only (`index.html:22`); JetBrains Mono not preloaded |
| i18n | none, `lang="en"` (index.html:2) |
| theme | dark default, boot script reads `localStorage` before paint (index.html:27-39); toggle in Header.tsx:41; circular View Transition (useMotion.ts:36-61) |
| data | `pnpm data` counts figures from source (`src/data/generated.json`), `claims.json` checked |
| deploy | Cloudflare Workers static assets, `wrangler.deploy.jsonc` route `pass.ralva.dev`, `task site:deploy` |
| tests | `scripts/verify.mjs`: axe-core (wcag 2.2 AA) + overflow checks; no unit tests |

## 2. Tokens & palette

- Mono ink, no accent hue. Dark: page `#0b0b0b`, raised `#111111`, text `#ededed`, muted `#a3a3a3`, border `#242424`, control `#636363`, focus `#ededed` (tokens.css:62-79). Light: `#f3f3f3` / `#161616` (tokens.css:81-98).
- Accent role equals strong text (tokens.css:69). Meaning colour only from package status tokens (tokens.css:99-103).
- Radii: sharp (package `sharp.css`, not read). `--radius-panel` aliases `--radius-card` (tokens.css:55).
- Spacing scale 4-112 px, 9 steps (tokens.css:29-37). Durations 100/150/250/600 ms; easings `--ease-out`, `--ease-spring` (tokens.css:39-44).
- Fonts: `--font-sans` Inter, `--font-mono` JetBrains Mono (tokens.css:46-47). Measure 1120 px, gutter clamp(16,4vw,40) (tokens.css:48-49).
- Shadows: none on page tokens; only inset 2-3 px state bars (blast.css:13,28-32; handshake.css:29).
- Hard-coded bypasses: 378 `px` values in CSS outside tokens.css (grep count, incl. media queries); 1 hex (`#000`, ground.css:17); 16 `style={{}}` objects in TSX (e.g. Trade.tsx:8, Trade.tsx:11, Blast.tsx:101, TokenSays.tsx:49, Spec.tsx:130); `.lede`, `.note`, `h1/h2/h3` sizes in px (layout.css:3-16).
- Duplication: web `src/styles/theme/site.css:9-25` and `:29-45` repeat the same hex as landing tokens.css, under different names (`--color-*` vs `--surface-*`). Not from `@ralvarez-ts/tokens` semantic roles.

## 3. Page anatomy

Order (App.tsx:46-55):

1. Hero (`Hero.tsx`): eyebrow, h1 "A verifier can check a token. It can never make one.", lede, 2 CTAs. Static, no visual.
2. Forge (`Forged.tsx` + `components/Forge.tsx`): interactive. Real Ed25519 via WebCrypto (`lib/forge.ts:2,51-54,81,129`). Mint, tamper, verify.
3. Spec (`Spec.tsx`): counted figures with odometers, "How it is counted" proof block.
4. Trust / Handshake (`Handshake.tsx`): sticky diagram, scroll-picked step.
5. Pools (`Pools.tsx`): topology SVG, `role="img"` (Pools.tsx:96).
6. TokenSays (`TokenSays.tsx`): token claims rows, JWKS sample.
7. Leaks / Blast (`Blast.tsx`): pick scenario, node map, `<table>` with caption (Blast.tsx:144-145).
8. Trade-off (`Trade.tsx`): inverse band, 3 figures.
9. Surfaces / Doors (`Doors.tsx`): 3 panels, note.
10. Questions / FAQ (`Faq.tsx`): 4 `<details>`.

CTAs: 3 total. Header "Forge a token" (Header.tsx:48, primary), hero "Try to forge one" (Hero.tsx:19, primary), hero "What the token says" (Hero.tsx:22, ghost). Copy is clear. No "→" tells found.

Hero first screen shows no product visual; first visual is the Forge, one screen down.

## 4. Header

- Sticky, `backdrop-filter: blur(10px)`, 92% surface, border appears after scroll 8 px (chrome.css:1-12; useMotion.ts:95).
- Items: 7 section links (App.tsx:18-26), shown only at >=900 px (chrome.css:28-30 `display:none` below 899). No mobile menu. On mobile only brand, theme toggle, CTA remain.
- Theme toggle: label fixed "Dark theme" while `aria-pressed` flips (Header.tsx:41-45). Name does not reflect state. Renders only after mount (useMotion.ts:16-18).
- Language switch: none.
- Logo: inline SVG from `brand/ralvapass-mark.svg`, `currentColor` (BrandMark.tsx:3-4, 15).
- Skip link present (Header.tsx:25; reset.css:33-43).
- Reading progress bar (Header.tsx:52-54; useMotion.ts:89-100).

## 5. Footer

Footer.tsx:5-12: text only. "A ralvarez-apps product" and "Figures counted from contracts v0.34.0 and identity v3.4.0" (from generated.json). No nav, no legal, no status, no logo, no repo or contact link. Footer padding 32/48 px (chrome.css:38).

## 6. Logo & brand

- Mark single source (`brand/ralvapass-mark.svg`), inlined at build (BrandMark.tsx:1-4). Good.
- Favicon: 236 B SVG, dark/light via `prefers-color-scheme` (favicon.svg) while page theme is user-toggled. Mismatch possible.
- og.png 1200x630 RGB (46 KB). og/canonical/twitter tags only emitted when `SITE_URL` env is set; otherwise stripped (vite.config.ts:4-6, 19-27). Current state unverified.
- Wordmark: text "ralvapass" bold 700, letter-spacing -0.01em (chrome.css:13).
- Consistency with `ralvarez-brand-kit`: not checked.

## 7. Motion & animation

| thing | trigger | tech, timing | reduced-motion | risk |
|---|---|---|---|---|
| reveals (`.reveal`) | IntersectionObserver, rootMargin -12%, threshold 0.01 (useMotion.ts:66-85) | CSS, 600 ms, `--ease-out`, translateY 16px, stagger 60 ms (motion.css:3-4) | gated by `.has-motion` (index.html:36); global kill (motion.css:5-7) | low; **bug**: no IO = stays opacity 0 (useMotion.ts:69 vs motion.css:3) |
| theme toggle | click | View Transition clip-path circle, 520 ms (useMotion.ts:49-54) | gated by `motionAllowed()` | low; Chromium-only, falls back |
| reading progress | scroll (passive) | transform scaleX (chrome.css:14-15) | not gated (progress, OK) | low |
| header border | scroll | 150 ms colour (chrome.css:9) | global kill | none |
| node nudge (Blast) | state change | keyframes translateY -3px, 250 ms, stagger 50 ms (blast.css:33-34) | `.has-motion` | low |
| pool wires | visible | stroke-dash, 600 ms, delay 150 ms (pools.css:12-13) | `.has-motion` | low |
| check pop (Forge) | pass state | scale 0.6 spring, 250 ms (forge.css:39-40) | `.has-motion` | low |
| odometer roll | scroll timeline `view()` (spec.css:22-24) | transform, linear | `@supports` + `.has-motion` | low, decorative |
| button press | :active | translateY 1px (button.css:20) | `.has-motion` | none |
| handshake step | scroll rAF (Handshake.tsx:136-149) | state, no motion | n/a | cost: `getBoundingClientRect` per frame, acceptable |

No autoplay, no `setInterval`/`setTimeout` loops. Reduced motion handled in two layers (boot script + CSS). Initial `has-motion` is read once, not live.

## 8. Layout & responsive

- Container max 1120 px, gutter clamp (tokens.css:48-49, layout.css:14).
- Breakpoints in use: 720, 899, 900, 960, 999, 1000, 1040, 1400 px (chrome.css:28, pools.css:3, layout.css:23, spec.css:3, handshake.css:4/61, blast.css:3/16, forge.css:3, rail.css:3). Off-by-one pairs 899/900 and 999/1000. No container queries.
- Fluid type: h1 clamp(38,5vw,64), h2 clamp(28,3.6vw,44), lede clamp(17,1.6vw,19) (layout.css:4,11,(lede)).
- Section rhythm: `.section` padding in section.css (not read in full).
- Line length: lede 58ch (layout.css:145).
- Touch targets: 44 px default (button.css:6), but `data-size="sm"` = 40 px (button.css:14), used by Header CTA (Header.tsx:48) and Forge buttons (Forge.tsx:181-240).
- Rail nav visible only >=1400 (rail.css:3).

## 9. Accessibility

- Skip link (Header.tsx:25). Landmarks: header, nav "Page" (Header.tsx:34), nav "Sections" (Rail.tsx:6), main#main (App.tsx:45), footer. Sections `aria-labelledby` (ui/Section.tsx:22-25).
- Focus: `:focus-visible` 2 px outline, offset 3 (reset.css:22-24). Forced colours handled (reset.css:46-48).
- Headings: h1 once (Hero.tsx:9); h2 per section; h3 inside cards. Order OK. Forged uses sr-only h2 (Forged.tsx:7).
- Contrast: text on page `#ededed`/`#0b0b0b` high; muted `#a3a3a3` on `#0b0b0b` ~7:1 (ok); status colours from package. Light muted `#505050` on `#f3f3f3` ~7:1. Not measured in browser.
- ARIA: `aria-live="polite"` on Blast summary (Blast.tsx:137) updates on every pick: chatty. Odometer value in sr-only, reels aria-hidden (Odometer.tsx:10-12). Theme toggle name static (see 4).
- Tables: caption + scope (Blast.tsx:144-155).
- axe run in `scripts/verify.mjs` (check script), not in `build`.
- Motion: no content hidden without JS (boot script class), except reveal edge bug.
- Mobile nav missing: keyboard and touch users lose section links under 900 px.

## 10. Landing vs web app

Web (`web/src`): Tailwind 4 + `@ralvarez-ts/ui-core`, `ui-admin`, `ui-charts`, `ui-auth`; self-hosted same Inter/JetBrains Mono; `styles/theme/site.css` mirrors landing mono-ink hex; `sharp.test.ts`; `a11y.test.tsx`; components `ui/Panel.tsx`, `ui/Tag.tsx`, `ui/Link.tsx`, `ui/Action.tsx`; `styles/components/focus.css`, `panel.css`, `tag.css`, `nav.css`.

| axis | landing | web app |
|---|---|---|
| palette | mono ink (tokens.css:62-98) | same hex (site.css:9-45) |
| type | Inter + JBMono | same |
| radius | sharp | sharp (sharp.test.ts) |
| density | airy, 72-112 px bands | dense tables/cards (not measured) |
| components | custom Panel/Button/Eyebrow in site | ui-core kit |
| logo | BrandMark from brand svg | `KeyholeMark.tsx` (second copy) |
| motion | reveals, scroll | not compared |

Mockup 2026-11-04 (`mockups/claude-design/2026-11-04/landing-page.html`) used cyan accent `#2bbbd6` (line-level `--accent`), `--rk:4px` radius, and different H1 ("Every app you run is also an identity system."). Built landing dropped cyan and 4px radius (superseded per tokens.css:58-61 "rounds 2 and 4"). Built H1 is sharper than mockup. Several mockup section titles carried over (token, trade, pools, faq).

Visitor sees on landing: quiet mono page with a working forge. First app screen: ui-core kit. Shared palette, font, sharp radius. Claims the app does not visibly match: "Connect, gRPC and gRPC-Web" and "three doors" are landing-only; web nav and pages not checked for those surfaces.

Visual continuity score: **4/5**. Palette, type and radius match. Reason for not 5: two component vocabularies, duplicated tokens, and a logo copy in web.

## 11. Strengths (max 5)

1. Figures counted from source and checked against `claims.json` (`src/data/generated.json`, Footer.tsx:9; `facts.ts:1-8`). Sample data labelled (`facts.ts`, TokenSays.tsx:98 "sample key").
2. Forge is real WebCrypto Ed25519, honest failure text (`lib/forge.ts:169-173`).
3. Accessibility scaffolding: skip link, landmarks, table caption/scope, sr-only odometer value, axe in verify.
4. Reduced motion in two layers (index.html:36; motion.css:5-7).
5. Single logo source inlined with `currentColor` (BrandMark.tsx).

## 12. Weaknesses (max 8)

1. No mobile nav: 7 section links hidden under 900 px (chrome.css:28-30).
2. Theme toggle name does not reflect state (Header.tsx:41-45).
3. Footer thin: no links, legal, status (Footer.tsx:5-12).
4. Palette duplicated in web (site.css:9-45 vs tokens.css:62-98); not in shared package.
5. 378 px literals and 16 inline style objects bypass tokens; breakpoint drift 899/900, 999/1000.
6. Eyebrow on 9 of 10 sections (Hero.tsx:8, Doors.tsx:7, Faq.tsx:27, Trade.tsx:7, Blast.tsx:97, Handshake.tsx:160, Pools.tsx:81, Spec.tsx:110, TokenSays.tsx:10): templated pattern.
7. `sm` button 40 px target, below 44 px (button.css:14).
8. Reveal bug when IntersectionObserver missing (useMotion.ts:69 vs motion.css:3); JetBrains Mono not preloaded (index.html:22).

## 13. Improvements (ranked, max 12)

1. Add mobile nav disclosure (`Header.tsx:34-47`, `chrome.css:28-30`). Why: 7 sections unreachable on phones. Effort M. Files: Header.tsx, chrome.css.
2. Theme toggle label reflects state, e.g. "Theme: dark" (`Header.tsx:41-45`). Why: a11y name. Effort S. Files: Header.tsx.
3. Move palette to `@ralvarez-ts/tokens` roles; delete duplicate hex (`tokens.css:62-98`, web `site.css:9-45`). Effort L. Files: both.
4. Set `SITE_URL` in deploy and assert og tags in `verify.mjs` (`vite.config.ts:4-27`). Effort S.
5. Footer: nav to sections, status/version from generated.json, legal line. Effort S. Files: Footer.tsx, data/generated.json.
6. Replace 16 inline style objects with classes (`Trade.tsx:8,11`, `Blast.tsx:101`, `Spec.tsx:130`). Effort S.
7. Consolidate breakpoints into 3 tokens (`chrome.css:28`, `pools.css:3`, `handshake.css:4,61`, etc). Effort M.
8. Keep eyebrow on 3-4 sections, drop others, or fold into h2 copy. Effort S. Files: 9 sections.
9. Raise `sm` button to 44 px target (`button.css:14`). Effort S.
10. Fix `useReveals` fallback: if no IO, remove `.has-motion` or add `is-visible` (`useMotion.ts:69`). Effort S.
11. Hero visual: show a token glimpse above fold (`Hero.tsx`). Effort M.
12. Favicon: light/dark variants keyed to `data-theme` not media query (`public/favicon.svg`). Effort S.

## 14. Backlog items

| id | title | acceptance | effort | pri |
|---|---|---|---|---|
| ralvapass-01 | Mobile section nav | at 375 px every section link reachable by keyboard and touch | M | P1 |
| ralvapass-02 | Theme toggle name tracks state | accessible name changes with theme; axe passes | S | P1 |
| ralvapass-03 | Set SITE_URL in deploy | built `index.html` contains og:url and og:image; verify.mjs asserts it | S | P1 |
| ralvapass-04 | Shared palette roles | landing and web read same semantic tokens from `@ralvarez-ts/tokens`; no hex duplicated | L | P2 |
| ralvapass-05 | Footer content | footer shows nav, version/status, legal line; no layout break at 375 px | S | P2 |
| ralvapass-06 | Token literals cleanup | 0 inline style objects in TSX; px literals in CSS outside tokens.css under 50 | M | P2 |
| ralvapass-07 | Reveal fallback | with IO disabled, all `.reveal` content visible in axe-run | S | P2 |
| ralvapass-08 | Touch target 44 px | every button and link in site >= 44x44 px in verify.mjs | S | P3 |

## 15. Library / design-system gaps

- `components/ui/*` (Button, ButtonLink, Panel, Section, Tag, Eyebrow, CodeRegion) overlap web `components/ui/*` (Panel, Tag, Link, Action). Move to `@ralvarez-ts/ui-core` or `claude-design`.
- `lib/useMotion.ts` (useTheme with View Transition, useReveals, useScrollKit): general-purpose; belongs in a shared motion package.
- `BrandMark` and `KeyholeMark` (web) are two logo renderers; one shared component from brand kit.
- Skip link, focus ring and forced-colours rules (`reset.css`) duplicate web `styles/components/focus.css`; move to `@ralvarez-ts/ui-core/sharp.css`.
- `scripts/verify.mjs` (axe + overflow) and `gen-headers.mjs`: reusable across the estate apps.
- Forge crypto demo (`lib/forge.ts`) is product-specific; keep, but a shared Ed25519 helper could serve ralvagym/ralvasend landings.
