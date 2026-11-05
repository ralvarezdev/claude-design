/* ============================================================
   ralvarez.dev — Theme toggle (light / dark)
   A single sun-moon button. Sticks to bottom-right.
   Persists via localStorage. No font picker; no palette grid.
   ============================================================ */
(function () {
  'use strict';

  const KEY = 'ralvarez-theme';

  // Apply BEFORE paint (script lives in <head>)
  function apply(theme){
    const html = document.documentElement;
    if (theme === 'light') html.setAttribute('data-theme', 'light');
    else html.removeAttribute('data-theme');
  }
  let cur = localStorage.getItem(KEY) || 'dark';
  apply(cur);

  function inject(){
    if (document.getElementById('ralvarez-theme-toggle')) return;

    const css = `
      #ralvarez-theme-toggle{
        position:fixed;bottom:18px;right:18px;z-index:9999;
        font-family:var(--font-mono,ui-monospace,monospace);
      }
      #ralvarez-theme-toggle .btn{
        display:inline-flex;align-items:center;gap:8px;
        background:rgba(8,11,24,.85);
        backdrop-filter:blur(12px);
        border:1px solid var(--border,#181d35);
        border-radius:20px;
        padding:7px 12px 7px 8px;
        cursor:pointer;color:var(--fg-muted,#8892c8);
        font:inherit;font-size:11px;
        letter-spacing:.04em;
        transition:border-color .15s,color .15s,background .15s;
      }
      #ralvarez-theme-toggle .btn:hover{
        border-color:var(--ac,#7aa2f7);
        color:var(--fg,#dce6ff);
      }
      html[data-theme="light"] #ralvarez-theme-toggle .btn{
        background:rgba(255,255,255,.85);
      }
      #ralvarez-theme-toggle .ico{
        position:relative;width:22px;height:22px;border-radius:50%;
        background:var(--bg-s3,#14182a);
        border:1px solid var(--border,#181d35);
        display:inline-flex;align-items:center;justify-content:center;
        overflow:hidden;
      }
      #ralvarez-theme-toggle .ico::before{
        content:'';position:absolute;width:14px;height:14px;border-radius:50%;
        background:var(--ac-3,#7dcfff);
        transition:transform .35s cubic-bezier(.4,0,.2,1),box-shadow .25s;
        box-shadow:inset -4px -3px 0 0 var(--bg,#04050d);
      }
      html[data-theme="light"] #ralvarez-theme-toggle .ico::before{
        background:var(--warn,#8f5e15);
        box-shadow:inset 0 0 0 0 transparent, 0 0 6px rgba(143,94,21,.4);
        transform:scale(.78);
      }
      #ralvarez-theme-toggle .label{font-weight:500;letter-spacing:.06em;text-transform:uppercase;font-size:10px;}
      #ralvarez-theme-toggle .label::after{content:"dark";}
      html[data-theme="light"] #ralvarez-theme-toggle .label::after{content:"light";}
      @media (max-width:480px){#ralvarez-theme-toggle{bottom:12px;right:12px;}}
    `;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.id = 'ralvarez-theme-toggle';
    const btn = document.createElement('button');
    btn.className = 'btn';
    btn.setAttribute('aria-label', 'Toggle light / dark theme');
    btn.innerHTML = `<span class="ico"></span><span class="label"></span>`;
    btn.addEventListener('click', () => {
      cur = (cur === 'light') ? 'dark' : 'light';
      localStorage.setItem(KEY, cur);
      apply(cur);
    });
    wrap.appendChild(btn);
    document.body.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();
