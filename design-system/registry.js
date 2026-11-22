/* ============================================================
   Registry — the single manifest the gallery (index.html) and
   scripts/check-registry.py read. Add a card or kit by adding the
   file and ONE line to `items`; nothing else needs editing.

   item.type     card | kit
   item.group    one of `groups`
   item.modules  components/<name>.css modules the item demonstrates
   item.flavours all   = follows every axis (tokens only)
                 theme = follows data-theme (+ palette where it uses tokens)
                 none  = fixed look
   item.status   ready | legacy | pending-marks
   item.h        card iframe height in px (kits render at 1280x800, scaled)

   Keep it JSON-compatible (quoted keys, no trailing commas): a plain script so the gallery also works from file://.
   ============================================================ */
window.DS_REGISTRY = {
  "version": 1,
  "groups": [
    {"id": "foundations", "title": "Foundations", "blurb": "Colour, type, spacing, radii and elevation. They show whichever flavour is active."},
    {"id": "components", "title": "Components", "blurb": "One card per shared module in components/. Tokens only, so every flavour applies."},
    {"id": "explorations", "title": "Explorations", "blurb": "Interaction studies that are not yet a component."},
    {"id": "brand", "title": "Brand", "blurb": "Logos and marks. Pending: the marks are still being finished in the source repos."},
    {"id": "kit-site", "title": "Kit: ralvarez.dev", "blurb": "Full pages. Legacy: inline styles, only partly flavour-aware until converted."},
    {"id": "kit-products", "title": "Kit: products", "blurb": "Family chrome for the product sites. Legacy: has its own palettes and preview bar."}
  ],
  "modules": [
    {"id": "preview", "summary": "Card scaffolding: body.pv, .pv-label, .pv-row, .pv-note"},
    {"id": "button", "summary": "CTA, secondary, nav pill, arrow link"},
    {"id": "badge", "summary": "Hero badge, status chip, version / release / commit tags"},
    {"id": "status", "summary": "Active / wip / archived glyphs"},
    {"id": "input", "summary": "Search and filter fields"},
    {"id": "kbd", "summary": "Key caps and key-hint rows"},
    {"id": "nav", "summary": "Glass top nav with logo, links and CTA"},
    {"id": "tree", "summary": "Grouped file tree with active row and language icons"},
    {"id": "terminal", "summary": "Terminal block, window chrome, prompt and syntax colours"},
    {"id": "card", "summary": "Project card and feature card"},
    {"id": "mesh", "summary": "Mesh gradient background and grid overlay"},
    {"id": "swatch", "summary": "Colour, shadow, radius and spacing demo tiles; swatch.js resolves live hex"},
    {"id": "site-header", "summary": "Landing header: brand, section nav, tools; menu disclosure below 860 px (ui-landing 0.3.0)"},
    {"id": "site-footer", "summary": "Landing footer: family credit, links, fine print, sources disclosure (ui-landing 0.3.0)"},
    {"id": "band", "summary": "Full-bleed band; the inverse tone carries its own status colours (ui-landing 0.3.0)"},
    {"id": "section-rail", "summary": "Tick-per-section rail, labelled on hover or focus, from 1360 px (ui-landing 0.3.0)"},
    {"id": "film", "summary": "Pausable, replayable timeline figure and its play / pause / replay control (ui-landing 0.3.0)"}
  ],
  "items": [
    {"id": "background-mesh", "title": "Mesh gradient background", "group": "foundations", "type": "card", "path": "preview/background-mesh.html", "modules": ["mesh"], "status": "ready", "flavours": "all", "h": 244},
    {"id": "brand-logos-v2", "title": "Logo directions · round 2", "group": "brand", "type": "card", "path": "preview/brand-logos-v2.html", "modules": [], "status": "pending-marks", "flavours": "none", "h": 520},
    {"id": "brand-logos", "title": "Logo directions", "group": "brand", "type": "card", "path": "preview/brand-logos.html", "modules": [], "status": "pending-marks", "flavours": "none", "h": 520},
    {"id": "brand-window-chrome", "title": "Window chrome", "group": "brand", "type": "card", "path": "preview/brand-window-chrome.html", "modules": [], "status": "pending-marks", "flavours": "none", "h": 386},
    {"id": "brand-wordmark", "title": "Brand · 0xRA mark", "group": "brand", "type": "card", "path": "preview/brand-wordmark.html", "modules": [], "status": "pending-marks", "flavours": "none", "h": 405},
    {"id": "breakout-interactions", "title": "Breakout interactions — explore", "group": "explorations", "type": "card", "path": "preview/breakout-interactions.html", "modules": [], "status": "ready", "flavours": "all", "h": 520},
    {"id": "color-accent", "title": "Color · Accents & Status", "group": "foundations", "type": "card", "path": "preview/color-accent.html", "modules": ["swatch"], "status": "ready", "flavours": "all", "h": 347},
    {"id": "color-base", "title": "Color · Tokyo Night base", "group": "foundations", "type": "card", "path": "preview/color-base.html", "modules": ["swatch"], "status": "ready", "flavours": "all", "h": 336},
    {"id": "color-language", "title": "Color · Language tags", "group": "foundations", "type": "card", "path": "preview/color-language.html", "modules": ["swatch"], "status": "ready", "flavours": "all", "h": 225},
    {"id": "palette-magnesio", "title": "Palette · Magnesio (ralvagym)", "group": "foundations", "type": "card", "path": "preview/palette-magnesio.html", "modules": ["swatch"], "status": "ready", "flavours": "none", "h": 520},
    {"id": "palette-edge", "title": "Palette · Edge (repuestos-edge)", "group": "foundations", "type": "card", "path": "preview/palette-edge.html", "modules": ["swatch"], "status": "ready", "flavours": "none", "h": 520},
    {"id": "palette-estate", "title": "Palette · Estate accents", "group": "foundations", "type": "card", "path": "preview/palette-estate.html", "modules": [], "status": "ready", "flavours": "none", "h": 620},
    {"id": "motion-tokens", "title": "Motion · durations and easings", "group": "foundations", "type": "card", "path": "preview/motion-tokens.html", "modules": [], "status": "ready", "flavours": "all", "h": 760},
    {"id": "motion-reduced", "title": "Motion · reduced-motion rule", "group": "foundations", "type": "card", "path": "preview/motion-reduced.html", "modules": [], "status": "ready", "flavours": "all", "h": 640},
    {"id": "style-calm", "title": "Style · Calm (ralvafi)", "group": "foundations", "type": "card", "path": "preview/style-calm.html", "modules": ["swatch"], "status": "ready", "flavours": "none", "h": 240},
    {"id": "comp-badges", "title": "Badges & pills", "group": "components", "type": "card", "path": "preview/comp-badges.html", "modules": ["badge"], "status": "ready", "flavours": "all", "h": 248},
    {"id": "comp-buttons", "title": "Buttons", "group": "components", "type": "card", "path": "preview/comp-buttons.html", "modules": ["button"], "status": "ready", "flavours": "all", "h": 167},
    {"id": "comp-feature", "title": "Feature card", "group": "components", "type": "card", "path": "preview/comp-feature.html", "modules": ["card"], "status": "ready", "flavours": "all", "h": 263},
    {"id": "comp-input", "title": "Input field", "group": "components", "type": "card", "path": "preview/comp-input.html", "modules": ["input"], "status": "ready", "flavours": "all", "h": 218},
    {"id": "comp-kbd", "title": "Keybindings", "group": "components", "type": "card", "path": "preview/comp-kbd.html", "modules": ["kbd"], "status": "ready", "flavours": "all", "h": 216},
    {"id": "comp-nav", "title": "Nav", "group": "components", "type": "card", "path": "preview/comp-nav.html", "modules": ["nav", "mesh"], "status": "ready", "flavours": "all", "h": 184},
    {"id": "comp-project-card", "title": "Project card", "group": "components", "type": "card", "path": "preview/comp-project-card.html", "modules": ["card"], "status": "ready", "flavours": "all", "h": 331},
    {"id": "comp-site-header", "title": "Site header", "group": "components", "type": "card", "path": "preview/comp-site-header.html", "modules": ["site-header"], "status": "ready", "flavours": "all", "h": 760},
    {"id": "comp-site-footer", "title": "Site footer", "group": "components", "type": "card", "path": "preview/comp-site-footer.html", "modules": ["site-footer"], "status": "ready", "flavours": "all", "h": 480},
    {"id": "comp-band", "title": "Band", "group": "components", "type": "card", "path": "preview/comp-band.html", "modules": ["band"], "status": "ready", "flavours": "all", "h": 500},
    {"id": "comp-section-rail", "title": "Section rail", "group": "components", "type": "card", "path": "preview/comp-section-rail.html", "modules": ["section-rail"], "status": "ready", "flavours": "all", "h": 720},
    {"id": "comp-film", "title": "Film and its control", "group": "components", "type": "card", "path": "preview/comp-film.html", "modules": ["film"], "status": "ready", "flavours": "all", "h": 540},
    {"id": "comp-status", "title": "Status indicators", "group": "components", "type": "card", "path": "preview/comp-status.html", "modules": ["status"], "status": "ready", "flavours": "all", "h": 160},
    {"id": "comp-terminal", "title": "Terminal block", "group": "components", "type": "card", "path": "preview/comp-terminal.html", "modules": ["terminal"], "status": "ready", "flavours": "all", "h": 332},
    {"id": "comp-tree", "title": "File tree", "group": "components", "type": "card", "path": "preview/comp-tree.html", "modules": ["tree"], "status": "ready", "flavours": "all", "h": 297},
    {"id": "elevation", "title": "Elevation & shadows", "group": "foundations", "type": "card", "path": "preview/elevation.html", "modules": ["swatch"], "status": "ready", "flavours": "all", "h": 398},
    {"id": "spacing-radii", "title": "Spacing & radii", "group": "foundations", "type": "card", "path": "preview/spacing-radii.html", "modules": ["swatch"], "status": "ready", "flavours": "all", "h": 485},
    {"id": "type-body", "title": "Type · Body", "group": "foundations", "type": "card", "path": "preview/type-body.html", "modules": [], "status": "ready", "flavours": "all", "h": 385},
    {"id": "type-display", "title": "Type · Display name", "group": "foundations", "type": "card", "path": "preview/type-display.html", "modules": [], "status": "ready", "flavours": "all", "h": 238},
    {"id": "type-headings", "title": "Type · Heading scale", "group": "foundations", "type": "card", "path": "preview/type-headings.html", "modules": [], "status": "ready", "flavours": "all", "h": 331},
    {"id": "type-mono", "title": "Type · Mono uses", "group": "foundations", "type": "card", "path": "preview/type-mono.html", "modules": [], "status": "ready", "flavours": "all", "h": 178},
    {"id": "site-casestudy", "title": "ralvarez.dev — rsk case study", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/CaseStudy.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-landing", "title": "ralvarez.dev — Landing", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/Landing.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-notfound", "title": "ralvarez.dev — 404", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/NotFound.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-resume", "title": "Ramón Álvarez — résumé", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/Resume.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-sidebar", "title": "ralvarez.dev — Writing / Sidebar", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/Sidebar.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-socialcard", "title": "ralvarez.dev — social card", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/SocialCard.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-tui", "title": "ralvarez.dev — Now / TUI", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/TUI.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-terminal", "title": "ralvarez.dev — About / Terminal", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/Terminal.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-vscode", "title": "ralvarez.dev — Projects / VS Code", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/VSCode.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "site-index", "title": "ralvarez.dev — UI Kit overview", "group": "kit-site", "type": "kit", "path": "ui_kits/ralvarez.dev/index.html", "modules": [], "status": "legacy", "flavours": "theme", "h": 800},
    {"id": "products-chrome", "title": "ralvarez products — family chrome", "group": "kit-products", "type": "kit", "path": "ui_kits/ralvarez-products/index.html", "modules": [], "status": "legacy", "flavours": "none", "h": 800}
  ]
};
