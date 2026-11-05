# ralvarez products — UI kit

The shared chrome of the product landing pages (ralvafi, ralvagym, ralvapass, ralvasend, ralvadocket, rsk): header,
section rail, card, button, credit footer, plus the mockup preview bar. Open `index.html`; flip every axis with the bar
or by URL (`?palette=b&accent=plum&corners=sharp&theme=dark`).

| File | What |
|---|---|
| `products.css` | Palettes A teal, B ink and paper (+ accents indigo/blue/plum/ochre/ink, logo-mark follow), C ledger green; soft/sharp corners; the chrome |
| `pv-bar.css`, `pv-bar.js` | The preview bar; copied from the `mockup-architect` skill (ralvaskills), which owns it |
| `index.html` | All of it, wired together |

Palette values are extracted from ralvafi's landing proposal. Palette A dark reuses B's dark surfaces (not in the source).
The hexagon is a placeholder; use the real `FamilyMark` (brand kit `ralvarez-apps` / `ralvarez-ai`, variants sky, sky-lighter, rose).
Not reconciled yet with the ralvarez.dev tokens in `../../colors_and_type.css` (different variable names, different palette).
