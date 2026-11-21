---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
---

> **Review note.** Checked after the review: ralvasend has a global `:focus-visible` rule (`reset.css:63`), so the weakness 'No global focus-visible style' and the item built on it are wrong. Everything else is as reported.

# ralvasend landing review

Root: `ralvarez-apps/ralvasend/site` (S), `ralvasend/web/src` (W). Measured 2026-11-21. Read-only.

## 1. Stack & build

- Vite 8.3.5, React 19.3.1, Tailwind 4.3.4 via `@tailwindcss/vite`, Biome 2.6.4, pnpm 11.11.0, Node >=22.12 (`S/package.json`).
- Build: `tsc --noEmit && vite build && node scripts/prerender.mjs` (`S/package.json` scripts). Prerender = `renderToString(App)` into `dist/index.html` (`S/scripts/prerender.mjs:31-35`).
- Deps: `@ralvarez-ts/tokens` 0.1.18, from GitHub Packages (`S/pnpm-lock.yaml`).
- CSS: 20 sheets in `S/src/styles/` = 45,114 B source. Built `dist/assets/style-Br04tKgA.css` = 38,608 B. JS `index-_YpLsEDy.js` = 269,752 B raw (no gzip measured).
- Fonts: Inter + JetBrains Mono, latin woff2, self-hosted in `S/public/fonts/`. Preloaded `S/index.html:14-15`. `font-display: swap` (`S/src/styles/tokens.css:16-27`).
- i18n: none. `lang="en"` only (`S/index.html:2`). No hreflang.
- Theme: dark default, `localStorage` key `ralvasend-theme`. Boot script `S/public/theme-init.js` runs before paint. Toggle in `S/src/lib/useMotion.ts:24-60`.
- Deploy: Cloudflare Workers static assets, `S/wrangler.jsonc` (`assets.directory: ./dist`). Host from `SITE_HOST` in `.env`. Headers from `S/public/_headers`.

## 2. Tokens & palette

Layers (`S/src/styles/tokens.css:1-11`): (1) `@ralvarez-ts/tokens` + sharp layer, (2) semantic roles (`:root` / `[data-theme]`, lines 54-90), (3) space, measure, motion.

Palette (dark / light), `tokens.css:59-89`:
- page `#09090b` / `#fafafa`
- raised `#121214` / `#ffffff`
- text-strong `#fafafa` / `#09090b`
- text-muted `#a1a1aa` / `#52525b`
- action-bg `#fafafa` / `#09090b` (ink primary, no hue)
- status sent `#4ade80` / `#0f6b4b`, queued `#fbbf24` / `#8a5a00`, failed `#ff6f91` / `#b0124f`.

Space: 4/8/12/16/24/32/48/72/112px (`tokens.css:33-41`). Measure 1200px (`:42`). Gutter `clamp(16px,4vw,48px)` (`:43`).

Hard-coded values bypassing tokens (S/src, excluding tokens.css):
- Hex literals: 18 total. `styles/phone.css:4-16` 13 device vars. `components/Footer.tsx:12-16` 5 SVG fills. `lib/useMotion.ts:5` 1.
- rgb/rgba/oklch: 2.
- The "63 raw hex" figure was not reproduced. Count is 18.

Radius, raw values: 11 distinct (see section 2b). Under sharp all token radii resolve to 0 (`dist` CSS shows `--radius-card:0`, `--radius-control:0`, `--radius-chip:0`, `--radius-pill:0`). Visible rounding only from phone corners (`phone.css`, cqw) and 50% dots.

Shadows: `box-shadow` used once, `styles/flow.css:87` (`0 0 0 4px var(--surface-tint)`, focus-like ring). Token shadows (`--shadow-card/glow/panel/inset-glow`) come from the package and are unused in S.

### 2a. Font sizes, distinct (built CSS)

37 `font-size:` declarations, 17 distinct:
- px: 11 `flow.css:148`; 12 `apps.css:36,61`, `ruler.css:98`; 13 `apps.css:67`, `console.css:31`, `layout.css:82`, `once.css:103`; 14 `chrome.css:32,129`, `contract.css:33`, `controls.css:31`, `hero.css:149`, `retries.css:66`; 15 `apps.css:120`, `controls.css:132`, `flow.css:188`, `hero.css:136`, `retries.css:73`; 16 `console.css:70`, `tradeoff.css:36,39`; 17 `chrome.css:48`, `hero.css:29`.
- em: `.92em` `reset.css:55`; `.9em` `reset.css:94`.
- clamp: `15–18` `states.css:22`; `16–18` `layout.css:42`; `30–44` `flow.css:182`; `44–64` `once.css:85`; `48–104` `retries.css:27`; `50–132` `hero.css:92`; `56–96` `flow.css:120`; `64–232` `states.css:15`.
- Shorthand `font:` adds more: `status.css:19` 1em, `faq.css` 22px, `controls.css:12` 15px, `copy-button` 12px `controls.css:88`, `layout.css:65` eyebrow 12px.
- The "34 distinct" figure was not reproduced. 17 in declarations; shorthand sizes are extra.

### 2b. Border-radius, distinct raw (11)

`50%` (`flow.css:37`, `layout.css:61`, `ruler.css:73,111`); `1px` (`layout.css:56`); `15cqw` `phone.css:21`; `12.5cqw` `phone.css:29`; `9cqw` `phone.css:55`; `6.5cqw` `phone.css:73`; `3.5cqw` `phone.css:85`; `var(--radius-card)` (12 uses, e.g. `hero.css:45`, `once.css:20`); `var(--radius-chip)` (4 uses, e.g. `ruler.css:106`, `retries.css:42`); `var(--radius-control)` (6, e.g. `controls.css:9`); `var(--radius-pill)` (`controls.css:45`).

### 2c. Shadows

`flow.css:87` only. None in tokens path.

### 2d. Breakpoints (src)

- `700px`: `hero.css:204`, `ruler.css:80`.
- `900px`: `chrome.css:37` (nav links show), `console.css:7,54`, `states.css:37`, `tradeoff.css:18`.
- `999px` / `1000px`: `once.css:65` (max-width 999), `once.css:7`, `apps.css:6`, `contract.css:7`, `flow.css:96`, `retries.css:6`.
- `1000px` + `min-height 680px`: `flow.css:161` (pinned flow).
- `1100px`: `hero.css:213`.
- `1360px`: `chrome.css:78` (section rail shows).
- `prefers-reduced-motion: reduce`: `motion.css:14`.
- `forced-colors: active`: `motion.css:7`.
- Container queries: none except `cqw` in phone.css.

## 3. Page anatomy

Order from `S/src/App.tsx:45-64`:
1. Skip link (`App.tsx:47`).
2. Sticky header (`Header.tsx`).
3. Section rail, ≥1360px only (`Rail.tsx`, `chrome.css:78`).
4. Hero `#top`: h1 "Your app decides when. Ralvasend makes it arrive." (`Hero.tsx:172-174`). Auto-playing request→queued→sent film, pausable (`FilmControl.tsx:11`). Lede. Two CTAs.
5. 01 Flow `#flow`: pinned sticky sequence (`flow.css:161`).
6. 02 Statuses `#states`: inverse, loud band, three huge status words (`States.tsx:9-39`).
7. 03 Retries `#retries`: failure picker and ruler board (`Retries.tsx:92`).
8. 04 Once `#once`: idempotency sample, "Send it again" (`Once.tsx:43,86`).
9. 05 Apps `#apps` (`Apps.tsx:36`).
10. 06 Console `#console`: captured screenshot, labelled sample (`Console.tsx:39`, `public/console/*.png`).
11. 07 Trade-off `#tradeoff` (`Tradeoff.tsx:8-9`).
12. 08 FAQ `#faq` (`Faq.tsx:11`).
13. 09 Contract `#contract` (`Contract.tsx:16`).
14. Footer.

Hero has an unnumbered eyebrow (`Hero.tsx:169`). Flow has a second unnumbered eyebrow (`Flow.tsx:174`).

CTA inventory:
- "See how a send flows" primary: `Hero.tsx:181`, `Contract.tsx:67`.
- "The contract": `Header.tsx:43-45`, `Hero.tsx:184`.
- "Back to the top": `Contract.tsx:70`.
- "Send it again": `Once.tsx:86`.
- Total 5 CTA buttons plus 1 demo control. Two CTAs each in hero and contract.

## 4. Header

`S/src/components/Header.tsx:26-59`, `S/src/styles/chrome.css:2-26`.
- Sticky, `z-index 40`, `backdrop-filter: saturate(1.4) blur(12px)`, background 86% mix.
- `is-stuck` toggled at scrollY > 8 (`useMotion.ts:74`).
- Brand: BrandMark + "Ralvasend" text, `href="#top"`, min-height 44px.
- Nav: 3 section links, `aria-label="Primary"`. Links `display:none` below 900px (`chrome.css:27-37`).
- CTA "The contract" always visible.
- Theme toggle: `aria-pressed` plus changing `aria-label` plus text "Dark"/"Light" (`Header.tsx:47-55`). Three state signals, two of them conflicting.
- Mobile (<900px): brand + CTA + toggle only. No menu, no disclosure. Sections reachable only by scroll.

## 5. Footer

`S/src/components/Footer.tsx:6-38`, `chrome.css:125-159`.
- Family credit: inline ralvarez-apps mark SVG + "A ralvarez-apps product" → `github.com/ralvarez-apps`.
- Nav: the 3 header links + "The contract" (`App.tsx:37`).
- Note paragraph: samples labelled, figures read from source at build.
- No legal, no version, no status, no build id.

## 6. Logo & brand

- Header mark: `S/src/components/ui/BrandMark.tsx`. Hand-drawn bell (two paths, `:12-20`) in a 32px tile (`chrome.css:52-60`). Comment: "Provisional until the final symbol is cut (backlog j8u0so)".
- Footer mark: ralvarez-apps block (different mark).
- Web mark: `W/src/ui/brand/Brand.tsx` uses `BellIcon` from `@ralvarez-ts/ui-core`. Landing draws its own bell. Two bell drawings in circulation.
- Favicon: `S/public/favicon.svg`, linked `S/index.html:22`.
- og: `S/public/og.png`. Absolute og:image only when `SITE_URL` set (`S/vite.config.ts:13-31`). Default build has no canonical or og:url (`index.html:24` comment).
- Brand-kit consistency: NOT checked (kit repo not read).

## 7. Motion & animation

Trigger and tech per item:
- Theme switch: View Transitions circle, 520ms, `cubic-bezier(.65,0,.35,1)`, only when motion allowed (`useMotion.ts:46-56`).
- Hero film: auto-plays rAF (`lib/film.ts:54,64`), pauses when tab hidden (`film.ts:80`). Gated by `motionAllowed()` (`Hero.tsx:86,126`).
- Hero clip-path/transform: `hero.css:174` 260ms, `:180` 420ms, `:186` 360ms spring, `:195` 620ms spring, `:201` 400ms. Gated under `.has-motion` (`hero.css:168-200`).
- Scroll drift: status words `translateX(calc(var(--drift)…))`, `states.css:28-35`. `--drift` from `useScrollKit` (`useMotion.ts:84` rAF, `:96` IntersectionObserver).
- Flow: rAF update (`Flow.tsx:76`), chip transition 120ms linear (`flow.css:89`), has-motion pins (`flow.css:161-198`).
- Retries: `setTimeout` lit sequence 180 + i·260ms, end at 240 + n·260ms (`Retries.tsx:45-52`). Track transform 320ms spring (`retries.css:84`). Gated `.has-motion` (`retries.css:80-83`).
- Ruler pin `left` 100ms linear (`ruler.css:64`).
- Phone opacity 500ms (`phone.css:44`).
- Once: `slip-in` 520ms spring (`once.css:114-116`), `bump` 420ms spring (`once.css:125-129`), both `.has-motion` only.
- Scroll-into-view play once (`Retries.tsx:60+`, `useMotion.ts:110-116`).
- Button press translateY(1px) (`controls.css:33`, `.has-motion` only). Transition 160ms (`controls.css:15,119`).
- FAQ chevron transform 320ms (`faq.css:40`), colour 160ms (`faq.css:18`).
- Header chrome transition (`chrome.css:104,109`).
- Copy-feedback `setTimeout` 1600ms (`components/ui/CopyBlock.tsx:32`).

Reduced motion:
- Gate is `html.has-motion`, set before paint by `public/theme-init.js` from `(prefers-reduced-motion: no-preference)`.
- `motion.css:14-18` only resets `scroll-behavior`. It does NOT kill transitions or keyframes globally. Relies on gate.
- Hero film is auto-play. Pause/replay exists (`FilmControl.tsx`), hidden without motion (`controls.css:73`).
- Gap: transitions in `controls.css`, `chrome.css`, `faq.css`, `ruler.css:64`, `phone.css:44`, and `flow.css:44,89` are NOT gated by `.has-motion`.

Perf risk: rAF in film and flow, scroll listeners in useScrollKit, 270 KB JS. Only `once.css`, `hero.css`, `retries.css` use transform/clip-path (compositor-friendly). `ruler.css:64` and `ruler.css` width/left animate layout.

## 8. Layout & responsive

- Max-width `--measure` 1200px (`tokens.css:42`) via `.wrap` (`layout.css:2-6`).
- Section rhythm: `.section` padding `clamp(72px,10vw,144px)` (`layout.css:9-12`). Loud `clamp(64,9vw,128)` (`:20-23`), quiet `clamp(96,14vw,200)` (`:24-26`).
- Fluid type: 8 clamp() display sizes (see 2a). Largest `states.css:15` 64→232px.
- Line length: `.status-list p` max 34ch (`states.css:23`). Body max not set globally.
- Touch targets: `.button` min-height 44px (`controls.css:7`), sm 40px (`:29`), copy 32px (`:81`). Footer links 8px pad (`chrome.css:157`). Ruler and flow pins 12–16px (`ruler.css:23`, `flow.css:84`). Not measured in browser. "11 controls under 24px" was not reproduced from declarations. Candidates: ruler pins, flow pins, footer links if 8px pad + 14px line.
- No mobile nav (section 4).
- Mobile phone shell via container units (`phone.css`).

## 9. Accessibility

- Skip link: `App.tsx:47-49`, `reset.css:79-92`. Visible on focus.
- Landmarks: `<header>`, `<main id="main">`, `<footer>`, labelled navs (`Header.tsx:32`, `Footer.tsx:27`, `Rail.tsx:9`).
- Headings: one h1 (`Hero.tsx:172`), h2 per section via SectionHead (`SectionHead.tsx:22`), `Tradeoff.tsx:9`.
- Sections labelled via `aria-labelledby` (`Section.tsx:28`).
- Hidden/visible duplication: `Hero.tsx:225` sr-only "Delivery status: sent." while `Hero.tsx:226` `aria-hidden` word box.
- Focus-visible: only two rules: `controls.css:144` (option) and `chrome.css:115` (rail). NO global `:focus-visible` ring for buttons/links/summary. Default UA outline relied upon. Weakness.
- Status: colour is never sole cue, spelled-out words (`status.css:1-3`).
- Contrast: palette measured in `mockups/proposals/2026-11-04/palette-tokens.css` (per `tokens.css:5-6`). Landing-specific ratios not in repo. Inverse band contrast not measured.
- Axe: `S/scripts/verify.mjs:4` runs axe-core in 8 combinations (390/1440 × light/dark × motion/reduced). `axe-core` is a devDep.
- `ScrollRegion` has `role=region`, `tabIndex=0`, label (`ui/ScrollRegion.tsx:10`).
- `aria-pressed` on theme toggle conflicts with changing label (`Header.tsx:50-51`).

## 10. Landing vs web app

Sources: `W/src/theme/tokens/palette.css`, `roles.css`, `scales.css`, `components/brand.css`, `surface.css`, `W/src/styles.css`, `W/src/ui/ui.css`, `W/src/ui/brand/Brand.tsx`, `W/src/signin/signin.css`.

- Palette: IDENTICAL. `W/src/theme/tokens/palette.css` copies `S/src/styles/tokens.css:59-89` values (comment `:3-6`). Web roles map ink to accent (`roles.css:27-32`). Design doc round 2 (`S/docs/designs/2026-11-05-console-on-the-landing-style.md:221-232`) says applied.
- Design doc status still `draft` (`:2`) though applied. Doc inconsistent.
- Mockup `mockups/proposals/2026-11-05/styles.css:61-126` uses same ink values; its "landing" column = the console re-skin, not the landing page itself. It does not mock the landing.
- Type: same Inter/JetBrains (`W/src/styles.css:31-39`). Web body ~14px (`W/src/theme/tokens/scales.css`, `--nt-text-body`), landing body 16–17px (`chrome.css:48`, `hero.css:29`, `states.css:22`). Design doc open question 2 (line 267) unresolved.
- Radius: web uses `--radius-control`, `--radius-sm`, `--radius-pill`, one `--radius-card` fallback 0.75rem. Sharp gives 0. Mostly consistent.
- Controls: web uses 38/32px (design doc line 33). Landing 44/40/36px (`controls.css:7,29,42`). Density diverges.
- Shadows: web `ui.css:89` `--shadow-panel`, `signin.css:190` `--shadow-card`. Sharp sets none. Consistent in effect.
- Logo: landing hand bell (`BrandMark.tsx`) vs web `BellIcon` (`Brand.tsx:5`). Divergent geometry, same concept.
- Hex: `W/src/signin/signin.css:189,198-200,214,228` mail-card colours + text greys outside palette. Declared intentional in design doc (line 167).
- Motion: landing has scroll drift and films; web has `prefers-reduced-motion` gating in `signin.css:240` only. Landing story (demo) not in app.
- Components: landing has no status pill/table vocabulary; web has `statusPill.tsx`, `ReasonChip`, `StatTile`, `ConfirmAction`. Landing `StatusWord` (`components/ui/Status.tsx`) is the big-type analogue.
- First app screen: Overview (`W/src/pages/Overview.tsx`), mono badges, tables. Landing's hero film does not appear there.
- Landing claims the app does not match: "every number about the service is read from its source" (Footer.tsx:35-36). Web app shows live numbers from API; landing shows samples. Not a contradiction, but verify the proto-based facts exist in web.

Visual continuity: 3/5. Palette, typeface, sharp geometry, ink primary match (strong). Density, type scale, brand mark, motion vocabulary and eyebrow treatment diverge.

## 11. Strengths / Weaknesses / Improvements

Strengths (max 5):
1. Single semantic role layer; web copies it; palette identical (`tokens.css:54-90`, `palette.css`).
2. Motion gated before paint; film pausable; hidden-tab pause (`theme-init.js`, `film.ts:80`, `FilmControl.tsx:11`).
3. Strict CSP, no inline script, immutable asset caching (`_headers:8-26`).
4. Content honesty: facts from proto at build; sample labels (`Footer.tsx:35`, `States.tsx:36`).
5. Prerendered with dark no-JS default; axe in 8 combos (`prerender.mjs`, `verify.mjs:4`).

Weaknesses (max 8):
1. No mobile nav; sections unreachable under 900px (`chrome.css:27-37`, `Header.tsx`).
2. Inverse status band: in light theme `#09090b` with dark-theme hues `#4ade80/#fbbf24/#ff6f91` (`tokens.css:92-125`, `States.tsx:9`). Status hue flips between bands. Neon-on-black standout.
3. Reduced-motion incomplete: many transitions not gated by `.has-motion` (`controls.css:15`, `chrome.css:104`, `faq.css:40`, `ruler.css:64`, `phone.css:44`).
4. No global focus-visible style (`controls.css:144`, `chrome.css:115` only).
5. Font-size sprawl: 17 distinct declared + shorthands; 8 fluid display clamps (2a).
6. Eyebrow tell: uppercase mono 12px tracked on every section head (`layout.css:64-68`), numbered 01–09 (`Eyebrow.tsx:5`, `SectionHead` index props). Templated.
7. Theme toggle state signals conflict (`Header.tsx:50-55`).
8. Bundle: 270 KB raw JS on a static page; brand mark duplicated; footer mark duplicated inline (`Footer.tsx:8-25`).

Improvements (ranked):
1. Add mobile nav or horizontal anchor row <900px. What: visible menu/scroll row. Why: no nav on phone. Effort M. Files `chrome.css:27-37`, `Header.tsx:32-42`.
2. Global `:focus-visible` ring using `--action-bg`. Why: WCAG 2.4.7/2.4.11. Effort S. Files `reset.css` or `controls.css`.
3. Status hues per band: inverse band uses its own status tokens, check ≥4.5:1. Why: colour consistency and contrast. Effort S. Files `tokens.css:92-125`, `status.css`.
4. Extend reduced-motion: gate or zero every transition, `motion.css:14`. Effort S.
5. Collapse font scale to 5–6 steps tied to `@ralvarez-ts/tokens` type scale. Why: 17+ sizes. Effort M. Files `flow.css:148,182,188,120`, `states.css:15,22`, `hero.css:29,92,136,149`, `retries.css:27,66,73`, `once.css:85,103`, `chrome.css:32,48,129`.
6. Move 18 hex literals to tokens. Effort S. Files `phone.css:4-16`, `Footer.tsx:12-16`, `useMotion.ts:5`.
7. Drop uppercase/numbering on eyebrows or make sentence case. Effort S. Files `layout.css:64-68`, `SectionHead.tsx:21`, `Eyebrow.tsx:5`.
8. Touch-target audit in browser: pins, footer links. Effort S. Files `ruler.css:23`, `flow.css:84`, `chrome.css:155-158`.
9. Replace provisional bell with final mark or ui-core `BellIcon`. Blocked by backlog j8u0so. Effort S. File `BrandMark.tsx`.
10. Delete duplicate palette: consume `@ralvarez-ts/tokens` in both site and web. Effort M. Files `tokens.css:54-90`, `palette.css:1-6`.
11. Split film/flow JS to lazy chunk. Effort M. File `Hero.tsx`, `Flow.tsx`, `vite.config.ts:38`.
12. Flip design doc `status: draft` to accepted or superseded. Effort S. File `S/docs/designs/2026-11-05-console-on-the-landing-style.md:2`.

## 12. Backlog items

1. `ralvasend-01` Mobile nav. Acceptance: at 390px every section reachable in ≤2 taps. Effort M. P1.
2. `ralvasend-02` Global focus-visible ring. Acceptance: Tab through header, hero, footer shows ring with ≥3:1 vs background. Effort S. P1.
3. `ralvasend-03` Inverse band status hues. Acceptance: each status word ≥4.5:1 on band in both themes. Effort S. P1.
4. `ralvasend-04` Reduced-motion completeness. Acceptance: with `prefers-reduced-motion: reduce`, no transition or keyframe runs outside a gated class. Effort S. P2.
5. `ralvasend-05` Font scale collapse. Acceptance: built CSS declares ≤8 distinct font-size values. Effort M. P2.
6. `ralvasend-06` Theme toggle semantics. Acceptance: one state signal (label or aria-pressed), screen reader announces once. Effort S. P2.
7. `ralvasend-07` Token hygiene. Acceptance: zero hex literals in `src/**` outside `tokens.css`. Effort S. P3.
8. `ralvasend-08` Eyebrow style decision. Acceptance: one documented eyebrow treatment, applied to all 9 sections. Effort S. P3.
9. `ralvasend-09` Design doc status. Acceptance: `docs/designs/2026-11-05-…` status matches applied state. Effort S. P3.
10. `ralvasend-10` Touch targets. Acceptance: all interactive elements ≥24×24 CSS px in browser audit. Effort S. P2.

## 13. Library / design-system gaps

Hand-rolled here, should live in `@ralvarez-ts/*` or `claude-design`:
- Sharp palette role layer: duplicated between `S/src/styles/tokens.css` and `W/src/theme/tokens/palette.css` (comment says "copied rather than imported", `palette.css:3-6`).
- Bell mark: `S/src/components/ui/BrandMark.tsx` vs `@ralvarez-ts/ui-core` `BellIcon` used by web.
- Footer family mark SVG: `S/src/components/Footer.tsx:8-25`.
- Button/ButtonLink/Eyebrow/SectionHead/Section: `S/src/components/ui/` (web has its own surface/ui).
- StatusWord + film control: `S/src/components/ui/Status.tsx`, `FilmControl.tsx`.
- Motion hooks: `S/src/lib/useMotion.ts` (useTheme, useScrollKit, onceInView), `S/src/lib/film.ts`.
- Ruler/ScrollRegion/CopyBlock: `S/src/components/ui/`.
- Skip-link and focus ring: `S/src/styles/reset.css:79-92` belongs in a shared base.
- Boot script `S/public/theme-init.js` duplicated in intent with web theme init (not verified).
