---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
---

> **Review note.** Checked after the review: the H1 accessible name reads once, so the duplicated `textContent` is not a double read. Existing item `f2smd7` (global focus ring) was a wrong premise and was deleted: `reset.css:19` has the rule.

# ralvafi landing review

Scope: `ralvarez-apps/ralvafi/site` (landing) vs `ralvafi/web/src` (app). Read-only. Not re-measured in a browser: LCP, mobile 40 ms, 28/25 font sizes, 15 animations (from brief). Counts below are from grep. Paths relative to `ralvafi/`.

## 1. Stack & build
- Vite ^8.3.5, React 19.3.1, Tailwind 4.3.4 used only for `@theme` (no preflight, `site/src/styles/tokens.css:9`), TS 5.9.3, Biome 2.6.4 (`site/package.json`).
- Prerender: `renderToString` into `dist/index.html` (`site/scripts/prerender.mjs:20-33`); hydrate if `#root` has children (`site/src/main.tsx:11-14`). No StrictMode, on purpose.
- CSS: 17 partials in `site/src/styles/` (76 KB src); `dist/assets/style-*.css` 36.5 KB; JS 266.8 KB.
- Fonts: self-hosted Inter 100-900 (48,256 B) and JetBrains Mono 400-800 (31,432 B), copied by `sync-shared.mjs:44`. Both preloaded (`site/index.html:9-10`), `font-display: swap` (`site/src/styles/fonts.css:4-5`).
- i18n: none. `lang="en"` (`index.html:2`).
- Theme: Light/Dark button; default follows system via pre-paint boot script (`index.html:20-26`). Stored key `ralvafi-theme`.
- Deploy: Cloudflare Workers static assets, `site/wrangler.jsonc` (`assets.directory: ./dist`); `scripts/deploy.mjs`; `task site:deploy`. CSP with boot-script hash (`public/_headers:5-7`, `prerender.mjs:35-44`). Good.

## 2. Tokens & palette
- Page tokens = own file `site/src/styles/tokens.css`, which imports `@ralvarez-ts/tokens/tokens.css` and `sharp.css` (`tokens.css:9-11`) (installed 0.1.18). Page colours are its own (`tokens.css:36-60`) because finance money roles fail 4.5:1 on paper (`sync-shared.mjs:6-7`).
- Light: paper `#f3efe6`, raised `#fbf9f4`, elevated `#e8e3d6`, ink `#16150f`, muted `#575346`, brand teal `#00758c` (`tokens.css:39-43`).
- Dark: `#131311` page, `#efebe0` text, brand `#3cc4de` (`tokens.css:51-55`).
- Bands: night `#0d0d0b` (tour, `tokens.css:79-87`), ink `#16150f` / dark `#2d2d2a` (trade-off, `tokens.css:88-104`).
- Radii: 26 `var(--radius-*)` refs, 0 literal radii except `--radius-detail:1px`, `--radius-track:2px` (`tokens.css:26-28`). Box-shadow: 6 declarations (`--shadow-frame`, `--shadow-fly` and uses).
- Spacing: `--space-1..9` = 4,8,12,16,24,32,48,72,112 px (`tokens.css:15-16`). Not all declared in use.
- Hard-coded colour outside tokens: 5 hits, all in `components/ui/FamilyMark.tsx:7-11` (mask `#fff/#000`, functional). Nothing else.
- Easings `--ease-out/--ease-in-out/--ease-spring` (`tokens.css:19-21`). Usage of spring not checked.

## 3. Page anatomy (`site/src/App.tsx:43-58`)
| # | section | job | file |
|---|---|---|---|
| hdr | Header | nav, Sign in, theme | `components/Header.tsx` |
| 1 | Hero `#top` | H1, lede, CTAs, sample ledger, running figure | `sections/Hero.tsx:98-193` |
| 2 | Dashboard `#dashboard` | real capture, 3-item legend `01-03` | `sections/Dashboard.tsx:21-74` |
| 3 | Tour `#tour` | 4 steps `01-04` beside sticky capture | `sections/Tour.tsx:15-81` |
| 4 | Currencies | 3 sample totals, `data-count` | `sections/Currencies.tsx:5-38` |
| 5 | Sheet | diff_rows/apply_rows interactive demo | `sections/Sheet.tsx:58-` |
| 6 | Agents `#ask` | sample MCP exchange | `sections/Agents.tsx:31-109` |
| 7 | Trade-off `#accept` | get/accept lists | `sections/Tradeoff.tsx:4-62` |
| 8 | Questions | 4 `<details>` FAQ | `sections/Questions.tsx:66-121` |
| 9 | Close | demo + sign in | `sections/Close.tsx:125-142` |
- Hero: static-looking, but auto-plays on 30% visibility (`lib/useFilm.ts:145-157`). Headline types, ledger lines land, total flies to figure (`Hero.tsx:27-96`).
- CTAs: 7 links to app/nav (header Sign in; hero "Try the live demo" + "See the dashboard"; close demo + sign in; footer Sign in + Demo). Wording generic but consistent.

## 4. Header (`components/Header.tsx:24-65`)
- Skip link `:26-28`. Brand = `BrandMark` + `Wordmark` inline SVG + sr-only "Ralvafi" (`:31-35`).
- Nav: 4 links (Tour, Spreadsheet, Agents, Trade-off; `App.tsx:18-23`) `display:none` below 900 px (`styles/chrome.css:14-19`). **No mobile nav**; on phones only Sign in + theme toggle show.
- Sticky, `color-mix 86%` + `blur(12px)` (`chrome.css:2-5`); hairline when scrollY>8 (`lib/useMotion.ts:142-150`).
- Theme toggle `:50-60`: visible text "Light/Dark" + `aria-pressed` + changing `aria-label`. Triple state; pick one.
- Section rail (`components/Rail.tsx`) only ≥1360 px (`chrome.css:22-23`); 8 ids, Close not in it.

## 5. Footer (`components/Footer.tsx:70-106`)
- Family credit (FamilyMark + "A ralvarez-apps product"), nav Top/Sign in/Demo, fine print naming sample data, `<details>` "Where every claim on this page comes from" listing `SOURCES` (`data/facts.ts` tail). No version/status line. No legal links.

## 6. Logo & brand
- Wordmark + mark are vector paths copied from `web/` by `sync-shared.mjs:48-58` into `src/generated/brand.ts` (generated, "do not edit"). Same vector as app `BrandMark.tsx`. Good.
- Teal mark `--brand-mark` fixed (`tokens.css:43`); app uses same teal (`web/src/styles/finance-tokens.css:246`).
- Favicon copied from `web/public/icon-source.svg` (`sync-shared.mjs:46`). og:image/url injected at deploy (`dist/index.html`).
- `ralvarez-brand-kit`: no `#00758c`, `#3cc4de`, `#f3efe6` hits in its md/css/json. Brand-kit consistency not confirmed.

## 7. Motion & animation
| # | thing | trigger | tech, timing | file |
|---|---|---|---|---|
| 1 | Hero film (type, rows, fly) | IO 30% once | JS timeline, 3.6 s + 900 ms WAAPI | `Hero.tsx:27-96`, `useFilm.ts` |
| 2 | Hero caret blink | film | CSS `steps(1) 3`, 1.05 s | `hero.css:56-57` |
| 3 | Hero row-in | film | CSS .38 s | `hero.css:65-66` |
| 4 | Count-ups (Currencies) | IO once | rAF 1600 ms, ease-out-quart | `useMotion.ts:93-119`, `Currencies.tsx:24` |
| 5 | Bracket landing | IO 35% | class `is-landed` +350 ms, CSS .32/.64 s | `useMotion.ts:122-140`, `shots.css:25-31,36` |
| 6 | Dashboard rise | scroll-driven | CSS `view()` timeline | `dashboard.css:15-17` |
| 7 | Tour progress bar | scroll-driven | CSS `view()` | `tour.css:4-6` |
| 8 | Tour step numeral colour, spotlight | scroll/active | CSS transition 640 ms | `tour.css:11,30` |
| 9 | Agent exchange | IO 30% once | JS timeline 3.6 s, `pop` .45 s | `Agents.tsx:12-29`, `agents.css:23-24` |
| 10 | Sheet row fly | user confirm | WAAPI 760 ms | `Sheet.tsx:29-55` |
| 11 | Theme circle | user toggle | View Transition + WAAPI 520 ms | `useMotion.ts:38-63`, `motion.css:3` |
| 12 | Header hairline | scroll | CSS .32 s | `chrome.css:6` |
| 13 | Button press / transitions | hover/active | CSS .16 s, translateY 1px | `controls.css:6,11` |
| 14 | FAQ chevron | open | CSS .32 s | `questions.css:14` |
| 15 | Rail label | hover/focus | CSS .32 s | `chrome.css:31-37` |

- Reduced motion: **no `prefers-reduced-motion` rule anywhere in CSS** (grep). Gating is only the boot-script class `has-motion` (`index.html:23-25`, `useMotion.ts:10-12`) set once at load; films/reveals hidden only under it. Ungated CSS transitions (#8, #12, #13, #14, #15) still run under reduced motion. Only `forced-colors` handled (`motion.css:4-8`).
- Perf: #6 and #7 scroll-driven, cheap. #1 and #9 run WAAPI with `getBoundingClientRect` on load.
- `useFilm` initial state `'done'` (`useFilm.ts:59`) so FilmControl says "Replay" before it plays.

## 8. Layout & responsive
- Container `--measure:1200px`, gutter `clamp(16px,4vw,48px)` (`tokens.css:17-18`, `layout.css:136`).
- Section padding `clamp(72px,10vw,144px)` (`layout.css:137`). 12-col grid (`layout.css:139`), section-head split ≥960 (`layout.css:143-146`).
- Measure: `.lede` 46ch, `.sub` 52ch (`reset.css:30-31`).
- Breakpoints (grep): 600, 759, 760, 900, 960, 1040, 1360 (7 values). App: 768 (48rem), 1024, 1280 (80rem) (`web/src/styles/main.css:547,676,692,697,826,834`).
- Font sizes: 40 `font-size` declarations, 25 distinct values (mix of px, clamp, em). Weights in use: 200, 300, 400, 500, 600 (+ 100-900 Inter axis).
- Tap targets: brand min-height 44 (`chrome.css:10`); other button sizes not checked.

## 9. Accessibility
- Skip link (`reset.css:25-29`), landmarks (header, nav Primary, main#main, footer nav), sections `aria-labelledby` (`Section.tsx:99-104`).
- Headings: one h1, h2 per section, h3 for steps/legend. Order OK.
- Focus: global `:focus-visible` 2px `--focus-ring`, offset 3px (`reset.css:19`). So the open item f2smd7 premise is partly stale; which element lacks ring not identified.
- Duplicate H1 text: sr-only plain string (`Hero.tsx:110`) plus aria-hidden per-char spans (`:111-122`). `textContent` has the headline twice (crawlers and copy-paste read both; SR skips aria-hidden). See 2bjdqm.
- Tour stage `aria-hidden` with `<img alt>` (`Tour.tsx:62-76`). Intentional.
- Dashboard alt text repeated for 2 themes (`Dashboard.tsx:17-18`). OK.
- Tests: `scripts/verify.mjs`: axe (wcag2a/aa/21a/21aa/22aa) at 390x844 and 1440x800, light/dark, motion/reduced (`verify.mjs:7`, `:171`). Colour pairs with WCAG formula (`:48-79`). Included in `pnpm check`. Not covered: keyboard order, forced-colors, reduced-motion CSS.
- Contrast (computed by script, `/tmp/landing-review/contrast.mjs`):
  | pair | ratio | need |
  |---|---|---|
  | light ink `#16150f` / paper | 15.94 | 4.5 |
  | light muted `#575346` / paper | 6.70 (elevated 6.00) | 4.5 |
  | light numeral `#85806f` / paper | 3.44 | 3 (large only) |
  | light teal `#00758c` / paper | 4.66 (raised 5.09) | 3 |
  | light status income/expense/pending | 5.76 / 6.07 / 5.67 | 4.5 |
  | light border-subtle `#d8d2c2` | 1.31 | decorative |
  | dark muted `#a39e90` / page | 6.95 (elevated 5.58) | 4.5 |
  | dark numeral `#6e6c67` / page | 3.55; night band 3.71 | 3 (large) |
  | dark teal `#3cc4de` / page | 8.98 | 3 |
  | dark ink band muted `#a39e90`/`#2d2d2a` | 5.16 | 4.5 |
  All text pairs pass AA. Numerals only pass for large sizes (tour `step__number` 64-120 px, `tour.css:11`).
- Theme toggle ARIA: see §4.

## 10. Landing vs web app
- Palette: identical hexes (`web/src/styles/finance-tokens.css:131-153` dark, `:183-205` light; teal `:246`, dark brand `:83`). Strong continuity.
- Type: same Inter/JetBrains Mono (`web/src/styles/main.css:37,46`). App uses token roles `--text-2xs/caps/title/body`; landing 25 literal sizes.
- Radius: both square under sharp (`finance-tokens.css:96`).
- Uppercase: landing eyebrow everywhere (`chrome.css:45-48`), app one `text-transform: uppercase` (`main.css`).
- Breakpoints diverge (§8).
- Logo: identical vector wordmark.
- Landing claims the app matches: "Installable", "Passkeys", "44 tools", "Reminders off", "dominant currency first": all verified by gen-data (`site/scripts/gen-data.mjs:56-140`).
- Visual continuity: **4/5**. Same tokens and mark; different density and motion. App `/welcome` lower half empty (backlog 0xaatr). Mobile card headers collide with chips (backlog ag0jcp).
- Duplicate landing in app: `web/src/views/Landing.tsx` still exists (mockup NOTES flag 5).

## 11. Strengths / Weaknesses / Improvements
**Strengths (5)**
1. Claims derived from code, build fails on drift (`gen-data.mjs:37-140`).
2. Sample vs real labelled on-page (`Tag`, `Footer.tsx:83-93`); money held as integer cents (`format.ts:1-10`).
3. Final state in markup, JS-off and reduced-motion safe (`prerender.mjs`, `useFilm.ts:12-16` comment).
4. Shared tokens and drift-checked paper palette (`sync-shared.mjs:65-120`).
5. Axe + contrast gate in `pnpm check` (`verify.mjs`).

**Weaknesses (8)**
1. LCP desktop 2.28 s (brief); H1 typed, text duplicated (`Hero.tsx:110-122`).
2. Hero hide-on-boot: tape and figure become hidden when IO fires (`useFilm.ts:86-87`, `hero.css:64`) → first paint vs post-JS mismatch.
3. No mobile nav (`chrome.css:14-19`).
4. Reduced motion not in CSS; ungated transitions (§7).
5. Eyebrow all-caps everywhere (`chrome.css:45-48`), template tell.
6. Sample dates disagree: hero "Mar 01-11" (`data/facts.ts:28-36`), sheet "2026-10-xx" (`facts.ts:142-`), agent "2026-11-04" (`Agents.tsx:8`), capture "2026-11-06" (`generated/captures.json`).
7. Figures do not reconcile: capture leadFigure `$41.68K` (`captures.json`) vs Currencies/agent USD `24,318.40` (`facts.ts:52`, `Agents.tsx:59`); labelled sample but a visitor can compare.
8. Agent copy overreach: "the server tells the agent to ask you before it uses one" (`Agents.tsx:45-47`). Server instructions cover `diff_rows`/`apply_rows` only (`internal/mcpserver/instructions.go:16`, `tools/reconcile/apply.go:140`); gen-data checks hints, not this.

**Improvements (ranked)**
1. Honour reduced motion in CSS: `@media (prefers-reduced-motion: reduce)` in `motion.css`; S; `motion.css`, `tour.css:30`, `chrome.css:6`, `questions.css:14`.
2. Render final H1 once, no sr/aria duplicate (`Hero.tsx:110-122`); S (backlog 2bjdqm).
3. Stop boot-time hide of tape and figure (`useFilm.ts:86-87`, `hero.css:64`); M (backlog e94k88).
4. Mobile section nav (`chrome.css:14-19`, `App.tsx:18-23`); M (50xq7e).
5. One sample date anchor in `facts.ts`; S.
6. Reconcile `$41.68K` vs `$24,318.40`; S.
7. Agent copy: narrow to apply_rows, or add test on server instructions; S (`Agents.tsx:45-47`).
8. Theme toggle: one ARIA state pattern (`Header.tsx:50-60`); S.
9. Money formatter: locale/currency aware, shared (`lib/format.ts`); M.
10. Literal `$`/`&euro;`/`&pound;` in Agents and Hero instead of CURRENCIES symbol (`Agents.tsx:59-61`, `Hero.tsx:182`); S.
11. Type scale tokens (25 literal sizes → 6-8 roles); M (cs3w6f).
12. Sentence-case eyebrow variant or retire caps (`chrome.css:45-48`); S (qsp206).

## 12. Backlog
Already open (do not duplicate): landing `2bjdqm` (P1 final H1 in HTML), `e94k88` (P1 static frame; text says "hero chart", there is none, stale wording), `gzf01f` (P1 LCP 2.3 s), `50xq7e` (P2 mobile section nav), `f2smd7` (P2 global focus ring; global rule exists at `reset.css:19`, premise partly stale), `cs3w6f` (P3 type scale/footer), `cxv6aw` (P3 lazy-load tour/dashboard), `qsp206` (P3 wordmark/eyebrow align). Related app items: `ag0jcp`, `0xaatr`, `r4gsdj` (primary buttons miss AA dark), `5ez5de` (separate site / app wordmark). Estate review `claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md` already covers E1, E6, E8, E10.

New proposals:
- `ralvafi-01` P2 S: gate ungated CSS transitions behind reduced motion. Accept: reduced-motion emulation gives 0 ms transition on `tour.css:30`, `chrome.css:6`, `questions.css:14`.
- `ralvafi-02` P2 S: reconcile $41.68K vs $24,318.40. Accept: either same basis or labelled as different.
- `ralvafi-03` P2 S: narrow agent "ask first" copy. Accept: copy matches `instructions.go:16`.
- `ralvafi-04` P3 S: one sample date anchor. Accept: `facts.ts` and `Agents.tsx:8` use one date.
- `ralvafi-05` P3 S: theme toggle single ARIA state. Accept: axe + one state pattern.
- `ralvafi-06` P2 M: shared money formatter. Accept: `formatCents` replaced by lib, unit-tested with `Intl`.
- `ralvafi-07` P2 M: promote paper palette to `@ralvarez-ts/tokens`. Accept: `sync-shared.mjs:65-120` drift check no longer needed.
- `ralvafi-08` P3 S: fix stale "hero chart" wording in `e94k88`. Accept: text names the tape/figure.

## 13. Library / design-system gaps
- Film engine `lib/useFilm.ts` and `useMotion.ts` (IO once, count-ups, theme circle): generic, belongs in `@ralvarez-ts/*`.
- Money: `lib/format.ts` (`formatCents`) vs app's own money formatting: one shared formatter.
- Paper palette copied by hand; drift-checked by script (`sync-shared.mjs`): should be tokens.
- Components `Eyebrow`, `Tag`, `Panel`, `CodeRegion`, `FilmControl`, `ShotFrame` (brackets): kit candidates.
- Vector wordmark/mark regenerated by script: should be a `@ralvarez-ts/brand` export.
- `FamilyMark` hard-coded mask id `family-cut` (`FamilyMark.tsx:6`): collides if rendered twice.
- Global reset/focus/skip-link (`reset.css`): belongs in shared base.
- Shell (header, footer, theme toggle) re-implemented in site; only tokens and brand shared (ADR 0004).
- `claude-design`: a landing section template and the reduced-motion contract should live there.

## Not checked
- Browser metrics (LCP, first paint, mobile 40 ms) not re-run. Playwright in `ralvapass/site/node_modules/playwright-core` not used.
- Mockup `a-palettes.html` (1.3 MB) and `direction-b/c.html` not compared pixel-wise. `compare.mjs` (`site/scripts`) is not in `pnpm check`.
- Mockup NOTES round 4 recorded "ink blue" accent with mark following accent. Built uses ink accent + fixed teal mark (`tokens.css:41-43`). No supersession note found in NOTES; flag.
- `ralvafi/docs/designs/2026-11-04-ralvafi-landing-page.md` and ADR 0004 not read.
