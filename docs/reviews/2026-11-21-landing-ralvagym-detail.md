---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
---

> **Review note.** Checked after the review: the H1 accessible name reads "Say what you lifted." in Chromium (the lines are block-level), so weakness 3 and `ralvagym-03` are not defects. `pnpm data` exiting 1 was reproduced.

# ralvagym landing review

Scope: `ralvarez-apps/ralvagym/site/` (src, scripts, index.html, vite.config.ts) vs `web/src`, `web/REVIEW.md`, `docs/`. Read-only. Playwright not run. Contrast computed by script (`/tmp/landing-review/contrast.py`). Capture digests checked by script (`/tmp/landing-review/digest.py`).

**Headline: `pnpm data` currently fails.** 7 of 46 capture inputs drifted (`src/data/captures.json`, gen-data.mjs:143-153 exits 1, package.json:12,14 run it before dev and build). Build is red until `task web:captures` runs.

## 1. Stack & build

| Item | Value | Ref |
|---|---|---|
| Framework | React 19.3.1, Vite 8.3.8, @vitejs/plugin-react 6.3 | package.json:22-38 |
| Build | `tsc --noEmit && vite build && node scripts/prerender.mjs` | package.json:13 |
| Pre-steps | `pnpm data` (gen-data) before dev/build/typecheck | package.json:12,14,16 |
| Tokens | `@ralvarez-ts/tokens` ^0.1.18, resolved 0.1.18 | package.json:23; node_modules/.pnpm |
| Tailwind | 4.3.5, used only to compile `@theme` | vite.config.ts:8-11; styles/tokens.css:3-6 |
| CSS | 28 files, 42,067 B; `cssCodeSplit: false` = one sheet | `src/styles/index.css:5-29`; vite.config.ts:12 |
| Fonts | Inter var 100-900 (47 KB), JetBrains Mono var 400-800 (31 KB), self-hosted, `font-display: swap` | styles/fonts.css:1-12; public/fonts |
| Font preload | both woff2 preloaded | index.html:16-17 |
| i18n | none; `lang="en"`. Dashboard captures are Spanish | index.html:2; facts.ts captions |
| Theme | `data-theme` set before paint, `localStorage gym-theme`, `prefers-color-scheme` default | index.html:21-38; lib/motion.ts:59-107 |
| Deploy | wrangler.jsonc + wrangler.deploy.jsonc; public/_headers with CSP hash | public/_headers; prerender.mjs:67-70 |
| Env (hard) | `VITE_APP_ORIGIN` throws at module load if missing or malformed; affects `vite dev` too | data/facts.ts:234-249 |
| Env (hard) | prerender throws without `SITE_URL` in production | scripts/prerender.mjs:27 |
| Entry | no StrictMode (film side effects) | src/main.tsx:9-14 |

## 2. Tokens & palette

- Own layer on the package's `sharp` layer. Package imported at tokens.css:18-19. Palette overridden per theme at tokens.css:23-50 (dark: `--color-bg #0d0f0b`, `--color-accent-text #c5f03a`; light: `#f6f7f0`, `#507200`).
- Semantic roles tokens.css:53-66. Spacing 4/8/12/16/24/32/48/72/112 (tokens.css:68-76). Durations 160/320/640/1100 ms and `--ease-spring` as `linear()` with no fallback (tokens.css:81-87).
- Radii restored to 4/4/3/999/2/1 px (tokens.css:97-104).
- Own roles: `--accent-record #ff6f91` dark, `#b0204f` light, `--on-loud #07090c`/`#fff` (tokens.css:106-123).
- Ink band literals bypass the package (tokens.css:134-150).
- **Hex literals:** 48 lines in `tokens.css`, 32 distinct values. Zero hex in component CSS. Footer.tsx:5 has 5 (FamilyMark mask fills, `#fff`/`#000`). Bypass is confined to the token file.
- **Font-size declarations:** 16 distinct `font-size:` values (14px, 15.5px, 13px, 17px, 15px, 0.88em, `min(18.6vw,168px)` at hero.css:9, `clamp(44px,7.4vw,108px)` tools.css:22, `clamp(30px,3.6vw,48px)` mark.css:57, `clamp(26px,3.6vw,44px)` week.css:70, `clamp(18px,1.6vw,20px)` hero.css:37, `clamp(17px,1.5vw,19px)` reset.css:101, 1em, 1.35em, 0.92em, 0.5em). `font:` shorthands add roughly 20 more distinct sizes. All px/clamp, none in rem. Contrast with the app, which moved to rem (web/REVIEW.md P1 "Text size ignored").
- **Weights:** 300, 400, 500, 600, 650, 700, 750, 800, 850, 880. Odd ones: 650 (exchange.css:61), 750 (hero.css:82, estimate.css:113, examples.css:17, start.css:25), 850 (reset.css:96, tradeoff.css:11, start.css:59), 880 (hero.css:12 via `var(--hero-weight, 880)`, estimate.css:54,105, exchange.css:195, mark.css:6). `--hero-weight` is written per frame by the film (Hero.tsx:41, 89, 101, 109) and transitioned by CSS (hero.css:26-28), so the CSS transition lags the JS writes.
- **Breakpoints (7 px values, mixed min/max):** 599 max (week.css:139), 640 min (footer.css:61), 699 max (capture.css:57), 760 min (exchange.css:9,37,132,181,259), 900 min (header.css:53, tools.css:15, examples.css:10, tradeoff.css:19,28), 1000 min (hero.css:48, week.css:6,161, mark.css:49, estimate.css:6, start.css:6), 1360 min (rail.css:6).
- **Animations:** keyframes `marquee` (tools.css:103), `ping` (capture.css:43), `blink` (exchange.css:78, only under `.exchange.is-typing`, so effectively gated), `drift` (mark.css:34, under `@supports (animation-timeline: view())` and `.has-motion`).
- Container units: `cqi` at exchange.css:195, with `container-type` at exchange.css:179. No `@container` rules.

## 3. Page anatomy

| # | Section (file) | Job |
|---|---|---|
| 0 | Skip link, sticky header (Header.tsx:25-57) | nav, sign-in, theme |
| - | Section rail, ≥1360 px (Rail.tsx) | in-page ticks |
| 1 | `#hero` (Hero.tsx:127-290) | H1 "Say what / you lifted.", lede, 4 steps, 8.2 s film of a sample exchange, 101.3 kg readout |
| 2 | `#tools` loud band (Tools.tsx:48-72) | "20 tools. 4 ask first." marquee of tool names |
| 3 | `#say` (Examples.tsx:7-53) | 7 sentence-to-call ledger rows |
| 4 | `#week` (Week.tsx:66-219) | Week strip, count-up totals, 3-column trio 01/02/03 (said / saved JSON / dashboard capture) |
| 5 | `#mark` ink band (Mark.tsx:6-58) | Giant 117.2 kg, "no real change in 8 sessions" |
| 6 | `#estimate` (Estimate.tsx:18-93) | Reps slider 1-15 at 80 kg, trust cutoff at 10 reps, 3 principles |
| 7 | `#tradeoff` (Tradeoff.tsx:6-23) | Manifesto + 3 "accepts" |
| 8 | `#start` (Start.tsx:14-49) | 5 copy-paste commands, 4 FAQ, closing "Next set's on you." |
| - | Footer (Footer.tsx:25-55) | |

- Hero is an autoplaying film, pausable (FilmControl). Interactive only in Estimate (slider) and Tools (pause).
- **CTAs:** 4 "Sign in" (Header.tsx:45, Hero.tsx:145, Start.tsx:43, Footer.tsx:34) plus "See how it works" (Hero.tsx:148). No demo link, though `web/src/demo` exists.
- **Copy, specific:** "Bench 80 kilos for 8, 8 and 7." (facts.ts:82); "unit_known: false" (facts.ts:90); "The server’s rule: ‘…’" quoted from validate.go via gen-data; "Your best mark, 117.2 kg. And the honest part: no real change in 8 sessions." (Mark.tsx:19-20).
- **Copy, filler or cute:** "An estimate that knows when to shut up." (Estimate.tsx:23-25); "Talk like you’re at the gym." (Examples.tsx:12); "Four messages. A week on the board." (Week.tsx:70-72); "Next set’s on you." (Start.tsx:41).
- **Copy contradiction:** Examples.tsx:17 says "The server only ever reads the call, never your sentence." FAQ facts.ts:201 says the server stores `source_text` when the agent includes it.
- **Naming drift:** same section is "Examples" in the rail (Rail labels, App.tsx:27), "How it works" in nav and footer (App.tsx:20, Footer.tsx:35).
- Principles numerals 10 / 3 / 0 (Estimate.tsx:82). Only 10 is bound to data (`data.analytics.reliableReps`, Estimate.tsx:13); 3 is typed (facts.ts:169) though gen-data checks `minSessions` (gen-data.mjs:91).

## 4. Header

- Items: skip link (Header.tsx:25), brand = inline Barbell + text "ralvagym" (:30-33), nav `Main` (:34): "How it works" `#say`, "The trade-off" `#tradeoff`, "Sign in" primary sm, theme toggle (:48-56).
- Sticky 64 px, `color-mix` 86 %, `saturate(1.4) blur(12px)` (header.css:1-6), hairline on `.is-stuck` at scrollY>8 (motion.ts:129-136).
- **No mobile nav.** Header links `display:none` below 900 px (header.css:41-42, shown at 53-57). Below 900 px only brand, Sign in and toggle are visible. Footer repeats two links (Footer.tsx:35-36). The rail is hidden below 1360 px.
- Toggle: `aria-pressed` plus a state-changing label "Theme: dark. Switch to light" (Header.tsx:51-52). Two competing state patterns.
- Toggle initial state is `dark`, corrected in an effect (motion.ts:60-66). Light-theme visitors see a label flip after hydration. ralvafi hides until `mounted` (family-chrome review).
- Toggle hidden without JS (button.css:40-41). Its hit box is 40 px (`size="sm"`, button.css:28-32), below the 44 px used elsewhere.

## 5. Footer

- Family credit: inline FamilyMark SVG, mask id `family-cutout` (Footer.tsx:4-23, 29-32), link to `github.com/ralvarez-apps`. Text "A ralvarez-apps product".
- Nav: Sign in, How it works, Trade-off (Footer.tsx:33-37). No Top, no Demo.
- Note: "Sample exchanges are labelled. Dashboard captures are the real app on demo data; its interface is in Spanish." (Footer.tsx:38-40). Good provenance.
- `<details>` "Where every number on this page comes from", 7 rows from `sources` (Footer.tsx:41-51, facts.ts:218-232). Strongest honesty feature.
- No version or status line.
- Footer nav link hit area ~38 px (footer.css:31-35, 8 px padding plus line-height), below 44 px.

## 6. Logo & brand

- Header mark is `Barbell` (ui/Barbell.tsx:4-8, 26×14). The app's icon is three bars (backlog `hbkdsw`, cited in docs/backlog/done/q3x8kd-*.md:33). In the dashboard capture, the app glyph is a "++" bar mark (`site/public/img/week-dark.webp`).
- `BrandMark` (brand-kit square and dot) is exported (ui/index.ts:2) and used only in Eyebrow.tsx.
- `ralvarezdev/ralvarez-brand-kit` has no barbell or ralvagym references (grep). The logo has no brand-kit source.
- Favicon `public/favicon.svg` (299 B). `og.png` 69 KB. og tags injected by prerender (prerender.mjs:47-49), not in index.html.
- Family mark: landing FamilyMark is inline in Footer.tsx with mask `family-cutout`; ralvafi has `family-cut` in its own file (family-chrome review). Five sites hold private copies.

## 7. Motion & animation

| Thing | Trigger | Tech / timing | Reduced-motion | Perf |
|---|---|---|---|---|
| Hero film | 30 % visible, autoplays once (useFilm.ts:142) | rAF timeline, 8.2 s (Hero.tsx:94-95). Typing 29 ms/letter, +110 ms after `,.` (Hero.tsx:10-19) | gated by `motionAllowed()` (useFilm.ts:129); end state is the markup | per-frame DOM class/text writes; pauses on hidden tab (useFilm.ts:123-126) |
| `--hero-weight` tween | film | CSS transition `font-weight .55s spring` (hero.css:26-28) | `.has-motion` | JS var and CSS transition both drive it |
| Count-up | Week view | `countTo` 900 ms (Week.tsx:35), default 1200 ms (motion.ts:31) | returns final value if no motion (motion.ts:37-39) | rAF |
| Week fill | 30 % visible (Week.tsx:23-45) | `setTimeout` 250 + 520i ms | skipped without motion (Week.tsx:11) | fine |
| Reveal | `.reveal` once at -12 % (motion.ts:110-126) | opacity/translate 640 ms, stagger `--i*70ms` (motion.css:3-12) | gated `.has-motion` | fine |
| Ticker | auto | `marquee` 70 s linear infinite (tools.css:94,103) | `.has-motion`; button hidden otherwise (tools.css:52-54) | pauses on hover and focusin (Tools.tsx:38-45, tools.css:99-101) |
| Theme switch | toggle | View Transition, circle `clip-path` 520 ms (motion.ts:80-101) | gated; falls back to instant apply | fine |
| Mark drift | scroll | `animation-timeline: view()`, `drift` (mark.css:24-36) | `@supports` + `.has-motion` | compositor-friendly |
| Capture ring | load | `ping` 2.4 s × 3 (capture.css:40-43) | `.has-motion` | finite |
| Caret blink | typing | `blink` 1 s × 5 (exchange.css:76-78) | only under `.is-typing` | finite |
| Exchange / barbell | film | transitions 0.42-0.62 s spring (exchange.css:119-167) | `.has-motion .exchange` | fine |
| Rail, buttons, header, steps | hover/focus | 160-320 ms transitions (rail.css:33-38, button.css:14, header.css:8, hero.css:72) | **not gated** | trivial |

- **No `@media (prefers-reduced-motion)` block anywhere.** Reduced motion is handled by a JS class (index.html:30-36) that updates live (index.html:35). verify.mjs:206 runs `reduced=true`. Works, but CSS-only reviewers see nothing.
- Blink is under `.is-typing`, which only the film sets, so it is effectively gated. Not a violation.
- Spring `linear()` easing (tokens.css:87) has no fallback.

## 8. Layout & responsive

- Measure `--measure: 1200px` (tokens.css:78; layout.css:2). Gutter `clamp(16px,4vw,48px)` (tokens.css:79).
- Section padding is fluid clamp per band (tools.css:5, hero.css:2). Measured band 144 px at 1440 (docs/designs/2026-11-05-app-style-alignment.md:65-67).
- Line length: lede 56ch (reset.css:104), tools 44ch (tools.css:33), tradeoff h2 16ch (tradeoff.css:7).
- Hero H1 `min(18.6vw,168px)` (hero.css:9) is 72 px at 390 and 168 px from about 903 px. **Not measured** at 320 px; nowrap lines (hero.css:17) could overflow.
- H2 `clamp(34px,5.2vw,64px)` (reset.css:96). Tools h2 up to 108 px (tools.css:22). Mark numeral `min(30vw,380px)` (mark.css:6).
- Touch: buttons 44 px (button.css:6), sm 40 px (button.css:29), footer links ~38 px, rail 28 px desktop only (rail.css:21).
- No `@container` rules; only the `cqi` readout at exchange.css:195.

## 9. Accessibility

- Good: skip link (Header.tsx:25; reset.css:81-94); landmarks `header`, `nav[Main]`, `main#main`, `nav[Sections]`, `footer`, `nav[Footer]`; one H1 (Hero.tsx:132); H2 per section; H3 in Week trio (Week.tsx:152) and accepts (Tradeoff.tsx:15); aria-current on nav and rail; figure labelled by caption (Hero.tsx:173, 281); barbell `role=img` with a long aria-label (Hero.tsx:217-222); Estimate range has `aria-describedby` and live verdict (Estimate.tsx:44, 65); CopyBlock live region (CopyBlock.tsx:48-54); FilmControl sr-only subject (FilmControl.tsx:21); ticker duplicate track `aria-hidden` (Tools.tsx:24), pause on focus (WCAG 2.2.2, Tools.tsx:38).
- **H1 accessible name.** JSX has two block spans with no whitespace between them (Hero.tsx:133-135). `textContent` is "Say whatyou lifted." Fix with `{' '}`.
- **Focus.** One global `:focus-visible` (reset.css:62-65, 2 px, offset 3 px, `var(--focus-ring)`). Rail reveal on focus (rail.css:45). Skip link (reset.css:92). Ring colour = package `--color-focus` = `--color-text` (sharp.css:45) → light ink on dark, dark ink on light; on the loud band `--on-loud` (tools.css:7). Ring is ink, same as the app, not teal.
- **Contrast** (computed, `contrast.py`): all text pairs ≥ 4.5:1. Lowest text: light accent `#507200` on surface `#eaecdf` 4.69; light border-control `#6b715c` 4.70 (non-text, ok); dark border-control `#6f7960` 4.20 (non-text 3:1, ok). Dark lime `#c5f03a` on `#0d0f0b` 14.58. Dark coral band `#ff6f91` with `#07090c` 7.53. Light crimson band `#b0204f` with `#fff` 6.63. Ink band text 17.3.
- **Non-text fail-ish:** the hero step list encodes state only by the 3 px left border (hero.css:64-97). Pending border `--border-subtle #272c1f` is 1.34:1 on the dark page. The done state is lime, the now state is coral. Colour-only state, no text.
- Capture renders the same full `alt` on each desktop and mobile `<img>` (Capture.tsx:37-48). Check CSS hides the inactive set. Not verified.
- verify.mjs: axe-core 4.14.1 (wcag2a/aa/21/22aa + best-practice) in 8 combinations, forced-colors run, JS off (verify.mjs:8-28, 203-206, 270). Wired into `pnpm check` (package.json:18).
- No `prefers-contrast` or `forced-colors` CSS beyond the eyebrow and film-control blocks (eyebrow.css:35, film-control.css:41).

## 10. Landing vs web app

Sources: `web/src/styles/tokens.css:4-50`, `web/src/components/ui/*`, `docs/designs/2026-11-05-app-style-alignment.md` (round implemented, lines 413+).

| Axis | Landing | App (`web/`) | Verdict |
|---|---|---|---|
| Palette | Magnesio, `#c5f03a` dark, `#507200` light | identical hex (web tokens.css:42-50) | match |
| Accent | lime (dark) / olive (light) | `--series` same values | match |
| Band colour | coral `#ff6f91` dark / crimson `#b0204f` light | `--pr` same hex | match, but landing-only |
| Type | Inter 100-900, h2 850 | Inter, display 800 `clamp(2rem,3vw,2.75rem)` (web tokens.css:13) | aligned in the round |
| Body | 16/1.6 | 16/1.6 (proposal) | aligned |
| Radius | 4/3/2/1 px, pill 999 | `--r: 4px` (web tokens.css:18) | close |
| Motion | `--ease-out` `cubic-bezier(.16,1,.3,1)`, 160 ms | same (web tokens.css:19) | match |
| Focus | 2 px ink, offset 3 px | 3 px ink, offset 3 px (web tokens.css:23) | near match |
| Header | sticky 64 px, blur | sticky `TopBar` (web/components/ui/TopBar.tsx) | aligned |
| Skip link | present | present (`web/src/components/ui/SkipLink.tsx`) | aligned. `web/REVIEW.md` P3 "No skip link" is stale |
| Logo | barbell + wordmark | three bars / "++" glyph | **mismatch** |
| Language | English | Spanish | by design, footer notes it |
| Density | 72-144 px between bands | 24-96 px | by design |

- **Captures:** `captures.json` says app digest `e436381017f1`, captured 2026-11-05 from data frozen 2026-10-24. Seven web inputs changed since (`ChartCard.tsx`, `DayStrip.tsx`, `Plate.tsx`, `SessionPanel.tsx`, `components.css`, `views.css`, `CalendarView.tsx`). Captures are stale relative to the app. Week capture shows the lime app (`week-dark.webp`), so the "old cyan app" in the family-chrome review is no longer true.
- **Stack:** app still Preact (`web/src/app.tsx:1` imports `preact/hooks`). ADR 0005 (react) is `accepted`, migration not started.
- **ADR 0003** (Magnesio) is `status: proposed` (docs/adr/0003...:3) yet landing and app implement it.
- **Claims the app does not match:** "Sign in" → `/login` exists (`web/src/components/Login.tsx`). Captures match the stated numbers (4 sessions, 66 sets, 4 h 3 min, 117.2 kg). Note: the landing says "Demo" nowhere; the app has `Demo` in its header (week-dark.webp top bar).
- **Visual continuity: 4/5.** Palette, type scale, radius, focus, motion curve and header match. Logo, language and density differ. Captures are stale.

## 11. Strengths / Weaknesses / Improvements

**Strengths (5)**
1. Provenance: every block labelled real / real run / sample; footer source table (Footer.tsx:41-51; facts.ts:218-232).
2. gen-data guards tool count, destructive count, Epley, rule text, quick start against the Go repo (scripts/gen-data.mjs:69-116).
3. Motion discipline: film final state = server markup; JS-off and reduced-motion show the answer (useFilm.ts:26-31; Hero.tsx:21).
4. Palette and radii are token-only in component CSS (zero hex outside tokens.css).
5. Specific copy with real field names and error codes (facts.ts:19-21; ledger rows 80-100).

**Weaknesses (8)**
1. Build red: 7 of 46 capture digests drifted; `pnpm data` exits 1 (gen-data.mjs:150-153).
2. No mobile nav below 900 px (header.css:41-42).
3. H1 accessible name missing space (Hero.tsx:133-135).
4. Logo is a one-off barbell not in brand-kit; app uses a different mark.
5. Copy contradicts itself on stored sentence (Examples.tsx:17 vs facts.ts:201).
6. Hand-typed numbers that gen-data does not bind: estimate 101.3 (facts.ts:23), principle 3 (facts.ts:169), "Four tools"/"All twenty" text (Tools.tsx:57,64; facts.ts:209), week totals and mark (facts.ts:110, 154-160, labelled real run).
7. Ungated short transitions and no CSS reduced-motion block (rail.css:33-38, button.css:14).
8. Film engine forked from ralvafi (`useFilm.ts` 163 lines vs ralvafi 158, `useMotion` vs `motion`; `dur`/`_p` vs `instant`/`_done`), diverging.

**Improvements (ranked)**

| # | What | Why | Effort | Files |
|---|---|---|---|---|
| 1 | Refresh captures (`task web:captures`) or pin the digest; make `pnpm data` pass | build is red | S | site/src/data/captures.json, scripts/gen-data.mjs |
| 2 | Mobile section nav (<900 px): disclosure menu or horizontal anchor strip | sections unreachable on phones | M | components/Header.tsx, styles/header.css |
| 3 | Add `{' '}` between H1 spans | accessible name reads "whatyou" | S | sections/Hero.tsx:133-135 |
| 4 | Decide the logo: one mark in brand-kit, used in header, footer, app | three marks in circulation | M | ui/Barbell.tsx, ui/BrandMark.tsx, footer |
| 5 | Replace typed numbers with generated ones (tool count, "Four", "twenty", 101.3, 3) | copy drifts silently | S | Tools.tsx:57,64; facts.ts:23,169,209 |
| 6 | Fix "never your sentence" vs `source_text` | honesty | S | sections/Examples.tsx:17; facts.ts:201 |
| 7 | Add `@media (prefers-reduced-motion: reduce)` to ungated transitions | CSS-only readers and the rule | S | rail.css, button.css, header.css, hero.css:72 |
| 8 | Pending step state: text or ≥3:1 indicator | 1.34:1 colour-only state | S | styles/hero.css:64-97 |
| 9 | Move H1, H2, and cqi to rem and to a clamp with min/max from the app's scale | matches app, browser text size | M | styles/hero.css:9, reset.css:96 |
| 10 | Add a Demo link to the web app (demo build exists) | visitors cannot see live UI | S | footer, facts.ts |
| 11 | Un-fork `useFilm`/`motion` with ralvafi; one shared module | drift | M | lib/useFilm.ts, lib/motion.ts |
| 12 | ADR 0003 to `accepted`, add ADR for the logo | docs match code | S | docs/adr/0003 |

## 12. Backlog items

| id | Title | Acceptance | Effort | Pri |
|---|---|---|---|---|
| ralvagym-01 | Make `pnpm data` pass again | `pnpm data` exits 0 and reports 0 drifted captures | S | P1 |
| ralvagym-02 | Reach every section from a phone header | at 390 px every section anchor is one tap away (verify.mjs check) | M | P1 |
| ralvagym-03 | Fix H1 accessible name | `textContent` and accname read "Say what you lifted." | S | P1 |
| ralvagym-04 | Remove copy contradiction on stored sentence | one sentence both true against facts.ts:201 | S | P2 |
| ralvagym-05 | Bind hand-typed counts to generated data | no literal "four", "twenty", "3" in `src/**/*.tsx` | S | P2 |
| ralvagym-06 | Add CSS reduced-motion block for ungated transitions | grep finds the media block; emulated reduced run has no transform/opacity transitions | S | P2 |
| ralvagym-07 | Pending step state ≥3:1 or text | axe passes and state readable without colour | S | P2 |
| ralvagym-08 | One logo decision across landing, app, brand-kit | single mark source in brand-kit | M | P2 |
| ralvagym-09 | Add Demo link to footer | footer link opens the demo build | S | P3 |
| ralvagym-10 | Share film engine and motion hooks with ralvafi | one module, tests in both | M | P3 |

## 13. Library / design-system gaps

- **`useFilm` and `motion.ts`** (lib/useFilm.ts, lib/motion.ts): film engine, `onView`, `countTo`, `useTheme` with View Transition, `useReveals`, `useScrollKit`. Forked from ralvafi. Belongs in `@ralvarez-ts/*` motion module.
- **Chrome CSS** (`header.css`, `rail.css`, `footer.css`, `eyebrow.css`, `button.css`): five apps keep private copies. Belongs in `claude-design` or `@ralvarez-ts/tokens` as shared chrome.
- **FamilyMark**: inline in Footer.tsx, mask id `family-cutout` (ralvafi uses `family-cut`). Belongs in one shared SVG package.
- **Barbell and BrandMark**: landing-only glyphs; the brand-kit has neither. Belongs in the brand-kit.
- **Capture, Caption, Stamp, Tag, Section tone system, CopyBlock**: landing primitives (components/ui). `web/` has its own `SkipLink`, `TopBar`, `Kicker`. Belongs in a shared UI package.
- **Palette in two places**: tokens.css:24-50 and web/src/styles/tokens.css:42-50 carry identical hex. Belongs in `@ralvarez-ts/tokens`.
- **Verify and parity scripts** (verify.mjs, compare*.mjs, mutate-check.mjs): reusable across the estate. Belongs in a shared test helper.
- **gen-data** (`scripts/gen-data.mjs`): a reusable "page claims vs repo" pattern. Belongs in the repo tooling kit.

Not run: Playwright browser measurements (320 px H1 overflow, CLS, live contrast in the DOM). All ratios computed by script from the hex values in source.
