---
status: draft
project: claude-design
date: 2026-11-21
related:
  - reviews/2026-11-21-landing-pages-estate-review.md
  - backlog/claude-design.md
---

# Estate landing and app workstreams: agent prompts

One prompt per workstream, each meant to be pasted into its own agent session. Items come from the backlogs of the repos
listed; the estate review is the source for every one of them.

## Rules that apply to every session

These are repeated inside each prompt, so a prompt works on its own.

- Sessions in the same repo must use separate git worktrees and branches. The main working trees carry uncommitted work.
- Do not commit or push. Leave changes in the worktree and report `git diff --stat`.
- The review had wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Verify an item's premise in the
  browser or with axe before changing code. If it is false, correct the backlog item and move on.
- Mobile section nav, shared footer, motion hooks, lazy-loading and palette/formatter extraction are deferred to the
  `ui-landing` and `ui-kit` workstreams; sessions list them as deferred and do not build them locally.

## Waves

| Wave | Start when | Workstreams |
|---|---|---|
| 0 | now, owner decisions | private skills source, ralvaledger scope and hue, ralvagym ADR 0003 and mark, edge soft or sharp layer |
| 1 | now, in parallel | gym-site, gym-web, docket-landing, docket-web, fi-landing, fi-web, send-landing, pass-landing, pass-send-web, edge-web, rdev, ui-landing, ui-kit, claude-design |
| 2 | after `ui-landing` and `ui-kit` ship | migrate the five landings to `ui-landing` (mobile nav, footer, motion, band); remove the two `DataBoundary` copies; move palettes and the command palette |
| 3 | after waves 0 and 1 | ledger, skills |

Wave 2 has no prompts yet: write them once `ui-landing` exists, from the deferred items listed under each workstream.

## Workstreams

| Key | Workstream | Wave | Items | Deferred |
|---|---|---|---|---|
| `gym-site` | ralvagym landing (site/) | 1 | 11 | 2 |
| `gym-web` | ralvagym web app: Preact to React and package adoption | 1 | 7 | 0 |
| `docket-landing` | ralvadocket landing (site/) | 1 | 10 | 1 |
| `docket-web` | ralvadocket web app | 1 | 4 | 0 |
| `fi-landing` | ralvafi landing (site/) | 1 | 12 | 4 |
| `fi-web` | ralvafi web app | 1 | 3 | 0 |
| `send-landing` | ralvasend landing (site/) | 1 | 9 | 2 |
| `pass-landing` | ralvapass landing (site/) | 1 | 6 | 4 |
| `pass-send-web` | ralvapass and ralvasend web apps (demo mode) | 1 | 4 | 1 |
| `edge-web` | repuestos-edge-insiders web app | 1 | 9 | 0 |
| `rdev` | ralvarez.dev site | 1 | 5 | 0 |
| `ui-landing` | @ralvarez-ts/ui-landing package, verify script and tokens | 1 | 4 | 0 |
| `ui-kit` | ui-admin-runtime, ui-admin, ui-core, ui-finance | 1 | 6 | 0 |
| `claude-design` | claude-design variants and the ralvarez-design skill | 1 | 12 | 0 |
| `ledger` | ralvaledger design (no code) | 3 | 4 | 0 |
| `skills` | ralvaskills and the private estate skills | 3 | 6 | 0 |

## gym-site: ralvagym landing (site/)

Wave 1. Repo: `ralvarez-apps/ralvagym`. Branch: `est/gym-site`.

Items:

- `8ex6fb` P1 Landing: fail the build when VITE_APP_ORIGIN is missing
- `tgh1jt` P1 Landing: make the build pass again (capture digests drifted)
- `fs12pf` P2 Landing: bind hand-typed counts to generated data
- `c1467a` P2 Landing: confirm og and twitter meta in the prerendered dist
- `y1nexa` P2 Landing: gate ungated transitions behind reduced motion in CSS
- `6wm5j8` P2 Landing: pending step state must not rely on colour alone
- `fexytx` P2 Landing: remove the copy contradiction on the stored sentence
- `a2nbch` P3 Landing: add a Demo link to the footer and hero
- `zbncfp` P3 Landing: dark theme is acid lime on near-black
- `n01p5y` P3 Landing: decide the accent and hero treatment
- `1a5cs2` P3 Landing: size H1 and H2 in rem with a clamp from the app scale

Deferred to wave 2:

- `28bsw8` P2 Landing: add a mobile section nav
- `hqc44b` P3 Landing: lazy-load the film and scroll kit

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvagym landing (site/).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).
3. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-ralvagym-detail.md (the deep review, with its review note at the top).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `8ex6fb` P1 Landing: fail the build when VITE_APP_ORIGIN is missing
- `tgh1jt` P1 Landing: make the build pass again (capture digests drifted)
- `fs12pf` P2 Landing: bind hand-typed counts to generated data
- `c1467a` P2 Landing: confirm og and twitter meta in the prerendered dist
- `y1nexa` P2 Landing: gate ungated transitions behind reduced motion in CSS
- `6wm5j8` P2 Landing: pending step state must not rely on colour alone
- `fexytx` P2 Landing: remove the copy contradiction on the stored sentence
- `a2nbch` P3 Landing: add a Demo link to the footer and hero
- `zbncfp` P3 Landing: dark theme is acid lime on near-black
- `n01p5y` P3 Landing: decide the accent and hero treatment
- `1a5cs2` P3 Landing: size H1 and H2 in rem with a clamp from the app scale

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `28bsw8` P2 Landing: add a mobile section nav
- `hqc44b` P3 Landing: lazy-load the film and scroll kit

Notes: Start with the red build: `pnpm data` exits 1 because capture digests drifted; refresh captures (`task web:captures`) and get `pnpm build` passing before anything else.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym.wt/gym-site -b est/gym-site. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd site && pnpm check (or the repo task), plus axe in light/dark and 390 px. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## gym-web: ralvagym web app: Preact to React and package adoption

Wave 1. Repo: `ralvarez-apps/ralvagym`. Branch: `est/gym-web`.

Items:

- `vwss1h` P2 Landing and app: close the identity gap (lime and crimson against teal)
- `eerb92` P2 Landing and app: one logo decision
- `cya9x0` P2 Web: import package CSS (tokens, sharp) instead of a private palette
- `98yhj9` P2 Web: move from Preact to React 19
- `sscvfs` P2 Web: replace local components with @ralvarez-ts/ui-core and charts
- `4aev9a` P3 Web: fix heading order flagged by axe
- `r2vh9d` P3 What of the dashboard could move to the @ralvarez-ts packages

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvagym web app: Preact to React and package adoption.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `vwss1h` P2 Landing and app: close the identity gap (lime and crimson against teal)
- `eerb92` P2 Landing and app: one logo decision
- `cya9x0` P2 Web: import package CSS (tokens, sharp) instead of a private palette
- `98yhj9` P2 Web: move from Preact to React 19
- `sscvfs` P2 Web: replace local components with @ralvarez-ts/ui-core and charts
- `4aev9a` P3 Web: fix heading order flagged by axe
- `r2vh9d` P3 What of the dashboard could move to the @ralvarez-ts packages

Notes: Decision is made: ADR 0005 (docs/adr/0005-react-for-the-web-app.md). Do the React move first, then the package adoption, in two commits-worth of changes you can separate. The identity-gap and logo items need an owner decision on ADR 0003 and the mark: investigate and propose, do not decide.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvagym.wt/gym-web -b est/gym-web. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd web && pnpm test, pnpm exec playwright test (e2e), node scripts/check.mjs, demo build (`vite build --mode demo`), record bundle size before and after. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## docket-landing: ralvadocket landing (site/)

Wave 1. Repo: `ralvarez-apps/ralvadocket`. Branch: `est/docket-landing`.

Items:

- `zyaw0e` P1 Landing: add og:title, og:image and twitter:card
- `y7ngaf` P1 Landing: present-tense claims for features that may not exist
- `a1e315` P1 Landing: sign-in and docs links point to routes that 404
- `nzpswn` P2 Landing and web: resolve the teal collision with ralvafi
- `2mkv3e` P2 Landing: add one full-bleed moment and display type
- `czrtda` P2 Landing: crawlable head and locales (hreflang, JSON-LD, robots, sitemap, EN prerender)
- `h4wrnk` P2 Landing: rebalance the hero left column
- `pkeaf8` P2 Landing: week grid as a table and previews without role=img over text
- `sxmzw0` P3 Landing: number only real sequences and tokenise four font literals
- `darawv` P3 Landing: translate hard-coded strings and unify the sign-in label

Deferred to wave 2:

- `0bw1tg` P1 Landing: mobile header with eight wrapping controls

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvadocket landing (site/).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).
3. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-ralvadocket-detail.md (the deep review, with its review note at the top).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `zyaw0e` P1 Landing: add og:title, og:image and twitter:card
- `y7ngaf` P1 Landing: present-tense claims for features that may not exist
- `a1e315` P1 Landing: sign-in and docs links point to routes that 404
- `nzpswn` P2 Landing and web: resolve the teal collision with ralvafi
- `2mkv3e` P2 Landing: add one full-bleed moment and display type
- `czrtda` P2 Landing: crawlable head and locales (hreflang, JSON-LD, robots, sitemap, EN prerender)
- `h4wrnk` P2 Landing: rebalance the hero left column
- `pkeaf8` P2 Landing: week grid as a table and previews without role=img over text
- `sxmzw0` P3 Landing: number only real sequences and tokenise four font literals
- `darawv` P3 Landing: translate hard-coded strings and unify the sign-in label

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `0bw1tg` P1 Landing: mobile header with eight wrapping controls

Notes: Copy claims first: check every present-tense claim against the code (`cmd/`, `internal/`) before editing wording.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket.wt/docket-landing -b est/docket-landing. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd site && pnpm check or pnpm verify, plus axe in light/dark and 390 px, both locales. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## docket-web: ralvadocket web app

Wave 1. Repo: `ralvarez-apps/ralvadocket`. Branch: `est/docket-web`.

Items:

- `24x9ra` P1 Web: error state with icon, retry and correlation id
- `w7c6k1` P2 Web: use ui-core Button, Chip, Rail and ThemeToggle before building the Backlog and Reports modules
- `94s6zj` P3 Web: add fixture mode to capture real data screens
- `dbkewy` P3 Web: base size and language parity with the landing

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvadocket web app.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `24x9ra` P1 Web: error state with icon, retry and correlation id
- `w7c6k1` P2 Web: use ui-core Button, Chip, Rail and ThemeToggle before building the Backlog and Reports modules
- `94s6zj` P3 Web: add fixture mode to capture real data screens
- `dbkewy` P3 Web: base size and language parity with the landing

Notes: The first-screen error state comes first. Related existing items you should read: p5ha4 (use or drop ui-data), 7v4tc, 1rjyj.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvadocket.wt/docket-web -b est/docket-web. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd web && pnpm test, pnpm build; capture states with a fixture or stubbed API. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## fi-landing: ralvafi landing (site/)

Wave 1. Repo: `ralvarez-apps/ralvafi`. Branch: `est/fi-landing`.

Items:

- `gzf01f` P1 Landing: measured LCP on desktop is 2.3 s
- `e94k88` P1 Landing: show the final hero tape and figure before the film runs
- `b9pzya` P2 Landing: gate ungated CSS transitions behind reduced motion
- `th5bax` P2 Landing: narrow the agent ask-first copy to what the server does
- `agqr27` P2 Landing: reconcile the $41.68K capture with the $24,318.40 sample
- `2bjdqm` P2 Landing: render the final H1 in HTML instead of typing it
- `qsp206` P3 Landing: align wordmark and eyebrow style with siblings
- `y396s7` P3 Landing: make FamilyMark mask id unique
- `7t2rb0` P3 Landing: one sample date anchor
- `x6kk1f` P3 Landing: record why the built accent differs from mockup round 4
- `d7z02r` P3 Landing: theme toggle uses one ARIA state pattern
- `cs3w6f` P3 Landing: type scale and footer

Deferred to wave 2:

- `yzahzd` P2 Landing and web: one shared money formatter
- `xk41n1` P2 Landing and web: promote the paper palette to @ralvarez-ts/tokens
- `50xq7e` P2 Landing: add a mobile section nav
- `cxv6aw` P3 Landing: lazy-load tour and dashboard figures

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvafi landing (site/).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).
3. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-ralvafi-detail.md (the deep review, with its review note at the top).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `gzf01f` P1 Landing: measured LCP on desktop is 2.3 s
- `e94k88` P1 Landing: show the final hero tape and figure before the film runs
- `b9pzya` P2 Landing: gate ungated CSS transitions behind reduced motion
- `th5bax` P2 Landing: narrow the agent ask-first copy to what the server does
- `agqr27` P2 Landing: reconcile the $41.68K capture with the $24,318.40 sample
- `2bjdqm` P2 Landing: render the final H1 in HTML instead of typing it
- `qsp206` P3 Landing: align wordmark and eyebrow style with siblings
- `y396s7` P3 Landing: make FamilyMark mask id unique
- `7t2rb0` P3 Landing: one sample date anchor
- `x6kk1f` P3 Landing: record why the built accent differs from mockup round 4
- `d7z02r` P3 Landing: theme toggle uses one ARIA state pattern
- `cs3w6f` P3 Landing: type scale and footer

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `yzahzd` P2 Landing and web: one shared money formatter
- `xk41n1` P2 Landing and web: promote the paper palette to @ralvarez-ts/tokens
- `50xq7e` P2 Landing: add a mobile section nav
- `cxv6aw` P3 Landing: lazy-load tour and dashboard figures

Notes: Several older ralvafi landing items exist (2bjdqm family, gzf01f, cs3w6f, qsp206); read them, do not duplicate. LCP on desktop is 2.28 s: measure before and after.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi.wt/fi-landing -b est/fi-landing. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd site && pnpm check (axe + contrast gate), plus LCP/CLS via Playwright. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## fi-web: ralvafi web app

Wave 1. Repo: `ralvarez-apps/ralvafi`. Branch: `est/fi-web`.

Items:

- `ag0jcp` P3 Web: mobile card headers collide with their chips
- `8qfx75` P3 Web: rebuild CommandPalette and UserMenu on ui-admin
- `0xaatr` P3 Web: welcome screen layout and repeated wordmark

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvafi web app.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `ag0jcp` P3 Web: mobile card headers collide with their chips
- `8qfx75` P3 Web: rebuild CommandPalette and UserMenu on ui-admin
- `0xaatr` P3 Web: welcome screen layout and repeated wordmark

Notes: Small layout fixes now; the CommandPalette move waits for the ui-kit workstream.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvafi.wt/fi-web -b est/fi-web. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd web && pnpm test, pnpm build; capture the demo at 360, 390 and 430 px. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## send-landing: ralvasend landing (site/)

Wave 1. Repo: `ralvarez-apps/ralvasend`. Branch: `est/send-landing`.

Items:

- `hv0wxm` P1 Landing: status hues in the inverse band
- `egrxep` P2 Landing: collapse 17 declared font sizes to a scale of 8 or fewer
- `d1pgdz` P2 Landing: finish reduced-motion gating
- `qtfkwa` P2 Landing: phone mockup on mobile
- `kzdx3v` P2 Landing: theme toggle has one state signal
- `s6v7yj` P3 Docs: set the status of the console-on-landing-style design
- `v1h660` P3 Landing: first-paint hero states and meta
- `9dhz93` P3 Landing: move 18 hex literals into tokens
- `61fs4a` P3 Landing: number only real sequences

Deferred to wave 2:

- `9eaaz0` P1 Landing: add a mobile section nav
- `m2wx84` P3 Landing: lazy-load the film and flow code

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvasend landing (site/).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).
3. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-ralvasend-detail.md (the deep review, with its review note at the top).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `hv0wxm` P1 Landing: status hues in the inverse band
- `egrxep` P2 Landing: collapse 17 declared font sizes to a scale of 8 or fewer
- `d1pgdz` P2 Landing: finish reduced-motion gating
- `qtfkwa` P2 Landing: phone mockup on mobile
- `kzdx3v` P2 Landing: theme toggle has one state signal
- `s6v7yj` P3 Docs: set the status of the console-on-landing-style design
- `v1h660` P3 Landing: first-paint hero states and meta
- `9dhz93` P3 Landing: move 18 hex literals into tokens
- `61fs4a` P3 Landing: number only real sequences

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `9eaaz0` P1 Landing: add a mobile section nav
- `m2wx84` P3 Landing: lazy-load the film and flow code

Notes: Check the status-band colours in both themes first. The reviewer wrongly reported no global focus ring: there is one (`reset.css:63`).

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend.wt/send-landing -b est/send-landing. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd site && pnpm check / verify.mjs, plus axe in 8 combinations. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## pass-landing: ralvapass landing (site/)

Wave 1. Repo: `ralvarez-apps/ralvapass`. Branch: `est/pass-landing`.

Items:

- `8m39f4` P1 Landing: set SITE_URL at deploy and assert OG tags
- `wrswsd` P1 Landing: theme toggle name tracks state
- `cfgx95` P2 Landing: remove token bypasses and breakpoint drift
- `vwz282` P2 Landing: reveal fallback when IntersectionObserver is missing
- `5t3pq8` P3 Landing: 44 px targets for sm buttons
- `payt36` P3 Landing: justify or remove the single light band

Deferred to wave 2:

- `drajf6` P1 Landing: add a mobile section nav
- `9adgjb` P2 Landing and web: one palette source in @ralvarez-ts/tokens
- `hvf18z` P2 Landing: footer with nav, version and licence
- `9652se` P3 Landing: lazy-load heavy sections and trim 257 KB of JS

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvapass landing (site/).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).
3. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-ralvapass-detail.md (the deep review, with its review note at the top).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `8m39f4` P1 Landing: set SITE_URL at deploy and assert OG tags
- `wrswsd` P1 Landing: theme toggle name tracks state
- `cfgx95` P2 Landing: remove token bypasses and breakpoint drift
- `vwz282` P2 Landing: reveal fallback when IntersectionObserver is missing
- `5t3pq8` P3 Landing: 44 px targets for sm buttons
- `payt36` P3 Landing: justify or remove the single light band

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `drajf6` P1 Landing: add a mobile section nav
- `9adgjb` P2 Landing and web: one palette source in @ralvarez-ts/tokens
- `hvf18z` P2 Landing: footer with nav, version and licence
- `9652se` P3 Landing: lazy-load heavy sections and trim 257 KB of JS

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass.wt/pass-landing -b est/pass-landing. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd site && pnpm check / scripts/verify.mjs, plus axe in light/dark and 390 px. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## pass-send-web: ralvapass and ralvasend web apps (demo mode)

Wave 1. Repo: `ralvarez-apps (two repos)`. Branch: `est/pass-send-web`.

Items:

- `pq1ndw` P2 Web: add a demo or mock mode so the console can be captured without a backend
- `g34spe` P3 Web: drop the local DataBoundary once QueryBoundary has the stale state
- `2qxzyx` P2 Web: add a demo or mock mode so the console can be captured without a backend
- `czc828` P3 Web: drop the local DataBoundary once QueryBoundary has the stale state

Deferred to wave 2:

- `gdx4bv` P2 Landing and web: one palette source

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvapass and ralvasend web apps (demo mode).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass and /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend (two separate repos, one worktree each)

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass and /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend (two separate repos, one worktree each)/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `pq1ndw` P2 Web: add a demo or mock mode so the console can be captured without a backend
- `g34spe` P3 Web: drop the local DataBoundary once QueryBoundary has the stale state
- `2qxzyx` P2 Web: add a demo or mock mode so the console can be captured without a backend
- `czc828` P3 Web: drop the local DataBoundary once QueryBoundary has the stale state

Deferred, do NOT build these here (they wait for the ui-landing / ui-kit workstreams); only note anything you learn about them:
- `gdx4bv` P2 Landing and web: one palette source

Notes: Two repos: use a separate worktree in each. The demo/mock mode is the deliverable: a build flag that serves fixture data so the consoles can be captured and axe-tested without the gRPC backends. Model it on edge (`web/src/mocks`, MSW) or ralvagym (`demo-kit`). The DataBoundary removal waits for the ui-kit workstream.

Rules:
- Create one git worktree per repo and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass.wt/pass-send-web -b est/pass-send-web, and the same for /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend (worktree /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvasend.wt/pass-send-web). The main working trees have uncommitted work from other sessions; do not touch them.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: pnpm test, pnpm build, and an axe + screenshot pass over the fixture build. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## edge-web: repuestos-edge-insiders web app

Wave 1. Repo: `repuestos-edge/repuestos-edge-insiders`. Branch: `est/edge-web`.

Items:

- `4cn6aq` P1 Web: global reduced-motion rule and test
- `2sjhpz` P2 Web: axe and keyboard tests for the four async states on key routes
- `6fxdbj` P2 Web: enlarge small controls (up to 13 on /catalogo mobile)
- `1jq50w` P2 Web: error screen when the API is down
- `5969fc` P2 Web: measure accent contrast on every surface
- `dz939a` P3 Decide whether the app needs a public entry or landing page
- `p22k2b` P3 Web: add the product mark to the sidebar and sign-in
- `jag09v` P3 Web: decide soft or sharp layer and import it explicitly
- `jqfqn0` P3 Web: rebuild CommandPalette on ui-admin groups

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: repuestos-edge-insiders web app.
Repo: /home/ralvarezdev/Dev/active/projects/repuestos-edge/repuestos-edge-insiders

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/repuestos-edge/repuestos-edge-insiders/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `4cn6aq` P1 Web: global reduced-motion rule and test
- `2sjhpz` P2 Web: axe and keyboard tests for the four async states on key routes
- `6fxdbj` P2 Web: enlarge small controls (up to 13 on /catalogo mobile)
- `1jq50w` P2 Web: error screen when the API is down
- `5969fc` P2 Web: measure accent contrast on every surface
- `dz939a` P3 Decide whether the app needs a public entry or landing page
- `p22k2b` P3 Web: add the product mark to the sidebar and sign-in
- `jag09v` P3 Web: decide soft or sharp layer and import it explicitly
- `jqfqn0` P3 Web: rebuild CommandPalette on ui-admin groups

Notes: Run the app with its mock layer (`pnpm dev` in web/, VITE_API_MOCK defaults on in dev). Existing item kjt001 (extract session plumbing and generic UI) is the umbrella; read it first.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/repuestos-edge/repuestos-edge-insiders worktree add /home/ralvarezdev/Dev/active/projects/repuestos-edge/repuestos-edge-insiders.wt/edge-web -b est/edge-web. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: cd web && pnpm test, pnpm e2e, axe over the 9 routes in light, dark and 390 px (all were clean before your change). Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## rdev: ralvarez.dev site

Wave 1. Repo: `ralvarezdev/ralvarez.dev`. Branch: `est/rdev`.

Items:

- `ft0rpr` P1 Site: do not gate first paint on the boot screen
- `hcs2mx` P1 Site: fix axe violations (nested-interactive, region, target-size)
- `efycyp` P2 Site: font budget
- `ag97ex` P2 Site: skip link and 24 px targets
- `faa37d` P3 Site: product cards use the product lockups

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvarez.dev site.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarezdev/ralvarez.dev

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarezdev/ralvarez.dev/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `ft0rpr` P1 Site: do not gate first paint on the boot screen
- `hcs2mx` P1 Site: fix axe violations (nested-interactive, region, target-size)
- `efycyp` P2 Site: font budget
- `ag97ex` P2 Site: skip link and 24 px targets
- `faa37d` P3 Site: product cards use the product lockups

Notes: Astro site. axe currently reports nested-interactive (3), region (1), target-size (3-5); fix those first.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarezdev/ralvarez.dev worktree add /home/ralvarezdev/Dev/active/projects/ralvarezdev/ralvarez.dev.wt/rdev -b est/rdev. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: pnpm test, pnpm build, axe in light/dark and 390 px (press a key to skip the boot screen first). Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## ui-landing: @ralvarez-ts/ui-landing package, verify script and tokens

Wave 1. Repo: `../libraries/ralvarez-ts/ui`. Branch: `est/ui-landing`.

Items:

- `qy21g1` P1 New package ui-landing: shared site header, footer, rail, section, reveal and meta
- `86gvgv` P1 ui-landing: shared verify script (axe x8, LCP and CLS, links, meta, mobile nav, reduced motion)
- `9czppz` P2 ui-landing: Band component with its own status tokens
- `zkwm22` P3 tokens: shared breakpoints and a container width

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: @ralvarez-ts/ui-landing package, verify script and tokens.
Repo: /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 6, 9, 11-13).

Your items are the files in /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `qy21g1` P1 New package ui-landing: shared site header, footer, rail, section, reveal and meta
- `86gvgv` P1 ui-landing: shared verify script (axe x8, LCP and CLS, links, meta, mobile nav, reduced motion)
- `9czppz` P2 ui-landing: Band component with its own status tokens
- `zkwm22` P3 tokens: shared breakpoints and a container width

Notes: Extract from ralvasend and ralvafi (the most complete). Deliver in order: (1) the shared verify script, (2) SiteHeader with mobile disclosure and a state-aware theme toggle, SiteFooter, SectionRail, Section, Eyebrow, Band, Reveal/useMotion, meta(), prerender; (3) tokens: type scale, one motion set, breakpoints, per-product accent role. Existing app items that overlap: ralvagym 4kmyh7, xw0qqj, k44bwx, ccxm2k; ralvadocket rb63ne. Do not migrate the landings in this session.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui worktree add /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui.wt/ui-landing -b est/ui-landing. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: pnpm test, pnpm build, publish to a local registry or link; prove it by running the verify script on ralvasend. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## ui-kit: ui-admin-runtime, ui-admin, ui-core, ui-finance

Wave 1. Repo: `../libraries/ralvarez-ts/ui`. Branch: `est/ui-kit`.

Items:

- `yffrjw` P1 Tokens: landing type scale, one motion set and a per-product accent role
- `st7qhe` P2 New package ui-finance: MoneyCell, FxBreakdown, running balance, ledger table
- `n2q8qn` P2 ui-admin-runtime: QueryBoundary gains the stale (fifth) state
- `9wfvp9` P3 Renovate group to keep @ralvarez-ts consumers on one version
- `ggv72w` P3 ui-admin: ralvafi and repuestos-edge rebuild their command palette on CommandPalette groups
- `hvwag0` P3 ui-core: evaluate a master-detail (list, detail pane, keyboard list) layout

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ui-admin-runtime, ui-admin, ui-core, ui-finance.
Repo: /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 6, 9, 11-13).

Your items are the files in /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `yffrjw` P1 Tokens: landing type scale, one motion set and a per-product accent role
- `st7qhe` P2 New package ui-finance: MoneyCell, FxBreakdown, running balance, ledger table
- `n2q8qn` P2 ui-admin-runtime: QueryBoundary gains the stale (fifth) state
- `9wfvp9` P3 Renovate group to keep @ralvarez-ts consumers on one version
- `ggv72w` P3 ui-admin: ralvafi and repuestos-edge rebuild their command palette on CommandPalette groups
- `hvwag0` P3 ui-core: evaluate a master-detail (list, detail pane, keyboard list) layout

Notes: QueryBoundary stale state first (small, unblocks two app removals). The master-detail item is an evaluation: write the note, build only if two apps confirm the shape. Existing library items K7, K9, K12, subpath exports, AdminShell split exist; read the backlog first.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui worktree add /home/ralvarezdev/Dev/active/libraries/ralvarez-ts/ui.wt/ui-kit -b est/ui-kit. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: pnpm test, pnpm build. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## claude-design: claude-design variants and the ralvarez-design skill

Wave 1. Repo: `ralvarezdev/claude-design`. Branch: `est/claude-design`.

Items:

- `-` P1 Add module cards for site header (with mobile disclosure), footer, hero, section and eyebrow policy, from the landing review
- `-` P1 Add an estate palette card: every product accent, light and dark, with the ralvadocket / ralvafi teal collision and the proposed ralvaledger hue
- `-` P2 Rename the `ralvarez-dev-design` skill to `ralvarez-design` and describe the per-product presets in SKILL.md and README
- `-` P2 Add the `magnesio` palette (ralvagym, ADR 0003), dark and light
- `-` P2 Add an `edge` green palette (repuestos-edge accent `#4db98a` family), dark and light, and check text contrast
- `-` P2 Add the `calm` style layer that ralvafi uses beside `soft` and `sharp`
- `-` P3 Add `training` (ralvagym) and `backlog` (ralvadocket) roles if their apps carry role colours
- `-` P2 Add presets for ralvagym, ralvadocket, repuestos-edge and ralvaledger in `theme-picker.js`; the ralvaledger preset waits for the hue decision
- `-` P2 Add a `band` module (inverted full-bleed section with its own status tokens) and a `site-footer` module with version, licence and sibling products
- `-` P2 Draft the `ralva-landing-build` and `ralva-app-ui` skills as designs under `docs/designs/` until the private skills source is decided
- `-` P3 Capture each product's landing and app first screen in light and dark as kit thumbnails, from the demo or mock builds
- `-` P2 Add motion tokens (one duration and easing set) and a reduced-motion rule card

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: claude-design variants and the ralvarez-design skill.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 6, 9, 11-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/backlog/claude-design.md (checkboxes listed below, they link to the estate review).

- `-` P1 Add module cards for site header (with mobile disclosure), footer, hero, section and eyebrow policy, from the landing review
- `-` P1 Add an estate palette card: every product accent, light and dark, with the ralvadocket / ralvafi teal collision and the proposed ralvaledger hue
- `-` P2 Rename the `ralvarez-dev-design` skill to `ralvarez-design` and describe the per-product presets in SKILL.md and README
- `-` P2 Add the `magnesio` palette (ralvagym, ADR 0003), dark and light
- `-` P2 Add an `edge` green palette (repuestos-edge accent `#4db98a` family), dark and light, and check text contrast
- `-` P2 Add the `calm` style layer that ralvafi uses beside `soft` and `sharp`
- `-` P3 Add `training` (ralvagym) and `backlog` (ralvadocket) roles if their apps carry role colours
- `-` P2 Add presets for ralvagym, ralvadocket, repuestos-edge and ralvaledger in `theme-picker.js`; the ralvaledger preset waits for the hue decision
- `-` P2 Add a `band` module (inverted full-bleed section with its own status tokens) and a `site-footer` module with version, licence and sibling products
- `-` P2 Draft the `ralva-landing-build` and `ralva-app-ui` skills as designs under `docs/designs/` until the private skills source is decided
- `-` P3 Capture each product's landing and app first screen in light and dark as kit thumbnails, from the demo or mock builds
- `-` P2 Add motion tokens (one duration and easing set) and a reduced-motion rule card

Notes: These are checkboxes in docs/backlog/claude-design.md. The ralvaledger preset waits for the owner (hue decision). Validate with `python3 scripts/check-registry.py` and the docs linter.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design worktree add /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design.wt/claude-design -b est/claude-design. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: python3 scripts/check-registry.py; docs_lint.py docs; open design-system/index.html and check each new card in dark and light, Chromium plus Firefox. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## ledger: ralvaledger design (no code)

Wave 3. Repo: `ralvarez-apps/ralvaledger`. Branch: `est/ledger`.

Items:

- `zs02se` P2 Decide the scope of a ralvaledger landing
- `59ktc4` P2 Pick the ralvaledger accent and mark
- `sqzxjh` P3 Design the landing: balancing-journal hero and outline
- `85zfc8` P3 Plan an admin console on ui-admin

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvaledger design (no code).
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvaledger

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 1-4, 10-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvaledger/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `zs02se` P2 Decide the scope of a ralvaledger landing
- `59ktc4` P2 Pick the ralvaledger accent and mark
- `sqzxjh` P3 Design the landing: balancing-journal hero and outline
- `85zfc8` P3 Plan an admin console on ui-admin

Notes: Owner decisions are needed first (scope: public landing or docs only; accent; mark). Produce a decision brief with options and a recommendation, then, once decided, a mockup under mockups/ built on the estate tokens. No product code.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvaledger worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvaledger.wt/ledger -b est/ledger. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: docs linter; mockup passes axe. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

## skills: ralvaskills and the private estate skills

Wave 3. Repo: `ralvarez-ai/ralvaskills`. Branch: `est/skills`.

Items:

- `b00csq` P1 Decide the private source for estate-specific skills
- `kdhsfk` P2 Update landing-page-designer to 1.2 with the ship bar
- `0ad90r` P2 Write ralva-app-ui in the private source
- `93vz94` P2 Write ralva-landing-build in the private source
- `em04c8` P3 Add the verify-in-the-browser rule to ui-ux-architect
- `w5gd9h` P3 Cross-reference ADR 0002 of `go-vanity` from ADR 0005 of `identity`

Prompt:

```text
You are one workstream of the 2026-11-21 estate landing and app review. Your workstream: ralvaskills and the private estate skills.
Repo: /home/ralvarezdev/Dev/active/projects/ralvarez-ai/ralvaskills

Read first, in this order:
1. The repo's AGENTS.md and CLAUDE.md.
2. /home/ralvarezdev/Dev/active/projects/ralvarezdev/claude-design/docs/reviews/2026-11-21-landing-pages-estate-review.md (sections 6, 9, 11-13).

Your items are the files in /home/ralvarezdev/Dev/active/projects/ralvarez-ai/ralvaskills/docs/backlog/pending/ whose id prefix is listed below; read each file for its acceptance criterion.

- `b00csq` P1 Decide the private source for estate-specific skills
- `kdhsfk` P2 Update landing-page-designer to 1.2 with the ship bar
- `0ad90r` P2 Write ralva-app-ui in the private source
- `93vz94` P2 Write ralva-landing-build in the private source
- `em04c8` P3 Add the verify-in-the-browser rule to ui-ux-architect
- `w5gd9h` P3 Cross-reference ADR 0002 of `go-vanity` from ADR 0005 of `identity`

Notes: Decision first: which private repository holds estate-specific skills (the design doc docs/designs/2026-11-21-private-and-remote-skill-sources.md says personal skills were migrated; find the repo or ask). The two new skills wait for the ui-landing verify script. Keep each SKILL.md under 80 lines.

Rules:
- Create a git worktree and work only there: git -C /home/ralvarezdev/Dev/active/projects/ralvarez-ai/ralvaskills worktree add /home/ralvarezdev/Dev/active/projects/ralvarez-ai/ralvaskills.wt/skills -b est/skills. The main working tree has uncommitted work from other sessions; do not touch it.
- Do not commit or push. When done, leave the changes in the worktree and report git diff --stat.
- The review contained wrong claims (a missing focus ring, a duplicated H1 name, inflated counts). Before changing code for an item, verify its premise in the browser or with axe (Playwright is in /home/ralvarezdev/Dev/active/projects/ralvarez-apps/ralvapass/site/node_modules/playwright-core, axe-core in the same node_modules). If the premise is false, correct the backlog item text, say so in your report, and move on.
- Work item by item in priority order (P1 first). Smallest change that meets the acceptance criterion. No refactors beyond the item.
- Follow the frontend skills: WCAG 2.2 AA, visible focus, reduced motion respected, mobile first, four async states, tokens over literals, no templated tells (typed headlines, numbering on non-sequences, tracked all-caps eyebrows).
- Verification for this workstream: task check / the repo gates; TOKEN_COUNTS regenerated. Re-measure what the item measured (axe, LCP, counts) and quote before and after.
- When an item is finished, move its file from docs/backlog/pending/ to docs/backlog/done/ following the repo's convention (look at an existing done file), or tick the checkbox for claude-design. Run the docs linter after docs edits: python3 -I /mnt/secondary/dev-cache/go-mod/go.ralva.dev/ralvaskills/v3@v3.9.1/skills/workflows/docs-architect/scripts/docs_lint.py docs
- Ask before decisions that are the owner's (palette, mark, language policy, anything marked as a decision above). Propose options with a recommendation instead of choosing.
- Final report, at most 200 words: items done (ids), items skipped or found wrong (ids, why), commands run with results, files changed (diff --stat), anything blocked.
```

