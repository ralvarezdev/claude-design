/* ============================================================
   swatch.js — live token readouts for foundation preview cards.
   [data-token="--color-bg"]      text = resolved #rrggbb (#rrggbbaa if translucent)
   [data-token-len="--radius-md"] text = resolved px number
   [data-token-raw="--shadow-card"] text = raw token value
   Resolution happens on the element itself, so nested data-palette /
   data-style scopes are honoured. Re-runs on 'ralvarez-theme-change'
   and on window messages of type 'ralvarez-theme'. No dependencies.
   ============================================================ */
(function () {
  'use strict';
  var canvas, ctx;
  function hex2(n) { return ('0' + Math.round(n).toString(16)).slice(-2); }

  function toHex(css) {
    var m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(css);
    var r, g, b, a = 1;
    if (m) {
      r = +m[1]; g = +m[2]; b = +m[3];
      if (m[4] !== undefined) a = /%$/.test(m[4]) ? parseFloat(m[4]) / 100 : +m[4];
    } else {
      // color(srgb …), lab(), oklch() …: let a canvas convert it.
      if (!ctx) { canvas = document.createElement('canvas'); canvas.width = canvas.height = 1; ctx = canvas.getContext('2d', { willReadFrequently: true }); }
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      var d = ctx.getImageData(0, 0, 1, 1).data;
      r = d[0]; g = d[1]; b = d[2];
    }
    return '#' + hex2(r) + hex2(g) + hex2(b) + (a < 1 ? hex2(a * 255) : '');
  }

  function probe(el, prop, token) {
    var p = document.createElement('span');
    p.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;border:0;padding:0;' + prop + ':var(' + token + ')';
    el.appendChild(p);
    var cs = getComputedStyle(p);
    var v = prop === 'color' ? cs.color : cs.width;
    el.removeChild(p);
    return v;
  }

  function run() {
    var i, el, els;
    els = document.querySelectorAll('[data-token]');
    for (i = 0; i < els.length; i++) {
      el = els[i];
      el.textContent = toHex(probe(el, 'color', el.getAttribute('data-token')));
    }
    els = document.querySelectorAll('[data-token-len]');
    for (i = 0; i < els.length; i++) {
      el = els[i];
      el.textContent = String(Math.round(parseFloat(probe(el, 'width', el.getAttribute('data-token-len'))) || 0));
    }
    els = document.querySelectorAll('[data-token-raw]');
    for (i = 0; i < els.length; i++) {
      el = els[i];
      el.textContent = getComputedStyle(el).getPropertyValue(el.getAttribute('data-token-raw')).trim();
    }
  }

  function later() { run(); requestAnimationFrame(run); }

  function start() {
    run();
    document.addEventListener('ralvarez-theme-change', later);
    window.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'ralvarez-theme') { later(); setTimeout(run, 60); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
