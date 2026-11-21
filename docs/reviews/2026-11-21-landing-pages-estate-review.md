---
status: done
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-07-theme-audit.md
  - backlog/claude-design.md
---

# Landing pages and web apps: estate review

Scope: the five product landings (`ralvapass`, `ralvasend`, `ralvagym`, `ralvadocket`, `ralvafi`), `ralvarez.dev`,
and the web apps behind them. `ralvaledger` has no UI yet and `repuestos-edge-insiders` has no landing, so both
get a proposal instead of a comparison.

## Method and limits

- Landings were built from `site/dist`, served locally and measured with Playwright (Chromium, 1440x900 and
  390x844): heading order, landmarks, tap targets, running animations, meta tags, first paint, screenshots.
- Source was grepped for tokens, keyframes, reduced-motion rules and duplicated files. One Haiku reviewer covered
  `ralvapass` in depth (`file:line` evidence); its findings are folded in below.
- The other Haiku reviewers could not be launched (the harness blocked the calls), so those landings were
  measured by script, not read line by line. Treat their items as *verify first*.
- Web apps were compared from code and tokens only. They need a backend and auth, so none were rendered.
- `ralvagym/site/dist` is broken as committed (see G1); it was rebuilt to a temp dir with a dummy origin to
  measure it. Its meta tags were not assessed because the temp build skips prerender.

## 1. Side by side

| | ralvapass | ralvasend | ralvagym | ralvadocket | ralvafi | ralvarez.dev |
|---|---|---|---|---|---|---|
| Palette | mono ink, no accent (`#707070`) | zinc + amber status | lime `#c5f03a` / `#507200` + pink on off-white | teal `#0090ab` on cool grey | cream `#f3efe6` + teal `#00758c` | Tokyo Night |
| H1 (desktop) | 64 px | 56 px | 168 px, light weight | 38 px | 62 px, types itself out | 26 px, boot screen first |
| Hero artefact | WebCrypto token forge | live send timeline + phone | chat to estimate | repo file to UI | running balance | IDE shell, ASCII hexagon |
| Page height (d / m) | 9134 / 12413 | 13844 / 15655 | 8732 / 10194 | 4225 / 7244 | 11438 / 10620 | one screen |
| Distinct computed font sizes (runtime) | 20 | 34 | n/m | 7 | 28 | 9 |
| Hex literals in source (incl. token files) | 30 | 63 | 48 | 33 | n/m | n/m |
| Controls under 24 px | 5 | 11 | 1 | 0 | 1 | 15 |
| Footer links | 0 | 5 | 4 | 2 | 4 | n/a |
| Mobile section nav | none | none | none | all 8 controls wrap | none | n/a |
| i18n | no | no | no | es / en | no | no |
| Skip link | yes | yes | yes | yes | yes | no |
| Pause control | n/a | yes | n/a | yes | yes | any key skips boot |
| `@ralvarez-ts/tokens` (site) | 0.1.18 | 0.1.18 | 0.1.18 | 0.1.16 | 0.1.18 | not used |
| CSS bytes | 32.7k | 45.1k | 42.1k | 36.2k | 39.7k | fontsource, 9 families |

n/m = not measured. Reduced motion is respected everywhere measured: with `prefers-reduced-motion: reduce`,
`ralvagym` runs zero infinite animations.

## 2. Findings that cut across the estate

**E1. Six accents, no rule.** Grey, amber, lime, teal, teal, violet. `ralvadocket` (`#0090ab`) and `ralvafi`
(`#00758c`) are one hue apart. `ralvapass` has no accent, so it reads as unbranded next to its siblings.
`ralvafi` (cream, tracked caps) and `ralvagym` (acid lime) land on the two look-alike defaults the frontend
skill warns about. Both are defensible, but neither is documented as a decision.

**E2. The chrome is forked five ways.** Header, Footer, Rail, reset, motion, layout and `prerender.mjs` exist in
4-5 sites under the same names, and *no two copies are byte-identical*. Header is 59 to 107 lines, Footer 14 to
55, `motion.css` 7 to 103. Each site also carries its own motion hook (115 / 149 / 165 lines). This is the largest
saving available: one package replaces ~10 files per site.

**E3. No landing has a mobile section nav.** `ralvapass` shows logo, theme and CTA only (`chrome.css:28`);
`ralvadocket` wraps eight controls. Under 900 px the section links are unreachable.

**E4. Footers carry almost nothing.** `ralvapass` has zero links. None has version or status, licence, changelog,
or links to the sibling products, and every one says "A ralvarez-apps product".

**E5. The hero pattern is the estate's best idea and its main inconsistency.** Every landing opens with a live or
simulated artefact of the real product, not a stat-and-gradient hero. But at first paint `ralvafi`'s right half is
empty until the chart starts, `ralvasend`'s phone is black, and `ralvadocket`'s left column leaves ~450 px void under
the CTAs. `ralvafi` also types its H1 character by character. Its `textContent` is duplicated by a hidden copy, but the
accessible name reads once (checked in Chromium), so the cost is motion on the LCP element, not a double read.
Render the final state in the HTML and let motion enhance it.

**E6. Type scale is not shared.** Declared `font-size` values per landing: 4 (`ralvadocket`), 12 (`ralvapass`), 16 (`ralvagym`), 17 (`ralvasend`), 25 (`ralvafi`). H1 ranges from 38 to
168 px. `ralvagym`'s 168 px light-weight H1 is the memorable moment of the estate; `ralvadocket`'s 38 px has the
least presence. Define 6 display/body steps in tokens and let each site pick one hero step.

**E7. Motion durations differ per site.** `ralvapass` 100/150/250/600 ms; `ralvasend` and `ralvagym`
160/320/640/1100 ms; `ralvadocket` fast/base/slow/450. One token set, one easing set.

**E8. Wordmarks disagree.** `ralvapass` and `ralvadocket` are lowercase, `ralvasend` is capitalised, `ralvafi` is
uppercase and letter-spaced, `ralvagym` is lowercase with a `++` mark. The per-app marks live in the app repos;
`ralvarez-brand-kit` only has org-level marks.

**E9. Share metadata is uneven.** `ralvadocket` has no `og:image`, `og:title` or `twitter:card`; `ralvasend` has no
`twitter:card`; `ralvapass` needs `SITE_URL` set at deploy for its OG tags.

**E10. Eyebrows.** `ralvapass` puts one on 9 of 10 sections; `ralvafi` and `ralvagym` use tracked all-caps mono in
the hero. This is the templated tell the frontend skill names. Keep them where they carry information (a section
that is a real sequence, a status) and fold the rest into the heading.

## 3. Per-landing notes

- **ralvapass.** Honest and technically strong: real WebCrypto Ed25519, figures counted from source, labelled
  samples, reduced motion in two layers. Gaps: no mobile nav, theme-toggle name does not track state
  (`Header.tsx:41`), 378 px literals and 16 inline styles bypass tokens, breakpoints drift 899/900 and 999/1000,
  `sm` buttons are 40 px (`button.css:14`), reveal bug when `IntersectionObserver` is missing (`useMotion.ts:69`).
  Continuity with its web app is 4/5 (same palette, type, sharp radius); the web app holds a second copy of the
  palette (`site.css`) and a second logo (`KeyholeMark.tsx`).
- **ralvasend.** The most polished storytelling (the `QUEUED` timeline plays at real speed, with a pause control).
  The deep review (section 11) puts its drift at 17 declared font sizes and 18 hex literals outside tokens, not the larger counts in the table, which measure computed sizes and all hex including token files. It is still the longest page.
- **ralvagym.** Biggest personality. **The committed `dist` renders a blank page**: the bundle throws
  `VITE_APP_ORIGIN must be the app origin` at runtime and there is no `<noscript>` fallback. The check belongs
  at build time. The H1's `textContent` lacks a space between its two lines, but the accessible name reads "Say what you lifted." (checked), so that is not a defect. The deep review found the landing build is red: `pnpm data` exits 1 because 7 of 46 capture digests drifted. The web app is
  Preact with only `charts` and `tokens`, so it shares no component code with the other apps.
- **ralvadocket.** Best discipline (7 font sizes, i18n, skip link component, scroll progress, shortest page).
  Weakest on share metadata, the hero's empty left column and a stale tokens pin.
- **ralvafi.** Strongest continuity with its app (cream and teal in both). Risks: the typed H1, the empty hero half at
  first paint, 15 running animations, 28 font sizes.
- **ralvarez.dev.** A different genre on purpose: an IDE shell with a boot screen ("any key to skip") that
  blocks the first screen, nine font families, no skip link, 15 small tap targets. Do not copy its boot gate or ASCII
  hero. Do borrow the keyboard-first idea: a command palette and key-hint row for the web apps.

## 4. Landing versus web app

| Product | Landing | App | Continuity | Note |
|---|---|---|---|---|
| ralvapass | mono ink | same hex, sharp | 4/5 | duplicated palette and logo |
| ralvafi | cream + teal | same tokens | 4/5 | best handoff; add a demo-to-app bridge |
| ralvadocket | teal, cool grey | `--color-brand: #0090ab` | 4/5 | app is mono-heavy (15 uses of `--font-mono`) |
| ralvasend | zinc + amber | `--nt-palette-ink/tint` | unverified | palette is injected, check parity |
| ralvagym | lime, off-white | Preact + tokens | unverified | different framework, no shared components |
| repuestos-edge | no landing | green `#4db98a`, Radix + cva | n/a | 130 TSX files, 36 hand-rolled UI components |

Version drift across consumers: `ui-core` 0.7.24 (`ralvadocket`) to 0.7.33 (`ralvafi`, edge); `ui-charts` 0.7.5 to
0.7.6; `charts` 0.1.14 to 0.1.15; `tokens` 0.1.16 (`ralvadocket` site) to 0.1.18.

## 5. Web app UI and UX

Evidence is partial (code only). Concrete observations:

- **Four states.** `repuestos-edge-insiders` has the best discipline: `Skeleton` in 15 files, error handling in 35,
  empty handling in 49 across 86 route/feature files. Its `LoadingState`, `ErrorState`, `EmptyState`, `Notice`,
  `Modal`, `Card` and `ThemeToggle` are mostly thin adapters over `ui-core` (see section 9), not forks.
- **Reduced motion.** Zero `motion-reduce` / `prefers-reduced-motion` references in edge's `web/src`. Add a global
  kill rule from tokens, as the landings do.
- **Money.** `MoneyCell`, `FxBreakdown` (edge) and the finance views in `ralvafi` solve one problem twice. A shared
  `ui-finance` package would serve both and `ralvaledger`.
- **Keyboard.** `CommandPalette` already exists in `ui-admin` (group-based, 164 lines). ralvafi (356 lines) and edge (198) each wrote their own. Add a key-hint row (see `ralvarez.dev`).
- **Density.** The `data-density` axis exists in `ralvafi`, `ralvapass`, `ralvasend` only; wire it into
  `claude-design` (already in its backlog) and the edge app.
- **Accent contrast.** Edge accent-text `#6ccfa2` and accent `#4db98a` need measured contrast on each surface.

## 6. Where to extend the libraries

1. **`@ralvarez-ts/ui-landing` (new, in `ralvarez-ts/ui/packages`; several app items already ask for parts of it, see section 9).** `SiteHeader` (with mobile disclosure and
   state-aware theme toggle), `SiteFooter` (links, version/status, sibling products), `SectionRail`, `Section`,
   `Eyebrow`, `ButtonLink`, `Reveal` + `useMotion` (View Transition theme switch, reveals), `MarkLockup`,
   `meta()` for OG/Twitter from one config, `prerender.mjs` and `verify.mjs` (axe, overflow, meta). Start by
   extracting from `ralvasend` and `ralvafi`, the most complete, then migrate `ralvapass`, `ralvagym`, `ralvadocket`.
2. **`@ralvarez-ts/tokens`.** Add a landing type scale (6 steps), motion durations and easings as one set, a
   per-product accent role, and a documented hue assignment so no two products collide.
3. **`ui-admin-runtime` / `ui-admin`.** `QueryBoundary` gains the stale (fifth) state that ralvapass and ralvasend each copy; ralvafi and edge rebuild their palettes on `CommandPalette`.
4. **`ui-finance` (new).** `MoneyCell`, `FxBreakdown`, running-balance figure, ledger table.
5. **`claude-design`.** Add module cards for header, footer, hero, section, eyebrow policy, lockups, motion tokens,
   plus an estate palette card showing every accent and the collision. Fix the backlog item "kits per app" to include
   `ralvagym`, `ralvaledger` and `repuestos-edge`. Fill the empty `AGENTS.md`.

## 7. ralvaledger (proposal)

It is a Go library, service (E10) and client: the *money truth* that `ralvafi` and `repuestos-edge-insiders` consume
(`ralvaledger/README.md`). It has no UI and no design.

- **Audience and register.** Developers wiring another app to a ledger. That makes it a sibling of `ralvasend` and
  `ralvapass` (contract, snippets, trade-off), not of `ralvafi`.
- **Hero artefact.** A journal entry posted on the left (idempotency key, two legs) and the balances moving on the
  right until the entry nets to zero. It shows the product's one guarantee; no stat row.
- **Outline.** What it holds versus what the consumer keeps (the ownership table from the finance design) → the
  client port in Go → idempotent ingest and retries → reads and reports (`NetWorth`, `IncomeExpense`, `OHLC`) →
  integrity: per-currency, balances to zero, audit trail → trade-off → run it.
- **Palette.** Avoid grey, amber, lime, teal, green and violet, which the estate already uses. Two options: ultramarine
  ink (`#3d4fd1` range) or oxblood. Needs an owner decision; red also collides with danger status.
- **UI.** Use `ui-admin` (as `ralvapass` and `ralvasend` do): ledger explorer, journal inspector, reconciliation,
  audit trail. No product UI is needed because `ralvafi` is the product.
- **Open questions.** Does a service that is internal until E10 deserve a public landing now, or only docs? Final
  name capitalisation and mark.

## 8. Ranked actions

| # | Action | Effort | Repos |
|---|---|---|---|
| 1 | Fix `ralvagym` build so a missing origin fails at build, not at runtime | S | ralvagym |
| 2 | Mobile section nav + state-aware theme toggle in every landing | M | all five |
| 3 | Static final hero state in HTML; no typed H1; pause control standard | M | ralvafi, ralvasend, ralvadocket |
| 4 | Build `@ralvarez-ts/ui-landing`, migrate `ralvasend` first | L | ralvarez-ts, all sites |
| 5 | Estate palette rule and tokens: one hue per product, resolve teal | M | tokens, docket, fi, pass |
| 6 | Share metadata from one config; add `og:image` to `ralvadocket` | S | docket, send |
| 7 | Reduced-motion kill rule and four-state tests in edge | S | edge |
| 7b | `QueryBoundary` stale state; delete two `DataBoundary` copies | S | ui-admin-runtime, pass, send |
| 8 | Align versions (`ui-core`, `tokens`, `ui-charts`) via Renovate group | S | all |
| 9 | Footer standard with version, licence, sibling products | S | all |
| 10 | Decide `ralvaledger` landing scope, palette and mark | S | ralvaledger |

Per-repo items are in each repo's `docs/backlog/pending/` with the prefix shown in its title; library items are in
`ralvarez-ts/ui` and `claude-design`. The agent prompts, one per workstream, are in
[estate workstreams](../plans/2026-11-21-estate-workstreams.md).

## 9. Web app adoption of the ui packages

Counted from source (`web/src/**/*.tsx`, tests excluded) against the exports in `ralvarez-ts/ui/packages`.
Correction to section 5 of the first version of this review: `EmptyState`, `ErrorState`, `LoadingState`, `Skeleton`,
`Modal`, `Notice`, `ThemeToggle` and `CommandPalette` already exist in the packages; the gap is adoption, not supply.

| App | Framework | TSX / LOC | Package names imported | Adoption |
|---|---|---|---|---|
| ralvapass | React | 47 / 5.0k | core 55, admin 11, admin-runtime 13, data 5, auth 2, charts 3 | high |
| ralvasend | React | 35 / 3.3k | core 47, admin 8, admin-runtime 11, data 3, charts 4 | high |
| ralvafi | React | 213 / 24.7k | core 90, charts 18+6, data 7 | high, no admin |
| repuestos-edge | React | 102 / 8.8k | core 25, data 3, charts 2 | medium, no admin |
| ralvadocket | React | 29 / 1.3k | core 3 | low; `ui-data` declared, unused |
| ralvagym | **Preact** | 35 / 2.5k | charts 2 | lowest; `tokens` declared, not imported |

What is genuinely local and could move or converge:

- **Same logic in two apps.** `DataBoundary` in ralvapass and ralvasend (35 and 34 lines) is `QueryBoundary` plus a stale
  banner. Upstream into `ui-admin-runtime`.
- **Own forks of package components.** ralvafi `CommandPalette` (356) and `UserMenu` (151), edge `CommandPalette` (198)
  against `ui-admin` (164 and 109). edge `PageShell` (105), `ProgressBar` (58), `SectionLabel`, `StatusPill`.
  ralvadocket `Button`, `Chip`, `Rail`, `ThemeToggle`. ralvagym `ChartCard` (153), `LineChart` (169), `Tooltip` (83),
  `Popover`, `ThemeToggle`, despite `charts` and `core` existing.
- **Thin adapters (fine).** ralvafi's `EmptyState`, `ErrorState`, `PageShell`, `Stat`, `DataTablePanel`, `DateField`,
  `AmountField` and edge's `Button`, `Card`, `Modal`, `Notice`, `Skeleton` are 8 to 50 lines: i18n and app bindings over the
  kit. The heuristic cannot separate wrappers from forks perfectly; confirm file by file.
- **Same name, several apps, no package.** `BrandMark` (send, gym, fi), `TopBar` (gym, docket), `AppShell` (docket, edge),
  `Sidebar` (fi, edge), `Tag` (docket, fi), `BackLink` (pass, fi), `Glyph` (send, docket). Candidates for `ui-landing`
  (marks) and `ui-core` (shell parts).
- **ralvagym.** Decided 2026-11-21 to move to React ([ADR 0005](../../../../ralvarez-apps/ralvagym/docs/adr/0005-react-for-the-web-app.md)); `r2vh9d` is resolved on that question and continues as a migration item plus a package-adoption item.

Work already in flight, so not duplicated here: edge `kjt001` (extract session plumbing and generic UI), ralvagym `r2vh9d`
and `4kmyh7`, ralvadocket `rb63ne`, `p5ha4`, `7v4tc`, `1rjyj`, ralvasend `d5h2nv`, and the library items `K7`, `K9`, `K12`,
"additive subpath exports" and "AdminShell split". This review found three of its own backlog items overlapping these and
removed them.

### Proposals found in the repos

| Repo | Proposal | What it needs from the packages |
|---|---|---|
| ralvasend | `mockups/proposals/2026-11-05`, console in the landing style (design in `docs/designs/2026-11-05-...`) | sharp tokens already in use; the change list is palette and density, so it belongs in `tokens`, not in the app |
| ralvagym | `mockups/app-alignment/2026-11-05`, dashboard in the landing's clothes; `proposals/2026-10-24` direction D | `tokens` actually imported; shared chrome (`TopBar`, `FamilyMark`, `SkipLink`, `Footer`) |
| ralvadocket | `mockups/sharp/2026-11-21`: landing, backlog portal (3 panes, keyboard list), reports module (week, day, preview, access) | `Tabs`, `Timeline`, `KeyValueList`, `Badge`, `DataTable` exist; a master-detail layout does not |
| ralvafi | `mockups/ui-proposals` (A+D adoption: sheet, phone page trimming, mobile selector, login) | `Segmented`, selector and sheet patterns are ralvafi-only today; login overlaps `ui-auth` `SignInForm` |
| autoreports | no web; feeds the ralvadocket Reports module | none yet |
| ralvaledger | none | an `ui-admin` console (section 7) |

`autobacklog` and `autoreports` have no UI of their own: the portal and reports live in ralvadocket (see
`autobacklog/portal-design.md`, marked superseded by the unification design).

## 10. Styles

Method: CSS and class metrics from source (comments stripped), full-page captures of the five landings at 1440 px in
light and dark, and first screens of the four apps that build without a backend. The apps run against a stub that
returns 401, so they show their login or error state, not their data screens. Only `ralvagym`'s demo build shows a
real screen.

### How styles are authored

| Surface | Method | Package CSS imported |
|---|---|---|
| 5 landings | hand-written CSS in 17-26 files (32-44 KB); `@import "tailwindcss"` only as the base | `tokens` (+ `sharp`; `ralvadocket` skips `sharp` and overrides locally) |
| ralvapass, ralvasend, ralvafi, edge web | Tailwind utilities in JSX (149 / 116 / 609 / 316 class hits) plus small CSS | `ui-core`, `ui-data`, `ui-charts`, `ui-admin` styles |
| ralvadocket web | small CSS, some utilities | `tokens`, `sharp`, `ui-core`, `ui-data` |
| ralvagym web | hand-written CSS (41 KB), no Tailwind, **no package CSS** | none |
| ralvarez.dev | Astro scoped CSS, 63 files, 244 KB, 45 gradients, 86 physical-side properties | none |

- **Landings are a different system from their apps.** Apps use utilities over the kit; landings re-implement button,
  panel, tag and layout in bespoke CSS. That is the root of E2.
- **edge is the only app on the soft (rounded) layer.** It imports `tokens.css` and `ui-core/styles.css` but not
  `sharp.css`; every sibling app is sharp. Decide whether that is deliberate.
- **Token coverage is about 37 % on landings** (share of `var(--)` against hex and px literals), 56-75 % on most apps,
  21 % on edge's small stylesheet (it leans on utilities instead).
- **Theming is done three ways.** `light-dark()` (ralvadocket landing 16 uses, ralvagym web 17), duplicated
  `[data-theme]` blocks (the rest), and package roles. `light-dark()` halves the dark/light parity risk; the
  landings that duplicate blocks (ralvasend 4, ralvagym 8, ralvafi 9 selectors) can drift.
- **Selectors are clean.** No `!important` outside ralvapass (2), ralvasend (1), ralvagym web (4), ralvarez.dev (10);
  no id selectors; z-index values per site 4-6. The hand-written CSS is disciplined; the cost is volume, not mess.
- **Radii and shadows.** Radii are mostly tokens (`var(--radius-*)`); ralvasend's 11 values include five `cqw` radii for the phone mock, and its radius tokens are 0 under sharp. Not a discipline problem (corrected from the first draft). ralvapass has 5 distinct shadows and 8 gradients on a flat mono page.
- **Logical properties.** 0 in ralvadocket (33 physical), 7-12 in the others against 21-33 physical. Not urgent
  (no RTL), but new CSS should default to logical.

### What the pages look like

- **ralvasend** is the strongest page. A light page that breaks into a full-bleed black band carrying three giant
  coloured status words (`QUEUED`, `SENT`, `FAILED`) is a real typographic idea taken from the product's vocabulary.
- **ralvagym** is the boldest: a crimson full-bleed band ("20 tools. 4 ask first.") with a ticker of tool names, a
  black band with a 117.2 kg figure, and olive-lime on off-white. Strong, and the one most at odds with its app.
- **ralvafi** uses cream and black bands with very large light-weight type ("That is the point"), and real money
  figures at display size. Coherent and calm; the 01/02/03 blocks read as a sequence.
- **ralvapass** is dark, dense and technical, with diagrams and code; one light band ("One more service...") breaks it
  without purpose. Almost no colour: green only for pass states and amber for a "sample key" tag.
- **ralvadocket** is the weakest visually: a short light page of white cards, a blue rule and small type. It looks like
  documentation, not a product, and has no full-bleed moment.
- **Shared device that works:** an inverted full-bleed band to change pace (send, gym, fi, pass). It is the closest
  thing to an estate signature; make it a named `Band` component with a tone prop.
- **Template tells to retire:** `01 · LABEL` eyebrows on sections that are not sequences (ralvasend numbers all 9,
  including "Questions"), tracked all-caps mono labels in five hero strips, and `ralvafi`'s tracked caps wordmark.

### Landing versus app, seen

- **ralvagym:** landing is lime and crimson; the app is teal on cool grey with mono caps labels. Same Inter and
  JetBrains Mono, different identity. The pending 2026-11-05 alignment proposal addresses exactly this.
- **ralvafi:** the app's `/welcome` is the landing's cream, wordmark and H1 in one centred column. Continuity is good,
  but the lower half of the screen is empty and the footer repeats the wordmark.
- **ralvadocket:** the app header (square mark, "pendientes", read-only, theme, user) matches the landing; its error
  state shows two bordered boxes with an empty square where an icon should be, no retry and no correlation id.
  That fails the four-states contract on the first screen a user can reach.
- **edge:** with the API stubbed, the whole app collapses to a bare "Algo salio mal / Reintentar" on a dark green-black
  screen: no shell, no logo, no hint of what failed. Check whether the real error boundary behaves the same.
- **ralvapass and ralvasend apps** need a backend; judged from tokens only (see section 4).

## 11. Measured results

### Accessibility and performance (landings, Chromium, axe 4.x with WCAG 2.2 AA and best-practice rules)

Scrolled to the bottom first so reveals ran; light and dark, desktop and 390 px.

| Landing | axe violations | LCP desktop / mobile | CLS | Raw JS / CSS / fonts / images |
|---|---|---|---|---|
| ralvapass | none in 4 runs | 0.8 s / 0.8 s | 0.056-0.063 | 257 / 30 / 78 / 47 KB |
| ralvasend | none | 40 ms / 36 ms | 0.01 | 264 / 38 / 78 / 418 KB |
| ralvagym | none (temp build, not prerendered) | 64 ms / 60 ms | 0.00-0.04 | 260 / 36 / 78 / 163 KB |
| ralvadocket | none | 40 ms / 28 ms | 0 | 253 / 27 / 87 / 1 KB |
| ralvafi | none | **2.28 s** / 40 ms | 0.036-0.043 | 261 / 36 / 78 / 228 KB |
| ralvarez.dev | `nested-interactive` (3), `region` (1), `target-size` (3-5) | 56 ms / 168 ms | up to 0.046 | 106 / 80 / 380 / 184 KB |

- All five product landings are **axe-clean**, which is a real strength and the baseline to keep with a CI gate.
- ralvarez.dev is the only site with violations.
- Every landing ships 253-264 KB of raw JS (React) for a mostly static page. About 80 KB gzipped each, five times.
- ralvafi's 2.3 s desktop LCP is the typed H1 and the late hero chart. ralvasend ships 418 KB of images.
- Under 24 px controls, by geometry: ralvapass 5, ralvasend 11, ralvafi 1, ralvagym 1, ralvarez.dev 15. axe's
  `target-size` rule passes for the product landings because of spacing exceptions, so treat these as audit items.

### Web apps (screens)

| App | How captured | axe | Notes |
|---|---|---|---|
| repuestos-edge | dev server with MSW mocks, 9 routes x light, dark, 390 px | clean on all 27 runs | dense dark-green console, grouped sidebar, global channel filter, bottom tab bar on mobile, tables become cards on mobile. 13 controls under 24 px on /catalogo mobile; no product mark |
| ralvafi | built demo, dashboard | clean (desktop and mobile) | strong figures at display size, chart with range selector, empty state with icon. Card chips collide with titles at 390 px |
| ralvagym | built demo, Tendencias | `heading-order` (1) | clear data table, chart with "ver como tabla" fallback. Dark teal app versus lime landing |
| ralvadocket | built, API stubbed | not run | only error states reachable |
| ralvapass, ralvasend | no mock mode | not run | cannot be reviewed from a build |

Edge being axe-clean on nine routes in three configurations while hand-rolling 36 UI components is the strongest
evidence that the accessibility floor is a team habit, not a package feature.

### Corrections from the deep reviews

- **Global focus ring (retracted).** I reported that several landings had no global `:focus-visible` rule from a count of `focus-visible` occurrences. All five have one (`reset.css` or `base.css`); five backlog items built on that claim were deleted. The ralvasend reviewer repeated the same mistake and I checked it by grep.

#### ralvasend

- 17 declared font sizes (not 34), 18 hex literals outside tokens (not 63), radii are tokens. Three backlog items
  built on the old numbers were replaced.
- New real findings: the inverse States band uses dark-theme status hues in light mode, transitions outside the motion gate, conflicting theme-toggle signals, and a design doc still marked draft.
- Visual continuity with its web app is 3/5, not unverified: the web palette is a copy of the landing's.

## 12. Where each finding is recorded

Every item below exists as a file in the repo's `docs/backlog/pending/` (library items in `ralvarez-ts/ui`).

| Finding | Recorded in |
|---|---|
| Mobile section nav (E3) | ralvapass, ralvasend, ralvagym, ralvadocket, ralvafi |
| One palette source / accent rule (E1) | ralvapass, ralvasend, ralvadocket (teal), ralvagym (identity gap), ui tokens item |
| Chrome forked five ways (E2) | ui `ui-landing` item (links the app items) |
| Footers (E4) | ralvapass, ralvafi; footer module in ui-landing |
| Hero first paint, typed H1, LCP (E5) | ralvafi (3 items), ralvasend (phone), ralvadocket (void) |
| Type scale (E6) | ralvasend, ralvafi, ui tokens item |
| Motion tokens and gating (E7) | ui tokens item, ralvasend, ralvagym, ralvapass |
| Wordmark casing (E8) | ralvafi |
| Share metadata (E9) | ralvadocket, ralvasend, ralvapass |
| Eyebrows and numbering (E10) | ralvasend, ralvafi, ralvapass |
| JS weight | ralvapass, ralvasend, ralvagym, ralvafi |
| Axe violations | ralvarez.dev, ralvagym (heading order) |
| Error states | ralvadocket, edge |
| App review gaps (no mock mode) | ralvapass, ralvasend, ralvadocket |
| Small controls | edge, ralvapass (44 px), ralvasend (audit item) |
| App identity gaps | ralvagym, ralvafi (welcome, mobile chips), edge (mark, soft or sharp) |
| ui package adoption | ralvagym (2), ralvadocket, ralvafi, edge, ralvapass and ralvasend (DataBoundary), ui (3) |
| ralvaledger scope, palette, mark, landing, admin | ralvaledger (4) |
| ralvarez.dev boot gate, font budget, product cards | ralvarez.dev (4 + axe) |

## 13. Deep reviews

Line-by-line reviews by Haiku reviewers, kept next to this document: [ralvapass](2026-11-21-landing-ralvapass-detail.md),
[ralvasend](2026-11-21-landing-ralvasend-detail.md), [ralvagym](2026-11-21-landing-ralvagym-detail.md),
[ralvafi](2026-11-21-landing-ralvafi-detail.md), [ralvadocket](2026-11-21-landing-ralvadocket-detail.md). Each carries a review note where a claim did not survive checking.

What they added to this document:

- **ralvafi:** claims are derived by `gen-data.mjs` and the build fails on drift (a strength). Sample figures disagree with
  each other ($41.68K capture against USD 24,318.40; four different sample dates), the agent copy overstates what the server
  instructs, and the paper palette is copied and drift-checked by script instead of living in `tokens`. The mockup's
  ink-blue accent was never built and no note says why.
- **ralvagym:** the landing build is red (`pnpm data` exits 1: 7 of 46 capture digests drifted), several numbers in the copy are
  typed by hand and unchecked, the pending step state is colour-only at 1.34:1, three logos are in circulation, and contrast
  for all text pairs is at least 4.5:1 (lowest 4.69, olive accent on surface).
- **ralvadocket:** the biggest issue is copy: 'Push' sits under 'Disponible' and several leads are present tense for features that
  may not exist. The two primary CTAs (`/app/`, `/docs/`) are placeholder hrefs that 404 in `dist`; only Spanish is prerendered and
  there is no hreflang, og or robots. Strengths: 59 text pairs per theme pass AA, 140 of 140 i18n keys in parity, and claims bound by
  `gen-data.mjs`. Continuity with its web app is 3/5 (web body is 14 px, English; hand-rolled Button, Chip, Rail, ThemeToggle).
- **ralvasend:** see section 11.
- **Both** ralvafi and ralvagym forked the same film engine (`useFilm.ts`, 163 and 158 lines) with diverging names; that is
  the clearest case for the shared motion module in `ui-landing`.

## Appendix

- [ralvapass detail](2026-11-21-landing-ralvapass-detail.md): the full per-section template from the Haiku reviewer.
- Screenshots and raw metrics were written to `/tmp/landing-review/` and are temporary.
