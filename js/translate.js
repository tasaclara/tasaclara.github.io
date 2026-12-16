/* Traductor de pantalla: cambia al idioma elegido todo texto visible que esté en el
 * diccionario js/i18n-ui.js (o que coincida con un patrón), y lo devuelve al español al volver.
 * Recuerda el texto original de cada nodo para que el audio pueda buscar la grabación correcta. */
(function (TC) {
  var UI = TC.i18nUI || { rows: {}, patterns: [] };
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  var orig = new WeakMap();   /* nodo de texto -> { es: original, set: lo que pusimos } */

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function tr(es, lang) {
    if (lang === 'es' || !es) return null;
    var r = UI.rows[es];
    if (r && r[lang]) return r[lang];
    for (var i = 0; i < UI.patterns.length; i++) {
      var m = es.match(UI.patterns[i][0]);
      if (m && UI.patterns[i][1][lang]) {
        return UI.patterns[i][1][lang].replace(/\$(\d)/g, function (_, n) {
          var part = m[+n] || ''; var t = UI.rows[part]; return t && t[lang] ? t[lang] : part;
        });
      }
    }
    return null;
  }
  function textNode(n, lang) {
    var rec = orig.get(n), cur = n.nodeValue;
    if (!rec || cur !== rec.set) { rec = { es: cur, set: cur }; orig.set(n, rec); }   /* la app cambió el texto: nuevo original */
    var es = norm(rec.es);
    if (!es || !/[a-záéíóúñ]/i.test(es)) return;
    var out = rec.es;
    if (lang !== 'es') { var t = tr(es, lang); if (t) { var ws = rec.es.match(/^(\s*)[\s\S]*?(\s*)$/); out = ws[1] + t + ws[2]; } }
    if (out !== cur) { n.nodeValue = out; }
    rec.set = n.nodeValue;
  }
  function attrs(el, lang) {
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var key = 'data-es-' + a, cur = el.getAttribute(a), es = el.getAttribute(key), set = el.getAttribute('data-set-' + a);
      if (es == null || cur !== set) { es = cur; el.setAttribute(key, es); }
      var t = lang === 'es' ? es : (tr(norm(es), lang) || es);
      if (t !== cur) el.setAttribute(a, t);
      el.setAttribute('data-set-' + a, t);
    });
  }
  function run(rootEl) {
    var lang = TC.i18n.get(); rootEl = rootEl || document.body;
    if (rootEl.nodeType === 3) { textNode(rootEl, lang); return; }
    if (rootEl.nodeType !== 1 || /^(SCRIPT|STYLE)$/.test(rootEl.tagName) || rootEl.id === 'lang') return;
    var w = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentElement; return p && !/^(SCRIPT|STYLE)$/.test(p.tagName) && !p.closest('#lang,[data-no-tr]') ? 1 : 2; }
    });
    var n; while ((n = w.nextNode())) textNode(n, lang);
    attrs(rootEl, lang);
    Array.prototype.forEach.call(rootEl.querySelectorAll('[placeholder],[aria-label],[title]'), function (el) { attrs(el, lang); });
  }
  /* Texto original en español de un elemento (para buscar su grabación) */
  function esText(el) {
    var parts = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { var r = orig.get(n); parts.push(TC.i18n.toEs(norm(r ? r.es : n.nodeValue))); }
    return norm(parts.join(' '));
  }

  var busy = false;
  var mo = new MutationObserver(function (list) {
    if (busy || TC.i18n.get() === 'es') return;
    busy = true;
    list.forEach(function (m) {
      if (m.type === 'characterData') textNode(m.target, TC.i18n.get());
      else Array.prototype.forEach.call(m.addedNodes, function (x) { run(x); });
    });
    mo.takeRecords(); busy = false;
  });
  function start() { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); run(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  TC.i18n.on(function () { busy = true; run(); mo.takeRecords(); busy = false; });

  TC.translate = { run: run, tr: tr, esText: esText, norm: norm };
})(window.TC);
