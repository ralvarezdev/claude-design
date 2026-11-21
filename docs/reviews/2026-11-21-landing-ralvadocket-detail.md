---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
---

> **Review note.** Checked after the review: the 'no push command exists' wording is not verified. The portal reads repos on an interval and `cmd/portal/main.go` says nothing in it writes, and a 2026-11-07 prompt notes `rdk push` was once described as built when it was not; the item asks for each claim to be verified. `/app/` and `/docs/` placeholder hrefs and the missing hreflang and og tags were confirmed.

# ralvadocket landing review (2026-11-21)

Scope: `ralvadocket/site/` (landing), `ralvadocket/web/src` (app). Read-only. Runtime checks: Playwright chromium on prebuilt `site/dist` (built 2026-11-07; only `scripts/` and `src/generated` newer, no render impact), served on 127.0.0.1:4173. Scripts in `/tmp/landing-review/pw/`. No screenshots taken.

## 1. Stack & build

| Item | Value | Ref |
|---|---|---|
| Framework | Vite 8.3.5, React 19.3.1, hydrate over prerender | `site/package.json`, `site/src/main.tsx:9` |
| Prerender | SSR `entry-server.tsx` -> `dist-ssr`, string injected into `dist/index.html` | `site/scripts/prerender.mjs:14`, `site/src/entry-server.tsx:5-7` |
| Tokens | `@ralvarez-ts/tokens` range `^0.1.16`, lock resolves **0.1.18** | `site/package.json:18`, `site/pnpm-lock.yaml:11-13` |
| Tailwind | 4.3.3, `@theme` import only, no utilities/preflight | `site/src/styles/theme.css:6-7` |
| CSS | 1 bundle 27.6 KB, ~40 hand-written sheets | `site/src/styles/index.css:10-37` |
| JS | 1 bundle 259 KB (React + both catalogs) for a static page | `site/dist/assets/index-*.js` |
| Fonts | Inter + JetBrains Mono variable latin-sub woff2 (48 KB, 40 KB), self-hosted, `swap`, preloaded | `site/src/styles/fonts.css:4-17`, `site/index.html:13-14` |
| Theme | pre-paint `data-theme` script; toggle + View Transition wipe | `site/index.html:18-19`, `site/src/hooks/useTheme.ts:42-55` |
| i18n | ES default, EN, 140 keys each; see below | `site/src/i18n/index.tsx` |
| Deploy | wrangler static assets only, no `_headers`, no CSP/HSTS; host `docket.ralva.dev` | `site/wrangler.jsonc`, `site/wrangler.deploy.jsonc:64-68`, `site/public/` (favicon only) |

i18n mechanics:
- Keys typed: `en.ts:3` is `Messages`, `es.ts:155` defines it. Compile-time parity. Script: 140/140 keys, 0 missing, 0 placeholder mismatch. 5 identical values (`nav.backlog`, `nav.docs`, `how.b2`, `how.b3`, `how.r4`), all cognates. No runtime fallback.
- `{brand}` replaced in `translate()` (`i18n/index.tsx:25-27`).
- Default always `es`; no `navigator.language` detection (`i18n/index.tsx:43-44`). Saved `rd-lang` applied in an effect after hydrate, so EN users see an ES flash (comment at `:41-42`).
- `<html lang="es">` static in `index.html:2`; effect updates `lang`, `document.title`, meta description (`i18n/index.tsx:55-61`). Measured: EN switch sets lang=en, title, h1, nav.
- Prerender is ES only (`entry-server.tsx:4`). No `/en/` URL, no `hreflang` (0 found), no per-locale HTML.
- Hard-coded text outside catalogs: `PortalPreview.tsx:142-143` ("Repo", "acme/api-gateway"), `ModulesSection.tsx:143` and `HowSection.tsx:84` ("Backlog"), `sample.ts:16` ("Project Alpha/Beta"), `motion.ts:23` ("h", "min"). Measured: "Repo" shows in ES UI.

## 2. Tokens & palette

| Role | Light | Dark | Ref |
|---|---|---|---|
| bg | #f4f5f7 | #0c0e11 | `palette.css:17` |
| surface | #eceef1 | #12151a | `palette.css:18` |
| card | #ffffff | #171b21 | `palette.css:19` (module cards use `--surface-raised`, `module-card.css:15`) |
| text | #14171a | #eceef1 | `palette.css:24` |
| muted | #565d66 | #a0a7b1 | `palette.css:25` |
| faint | #5a616b | #929aa5 | `palette.css:26` (near-duplicate of muted in light) |
| accent (marks) | #007085 | #0090ab | `palette.css:28`, = package `tokens.css:37,168` |
| accent-text | #00677d | #2bbbd6 | `palette.css:29`, = package `sharp.css:63,83` |
| brand square | #0090ab fixed | same | `palette.css:39`, `Mark.tsx:16` |

- Palette is a local copy of `sharp.css` neutrals (identical hex, `sharp.css:53-81`) with `light-dark()`. The page never imports `sharp.css`. Package sharp `accent-solid` (#077a91 / #00758c, `sharp.css:65,85`) is unused.
- Hard-coded values: 0 hex in `base.css`, `components/`, `motion.css`; 17 hex lines in `palette.css`. 174 px literals in `base.css` + `components/` (incl. 1px borders). 7 `ms` literals.
- Radii: all 0 (`palette.css:42-44`), package 4/6px overridden.
- Spacing: `--space-1..9` 4px scale (`tokens.css:35-43`). Off-scale literals: `hero.css:28` (28px), `site-header.css:91` (6px gap).
- Shadows: none. Own tokens: `tokens.css`, semantic roles, no component hex.

Contrast (script, `cr.py`):
- Light: muted #565d66 on bg 6.10, on card 6.66. accent-text #00677d on bg 5.95, on card 6.49. faint on surface 5.38. accent #007085 on bg 5.26 (non-text). border-strong #7a7e83 on bg 3.75 (UI ok).
- Dark: muted #a0a7b1 on bg 7.97, on card 7.12. accent-text #2bbbd6 on bg 8.45. faint on surface 6.44. accent #0090ab on card 4.59 (non-text). border-strong #5c6065 on bg 3.05 (UI ok, barely).
- Browser: 59 distinct (colour, composited bg, size) text pairs per theme, 0 below AA (`contrast.mjs`).

Teal vs ralvafi: the landing teal is the package default accent, so it matches any consumer using `tokens.css` (`tokens.css:37`). Ralvafi's own teal was not isolated; not compared numerically.

## 3. Page anatomy

Order (`App.tsx:24-32`): skip link, header, hero, modules, tradeoff, how, principles, agents, status, footer.

| Section | Job | Ref |
|---|---|---|
| Hero | H1 + 2 CTAs + animated portal film (right col) | `Hero.tsx:6-27`, `PortalPreview.tsx:48` |
| Modules | 2 cards: Backlog (Disponible) and Reports (En desarrollo) with static previews | `ModulesSection.tsx:135-167` |
| Tradeoff | "Lo que aceptas a cambio", 4 items | `TradeoffSection.tsx:13-27` |
| How | 2 flows: backlog 3 steps, reports 4 steps | `HowSection.tsx:79-89` |
| Principles | 4 cards, numbered 1-4 | `PrinciplesSection.tsx:101-116` |
| Agents | MCP tool list and REST route, 1 CopyBlock | `AgentsSection.tsx:7-29` |
| Status | table: portal / reports / edit-from-portal | `StatusSection.tsx:45-75` |
| Footer | Docs, Sign in, name+version, "Autoalojado" | `Footer.tsx:4-25` |

CTAs: 4 sign-in/docs instances. Sign-in appears as "Entrar" (header, `es.ts:16`, `Header.tsx:99-101`) and "Iniciar sesión" (hero `Hero.tsx:17-19`, footer `Footer.tsx:14`). Two labels for one action. Docs link appears 3 times. Copy buttons: 1.

Hero concept: the first thing shown is copy; the film is right column and autoplays once on scroll (see section 7). Static without motion.

Copy, section by section:
- Hero H1 "Tu backlog sigue en git. Tus horas las escribes tú." (`es.ts:18`): specific, good. Lead (`es.ts:20`) says "Es una sola app con un solo inicio de sesión": present-tense claim, unverified (no sign-in code; mockups review says so).
- Modules: Reports "Se genera en Markdown" / "Cada día se cierra y se verifica" (`es.ts:67-68`) are present tense for an unbuilt module, contradicting `es.ts:94-95` "Reportes aún no está".
- Mod lead (`es.ts:55`): "pasa por tu propio servicio de identidad": unverified present tense.
- How backlog step 2 "Push / Envías una instantánea al portal" (`es.ts:100-101`) sits under "Disponible". No push command exists; the portal reads repo files at startup and every 5 min (`ac.3d`). Most serious copy problem.
- Tradeoff (`es.ts:84-95`): honest, specific. Best copy on page. Editing "planificado" is clear.
- Principles (`es.ts:112-122`): fine. "tipadas" claim is weakly supported.
- Honesty markers: "Disponible", "En desarrollo" (`es.ts:50-51`), "Planificado" (`es.ts:52`, used once, `StatusSection.tsx:42`), "Boceto" (`es.ts:70,71,95`), "Datos de ejemplo" caption (`es.ts:23`). Good density, but "Planificado" is absent from the How section and the mockup's `rdk push` dashed step.
- Anglicisms: "items" throughout (ES), "loopback" jargon for a general reader.
- Honest mechanism: `scripts/gen-data.mjs:55-97` fails the build when `claims.json` disagrees with the Go tree. Covers 8 claims only; push, sign-in, reports and roles are not covered.

## 4. Header

- `Header.tsx:87-107`: brand (Mark + name, `aria-label`), LangToggle (cycles ES/EN, `:11-28`), ThemeToggle (half-square icon, `:30-55`), primary sign-in (`:99-101`), nav in a second row (`:57-85`): Backlog, Reports, For agents, Docs.
- Not sticky: `position: static` measured at both widths. No backdrop blur.
- 1440: one row, 61px. 390: two rows, 113px (tops 8 and 60), 8 focusable controls (`site-header.css:88-93`, `111-114`). Nav below 860px, joins row at 860 (`site-header.css:154-168`).
- Logo: `<use href="#rd-mark">` sprite, aria-hidden, labelled by the link (`Mark.tsx:2-28`).
- Nav uses `aria-current` and `useActiveSection` over 3 ids (`Header.tsx:9`), not the 6 sections.

## 5. Footer

- `Footer.tsx:9-22`: 2 links (Docs, Sign in); name + `v0.0.0-placeholder` (`site.config.ts:91`); "Autoalojado".
- No logo, no family credit, no legal, no status, no "Top" link. Family credit gap per `docs/reviews/2026-11-05-family-chrome-gap.md` is still open (`grep FamilyMark|family`: 0 hits in `site/src/components`).
- Breakpoint 600 (`site-footer.css:32`).

## 6. Logo & brand

- `Mark.tsx` is the same drawing in landing and web (`web/src/components/ui/Mark.tsx`); only comments differ. Third square is brand #0090ab (`palette.css:39`), so it does not follow theme.
- `public/favicon.svg` (557B): same geometry, own `<style>` with light/dark fill swap.
- og.png: 404 (measured). robots.txt: 404. No sitemap, no manifest.
- Brand kit (`ralvarezdev/ralvarez-brand-kit`): no `ralvadocket` entry (grep). Consistency not verified beyond this.
- Name `ralvadocket` lowercase; `site.config.ts:85-88` calls it a working name.

## 7. Motion & animation

| Thing | Trigger | Tech, timing | Reduced motion | Ref |
|---|---|---|---|---|
| Reveal on scroll (25 `[data-reveal]`) | IntersectionObserver 15%, once | CSS opacity+translate 16px, 450ms, ease-out-expo | Gated by `anim` class, not armed | `useReveal.ts:69-86`, `motion.css:8-18`, `tokens.css:59` |
| Hero film | IO 30%, autoplay once | rAF writes `--phase`; CSS per piece, 250ms | Static final HTML; button hidden | `PortalPreview.tsx:18-45`, `FilmController.ts:54-70`, `useFilm.ts:24-33`, `motion.css:20-63` |
| CountUp week table | IO 60%, once | rAF 900ms cubic | Final text | `CountUp.tsx:10-36` |
| Scroll progress | scroll-timeline | CSS linear, transform | Hidden without `anim` | `motion.css:65-90`, `ScrollProgress.tsx` |
| Theme switch | click | View Transition + clipPath 450ms | Instant | `useTheme.ts:42-55`, `motion.css:92-103` |
| Smooth scroll | none | `scroll-behavior` | only `no-preference` | `base.css:12-16` |
| Hover transitions | hover | 100-150ms colour, underline | `--duration-*` 0ms under reduce | `base.css:47-52`, `button.css:16-18`, `site-header.css:80`, `tokens.css:64-71` |
| Film selected-row bg | film phase | 250ms | Off | `motion.css:52-63` |

- Film controls: Pause/Resume/Replay (`FilmControl.tsx:5-27`), in figcaption. Pauses on tab hidden (`useFilm.ts:36-44`). Measured: play, pause (holds 3.5s), resume, done at 4.5s.
- Reduced motion measured: `anim` absent, film state `none`, button hidden, 25 reveals at opacity 1.
- `anim` read once at load (`index.html:24`); changing OS setting mid-session does not disarm the film.
- Perf: 259KB JS; film writes one style property per frame (`FilmController.ts:70`), cheap.

## 8. Layout & responsive

- Container 1200px (`tokens.css:52`, `base.css:67-71`), 24px pad, 16px under 480 (`base.css:72-76`).
- Section rhythm: every section 64px vertical + top border, no alternating surface (`section.css:2-6`). Mockup had `sec--sunken`; built has none.
- Hero: 1 col, 2-col `5fr 7fr` from 1100 (`hero.css:41-49`). Title 30px, 38px from 768 (`hero.css:13,36-39`).
- Breakpoints (site, 8 distinct): 480, 600, 700, 768, 860, 900, 1000, 1100. Plus `pointer:coarse` (`tokens.css:74`, `button.css:66`, `site-header.css:120`, `film-control.css:11`), `forced-colors` (`chip.css:79`, `button.css:71`, `glyph.css:53`).
- Measured 1440x900: page 4225px; hero left column bottom 459, film bottom 858, void 399px (`hero.css:5-10`).
- Measured 390: no horizontal overflow, page 7244px, 15 controls at 44px.
- Fonts: 12, 13, 14, 15, 16, 20, 38px computed (7). Declared: 4 tokens (`tokens.css:46-49`) plus literal 13 (`base.css:57`, `app-preview.css:8,35`, `film-source.css:7,38`), 14 (`status-table.css:36`, `accept.css:28`), 16 (`site-header.css:25`, `accept.css:22`), 30 (`hero.css:13`). 5 weights: 400, 500, 600, 650, 700.
- Line length: lead 52ch (`hero.css:19`), section head 68ch (`section.css:8`).

## 9. Accessibility

- Skip link `SkipLink.tsx:3-10`, `skip-link.css:15`. Landmarks: header, nav, main (`App.tsx:24`), footer; sections labelled by h2 (`Section.tsx:16`).
- Heading order: h1, h2, h3. Correct.
- Focus: one global `:focus-visible` (`base.css:62-65`), 2px ink outline. Contrast fine.
- Contrast: all text pairs pass (section 2).
- Semantics issues:
  - `role="img"` on 3 previews with real text inside (`PortalPreview.tsx:91`, `ModulesSection.tsx:81,95`): children hidden from AT.
  - Week "table" is div grid, not `<table>` (`ModulesSection.tsx:92-133`).
- Good: `CodeRegion` focusable, named (`CodeRegion.tsx:52`), copy status live region (`CopyBlock.tsx:93-95`), sr-only label on LangToggle with aria-hidden letters (`Header.tsx:15-25`), StatusChip has text + glyph (`ModulesSection.tsx:23-42`).
- axe: `scripts/verify.mjs:90-101`, 8 combinations, plus EN end state. No `*.test.*` in site.
- Touch 44px only under coarse pointer (desktop 38px, `tokens.css:50`).

## 10. Landing vs web app

Web (`web/src`): English copy, `lang="en"` (`web/index.html:2`). Stack: tokens 0.1.18, sharp layer imported (`web/src/styles/main.css:15-16`), ui-core 0.7.24 but only 3 names imported (ChevronLeftIcon, NativeSelect, SearchIcon). Hand-rolled: `components/ui/Button.tsx` (47), `Chip.tsx` (40), `shell/Rail.tsx` (52), `shell/ThemeToggle.tsx` (33).

- Palette: same neutrals and accent vocabulary; focus ring ink (`main.css:50-53`) on both. Continuity good.
- Type: body 14px (`web/roles.css:36`) vs landing 15px (`tokens.css:46`). Web has 11 size tokens (`roles.css:36-46`). Landing has 4.
- Radius: 0 on landing; web `--radius-control: var(--radius-sm)` (`roles.css:35`) relies on sharp.
- Components: same Mark, Glyph shapes; Chip/Button/Rail/Theme all rewritten.
- Error state: `components/ui/StateBlock.tsx:8-37`. role=alert, left danger rule (`state.css:17-19`), glyph (`glyph.css:44-56`). Not a bordered box. Retry only in `BacklogScreen.tsx:156,163`; `ProjectsScreen.tsx:69-70` error blocks have no retry. Messages English, hard-coded.
- First app screen (not screenshot): projects table/three-pane, English. Visitor sees ES landing with EN app.
- Visual continuity: **3/5**. Same palette, mark and glyph code; body size, language, and 4 duplicated components break it.

Claims the app does not match: landing shows the same backlog vocabulary (ids, p0-p3, blocked chip, `pending/` path), which the app covers. Mismatch is language: app copy English, landing prerender Spanish only. Landing sign-in and reports claims have no app counterpart to check.

## 11. Strengths / Weaknesses / Improvements

Strengths (5):
1. Build-enforced claims: `gen-data.mjs:55-97` + `claims.json` (8 claims) fail the build on drift.
2. Plain-HTML fallback: no-JS and reduced motion both produce full content (`index.html:24-30`, measured).
3. Text contrast passes AA in both themes (59 pairs each).
4. Status honesty markers in UI (Disponible/En desarrollo/Planificado, Boceto, sample captions) and Tradeoff section.
5. Typed i18n with 140/140 key parity and placeholder parity.

Weaknesses (8):
1. Present-tense unverified claims: How "Push" under "Disponible" (`es.ts:100-101`), hero lead (`es.ts:20`), mod lead (`es.ts:55`), reports (`es.ts:67-68`).
2. No og:title, og:image, twitter:card, hreflang, JSON-LD, robots, sitemap; og.png 404 (`index.html:6-12` only).
3. `/app/` and `/docs/` hrefs are placeholders with no routes in dist (`site.config.ts:92-93`, `curl` 404).
4. Footer has no family credit or logo (`Footer.tsx:4-25`).
5. Hero void 399px at 1440 (`hero.css:41-49`); film dominates right column.
6. Type scale: 7 computed, 8 declared, 4 literal sizes off-token; 5 weights.
7. Accessibility: `role=img` hides preview content; week grid not a table.
8. Monotone rhythm: 7 identical bordered sections, no surface alternation; page only 4225px, short.

Improvements (ranked):
1. Remove or label unverified present-tense claims (How push, reports, sign-in). S. `es.ts`, `en.ts`, `HowSection.tsx:84`.
2. Add og/twitter/hreflang/JSON-LD/theme-color and og.png; prerender per locale or hreflang. M. `index.html`, `vite.config.ts:24-36`, `scripts/prerender.mjs`.
3. Fix or hide `/app/` and `/docs/` links until routed. S. `site.config.ts:92-93`.
4. Add family credit footer (FamilyMark) per 2026-11-05 review. S. `Footer.tsx`, `i18n/*.ts`.
5. Balance hero at 1440: align film top with text column or add a proof row to fill ~400px. S. `hero.css:41-49`, `Hero.tsx`.
6. Map 13/14/16/30px literals to 4 tokens; 5 weights to 3. S. `base.css:57`, `hero.css:13,22`, `status-table.css:36`, `accept.css:22,28`.
7. Replace week div grid with `<table>` and drop `role=img` on previews (use `aria-label` on a wrapper with real children). M. `ModulesSection.tsx:81,92-133`, `PortalPreview.tsx:91`.
8. Single sign-in label ("Iniciar sesión" everywhere). S. `es.ts:16-17`.
9. Translate hard-coded strings ("Repo", "Backlog", sample project names). S. `PortalPreview.tsx:142`, `ModulesSection.tsx:143`, `HowSection.tsx:84`, `sample.ts:16`.
10. Import `sharp.css`, delete the palette duplicate, raise dep floor to `^0.1.18`. M. `palette.css:17-39`, `site/package.json:18`.
11. Header at 390: 113px and 8 controls. Collapse nav to a menu or 1 row. M. `site-header.css:111-168`.
12. Principles 01-04 numbering on a non-sequence. S. `PrinciplesSection.tsx:108`.

## 12. Backlog items

| id | title | acceptance | effort | pri |
|---|---|---|---|---|
| ralvadocket-01 | Remove unverified present-tense claims | No "Disponible" or present tense for push, sign-in or reports unless claims.json covers it | S | P1 |
| ralvadocket-02 | Social and SEO head | og:title, og:description, og:image 1200x630, twitter:card, theme-color validate; hreflang es/en | M | P1 |
| ralvadocket-03 | Dead links and robots | /app/ and /docs/ return non-404 or are removed; robots.txt served | S | P1 |
| ralvadocket-04 | Family credit footer | Footer shows ralvarez-apps credit and FamilyMark in both languages | S | P2 |
| ralvadocket-05 | Hero balance at 1440 | Left column bottom within 120px of film bottom at 1440x900 | S | P2 |
| ralvadocket-06 | Tokenise type scale | Computed font sizes at most 6 distinct; 0 literal px in font-size | S | P2 |
| ralvadocket-07 | Week table semantics | Week is a `<table>` with headers; previews not role=img over text; axe clean | M | P2 |
| ralvadocket-08 | Locale strings complete | No Spanish-page English string outside sample data; catalog lint in verify.mjs | S | P3 |
| ralvadocket-09 | Adopt package sharp layer | palette.css lacks neutrals; page imports sharp.css; contrast script passes | M | P3 |

## 13. Library / design-system gaps

Hand-rolled here and in web, should live in `@ralvarez-ts/ui-core` or `claude-design`:
- `Button`, `IconButton`, `ButtonLink` (`site/src/components/ui/Button.tsx`; `web/src/components/ui/Button.tsx`).
- `Chip` + `Glyph` five shapes (`site/.../Chip.tsx`, `Glyph.tsx`; `web/.../Chip.tsx`).
- `ThemeToggle` (`site/src/components/Header.tsx:30-55`; `web/src/shell/ThemeToggle.tsx`), with View Transition wipe.
- `Rail` / `SiteNav` with `useActiveSection` (`site/src/hooks/useActiveSection.ts`; `web/src/shell/Rail.tsx`).
- `StateBlock` four states (`web/src/components/ui/StateBlock.tsx`) and the landing equivalent (none).
- `CodeRegion` focusable region and `CopyBlock` (`site/src/components/ui/CodeRegion.tsx`, `CopyBlock.tsx`).
- `FilmController` + `film()` motion props (`site/src/lib/FilmController.ts`, `motion.ts`).
- `reveal()` + `useReveal` (`site/src/hooks/useReveal.ts`).
- `SkipLink`, `ScrollProgress`, `CountUp` (`site/src/components/`).
- i18n provider with `{brand}` and `localStorage` pattern (`site/src/i18n/index.tsx`).
- Mark sprite (`site/src/components/ui/Mark.tsx`, identical copy in web).
- Family footer and `FamilyMark` (per 2026-11-05 review), not present.
