/* ============================================================
   ralvarez design system — flavour picker.

   Drives the six independent axes by setting data-* attributes on
   <html>: palette · theme · style · accent · density · roles.
   Defaults remove their attribute, so a default page stays clean.

   Load in <head> (it applies before first paint, then injects UI on
   DOMContentLoaded):
     <script src="../../theme-picker.js"></script>
     <script src="…/theme-picker.js" data-ui="none"></script>   state only, no UI

   State:   localStorage 'ralvarez-flavour' (JSON). Legacy 'ralvarez-theme'
            (dark|light) is still read and written.
   URL:     ?palette=ink&theme=light&style=sharp&accent=rose&density=compact
            &roles=finance&preset=ralvafi&picker=0   (overrides storage; for screenshots)
   Frame:   a parent can drive the page with postMessage({type:'ralvarez-theme', state:{…}}).
   API:     window.RalvarezTheme.get() / .set({palette:'ink'}) / .preset('ralvafi')
            / .reset() / .options. Fires 'ralvarez-theme-change' on document.
   ============================================================ */
(function () {
  'use strict';

  const KEY = 'ralvarez-flavour';
  const LEGACY_KEY = 'ralvarez-theme';

  // value → label. The first entry of each axis is its default (attribute removed).
  const OPTIONS = {
    palette: { 'tokyo-night': 'tokyo night', teal: 'teal', ink: 'ink', graphite: 'graphite', zinc: 'zinc', magnesio: 'magnesio', edge: 'edge' },
    theme:   { dark: 'dark', light: 'light' },
    style:   { site: 'site', soft: 'soft', sharp: 'sharp', calm: 'calm' },
    accent:  { none: 'palette', rose: 'rose', sky: 'sky', 'sky-lighter': 'sky lighter' },
    density: { comfortable: 'comfortable', compact: 'compact' },
    roles:   { none: 'none', finance: 'finance', delivery: 'delivery' },
  };
  const AXES = Object.keys(OPTIONS);
  const DEFAULTS = Object.fromEntries(AXES.map(a => [a, Object.keys(OPTIONS[a])[0]]));

  // App flavours: the combination each product ships with.
  const PRESETS = {
    'ralvarez.dev': { palette: 'tokyo-night', style: 'site',  density: 'comfortable', roles: 'none' },
    'kit':          { palette: 'teal',        style: 'soft',  density: 'comfortable', roles: 'none' },
    'ralvafi':      { palette: 'ink',         style: 'sharp', density: 'comfortable', roles: 'finance' },
    'ralvapass':    { palette: 'graphite',    style: 'sharp', density: 'compact',     roles: 'none' },
    'ralvasend':    { palette: 'zinc',        style: 'sharp', density: 'compact',     roles: 'delivery' },
    'ralvadocket':  { palette: 'teal',        style: 'sharp', density: 'comfortable', roles: 'none' },
    'ralvagym':     { palette: 'magnesio',    style: 'sharp', density: 'comfortable', roles: 'none' },
    'edge':         { palette: 'edge',        style: 'site',  density: 'comfortable', roles: 'none' },
  };

  const html = document.documentElement;
  const script = document.currentScript;
  const uiOff = (script && script.dataset.ui === 'none') || /[?&]picker=0\b/.test(location.search);

  function clean(partial) {
    const out = {};
    for (const a of AXES) if (partial && partial[a] in OPTIONS[a]) out[a] = partial[a];
    return out;
  }
  function load() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { /* ignore */ }
    const legacy = localStorage.getItem(LEGACY_KEY);
    const q = new URLSearchParams(location.search);
    const fromQuery = clean(Object.fromEntries(AXES.map(a => [a, q.get(a)])));
    const preset = PRESETS[q.get('preset')] || {};
    return Object.assign({}, DEFAULTS, legacy ? { theme: legacy } : {}, clean(saved), preset, fromQuery);
  }

  let state = clean(load());
  state = Object.assign({}, DEFAULTS, state);

  function apply() {
    for (const a of AXES) {
      if (state[a] === DEFAULTS[a]) html.removeAttribute('data-' + a);
      else html.setAttribute('data-' + a, state[a]);
    }
  }
  function persist() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      localStorage.setItem(LEGACY_KEY, state.theme);
    } catch (e) { /* storage unavailable */ }
  }
  function update(partial, opts) {
    state = Object.assign({}, state, clean(partial));
    apply();
    if (!(opts && opts.silent)) persist();
    document.dispatchEvent(new CustomEvent('ralvarez-theme-change', { detail: Object.assign({}, state) }));
    render();
  }

  apply(); // before paint

  // A parent frame (the gallery) can drive this page: window.postMessage({type:'ralvarez-theme', state:{palette:'ink'}}).
  // Values are filtered through clean(), so only known option values are ever applied; not persisted.
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (d && d.type === 'ralvarez-theme' && d.state) update(d.state, { silent: true });
  });

  window.RalvarezTheme = {
    options: OPTIONS,
    presets: PRESETS,
    get: () => Object.assign({}, state),
    set: (p) => update(p),
    preset: (name) => PRESETS[name] && update(Object.assign({ accent: 'none' }, PRESETS[name])),
    reset: () => update(DEFAULTS),
  };

  // ---------------------------------------------------------------- UI
  let root, panel;

  const CSS = `
    #rd-flavour{position:fixed;bottom:18px;right:18px;z-index:9999;display:flex;flex-direction:column;align-items:flex-end;gap:8px;
      font-family:var(--font-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.04em;color:var(--color-muted,#8892c8)}
    #rd-flavour .rd-bar{display:flex;gap:6px}
    #rd-flavour button{font:inherit;color:inherit;cursor:pointer;background:color-mix(in srgb,var(--color-card,#080b18) 88%,transparent);
      backdrop-filter:blur(12px);border:1px solid var(--color-border,#181d35);border-radius:var(--radius-pill,20px);padding:7px 12px;
      transition:border-color .15s,color .15s,background .15s}
    #rd-flavour button:hover{border-color:var(--color-accent,#7aa2f7);color:var(--color-text,#dce6ff)}
    #rd-flavour button:focus-visible{outline:2px solid var(--color-focus,var(--color-accent,#7aa2f7));outline-offset:2px}
    #rd-flavour .rd-panel{width:290px;max-height:min(70vh,560px);overflow:auto;padding:12px;border-radius:var(--radius-lg,12px);
      background:color-mix(in srgb,var(--color-card,#080b18) 96%,transparent);backdrop-filter:blur(16px);
      border:1px solid var(--color-border,#181d35);box-shadow:var(--shadow-panel,0 8px 32px rgba(0,0,0,.5))}
    #rd-flavour .rd-panel[hidden]{display:none}
    #rd-flavour h4{margin:10px 0 6px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.12em;color:var(--color-faint,#3a3f62)}
    #rd-flavour h4:first-child{margin-top:0}
    #rd-flavour .rd-row{display:flex;flex-wrap:wrap;gap:4px}
    #rd-flavour .rd-row button{padding:4px 9px;border-radius:var(--radius-sm,6px);font-size:11px}
    #rd-flavour .rd-row button[aria-pressed="true"]{color:var(--color-text,#dce6ff);border-color:var(--color-accent,#7aa2f7);
      background:var(--color-accent-tint,rgba(122,162,247,.14))}
    #rd-flavour .rd-reset{margin-top:12px;width:100%}
    @media (max-width:480px){#rd-flavour{bottom:12px;right:12px}#rd-flavour .rd-panel{width:min(290px,calc(100vw - 24px))}}
  `;

  function group(title, axis, values, current, onPick) {
    const wrap = document.createDocumentFragment();
    const h = document.createElement('h4'); h.textContent = title; wrap.appendChild(h);
    const row = document.createElement('div'); row.className = 'rd-row'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', title);
    for (const [value, label] of Object.entries(values)) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label;
      b.setAttribute('aria-pressed', String(current === value));
      b.addEventListener('click', () => onPick(value));
      row.appendChild(b);
    }
    wrap.appendChild(row);
    return wrap;
  }

  function render() {
    if (!panel) return;
    const open = !panel.hidden;
    panel.replaceChildren();
    const presetLabels = Object.fromEntries(Object.keys(PRESETS).map(k => [k, k]));
    const matching = Object.keys(PRESETS).find(k => AXES.every(a => !(a in PRESETS[k]) || PRESETS[k][a] === state[a]));
    panel.appendChild(group('preset', 'preset', presetLabels, matching, (v) => update(Object.assign({ accent: 'none' }, PRESETS[v]))));
    for (const axis of ['palette', 'theme', 'style', 'accent', 'density', 'roles']) {
      panel.appendChild(group(axis, axis, OPTIONS[axis], state[axis], (v) => update({ [axis]: v })));
    }
    const reset = document.createElement('button');
    reset.type = 'button'; reset.className = 'rd-reset'; reset.textContent = 'reset to defaults';
    reset.addEventListener('click', () => update(DEFAULTS));
    panel.appendChild(reset);
    panel.hidden = !open;
    const toggle = root.querySelector('.rd-mode');
    if (toggle) toggle.textContent = state.theme;
  }

  function inject() {
    if (uiOff || document.getElementById('rd-flavour')) return;
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    root = document.createElement('div'); root.id = 'rd-flavour';
    panel = document.createElement('div'); panel.className = 'rd-panel'; panel.hidden = true;
    panel.id = 'rd-flavour-panel';
    const bar = document.createElement('div'); bar.className = 'rd-bar';

    const mode = document.createElement('button');
    mode.type = 'button'; mode.className = 'rd-mode';
    mode.setAttribute('aria-label', 'Toggle light / dark theme');
    mode.addEventListener('click', () => update({ theme: state.theme === 'light' ? 'dark' : 'light' }));

    const flav = document.createElement('button');
    flav.type = 'button'; flav.textContent = 'flavour';
    flav.setAttribute('aria-controls', panel.id);
    flav.setAttribute('aria-expanded', 'false');
    flav.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      flav.setAttribute('aria-expanded', String(!panel.hidden));
    });

    bar.append(mode, flav);
    root.append(panel, bar);
    document.body.appendChild(root);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
