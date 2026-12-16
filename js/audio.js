/* Audio: con el botón "Escuchar" activo, cada opción que tocas (o señalas con el mouse o el teclado)
 * se lee en voz alta en el idioma elegido.
 * 1) Si hay una grabación de un hablante nativo en audio/<idioma>/<id>.mp3 (listada en audio/manifest.json), se usa esa.
 * 2) Si no, se usa la voz del navegador. Casi ningún navegador trae voces en aymara, quechua o guaraní:
 *    en ese caso una voz en español lee el texto traducido (sirve de guía, pero no reemplaza la grabación).
 * El id de cada frase sale del texto original en español: ver TC.audio.id y audio/frases.csv. */
(function (TC) {
  var KEY = ((TC.config && TC.config.storagePrefix) || 'tc_') + 'audio';
  var on = false, manifest = {}, current = null, hoverT = null, lastKeyTab = false;
  try { on = localStorage.getItem(KEY) === '1'; } catch (e) { /* modo privado */ }
  var VOICE = { es: 'es', ay: 'ay', qu: 'qu', gn: 'gn' };

  function slug(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 4).join('-') || 'x';
  }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  function id(es) { es = TC.translate.norm(es); return slug(es) + '-' + hash(es); }

  fetch('audio/manifest.json').then(function (r) { return r.ok ? r.json() : {}; }).then(function (m) { manifest = m || {}; }).catch(function () {});

  function stop() {
    if (current) { try { current.pause(); } catch (e) { /* ya parado */ } current = null; }
    if (window.speechSynthesis) speechSynthesis.cancel();
  }
  function tts(text, lang) {
    if (!window.speechSynthesis || !text) return;
    var u = new SpeechSynthesisUtterance(text), vs = speechSynthesis.getVoices(), want = VOICE[lang] || 'es';
    var v = vs.filter(function (x) { return x.lang.toLowerCase().indexOf(want) === 0; })[0] ||
      vs.filter(function (x) { return /^es[-_](BO|PE|419|MX|US|AR)/i.test(x.lang); })[0] ||
      vs.filter(function (x) { return /^es/i.test(x.lang); })[0];
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-BO';
    u.rate = 0.92;
    speechSynthesis.speak(u);
  }
  /* es: texto original en español (para la grabación); shown: lo que se ve en pantalla */
  function play(es, shown) {
    var lang = TC.i18n.get(); stop();
    var file = manifest[lang] && manifest[lang][id(es)];
    if (file) {
      current = new Audio(file);
      current.play().catch(function () { tts(shown, lang); });
      return;
    }
    tts(shown, lang);
  }
  function labelOf(el) {
    if (el.tagName === 'SELECT') {
      var o = el.options[el.selectedIndex], lab = el.closest('.field, label');
      var head = lab && lab.querySelector('.lbl, span'); return [head, o];
    }
    return [el];
  }
  function speakEl(el) {
    var parts = labelOf(el).filter(Boolean);
    var es = parts.map(function (p) { return (p.getAttribute && p.getAttribute('data-es-aria-label')) || TC.translate.esText(p); }).join('. ');
    var shown = parts.map(function (p) { return (p.getAttribute && p.getAttribute('aria-label')) || p.innerText || p.textContent || ''; }).join('. ');
    shown = TC.translate.norm(shown.replace(/[↗→←]/g, ''));
    es = es.replace(/[↗→←]/g, '').trim();
    if (shown) play(es, shown);
  }
  function say(es) { var shown = TC.translate.tr(es, TC.i18n.get()) || es; play(es, shown); }

  var PICK = 'a, button, [role="tab"], [role="radio"], .chip, summary, input, select';
  var READ = 'h1, h2, h3, h4, p, li, dt, dd, th, td, small, figcaption';
  document.addEventListener('click', function (e) {
    if (!on) return;
    var el = e.target.closest(PICK) || e.target.closest(READ);
    if (!el || el.closest('#audio-btn') || el.tagName === 'SELECT') return;   /* el select se lee al cambiar */
    speakEl(el);
  }, true);
  document.addEventListener('change', function (e) { if (on && e.target.tagName === 'SELECT') speakEl(e.target); }, true);
  document.addEventListener('keydown', function (e) { lastKeyTab = e.key === 'Tab'; }, true);
  document.addEventListener('focusin', function (e) {
    if (!on || !lastKeyTab) return; var el = e.target.closest(PICK); if (el && !el.closest('#audio-btn')) speakEl(el);
  });
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mouseover', function (e) {
      if (!on) return; var el = e.target.closest(PICK); clearTimeout(hoverT);
      if (el && !el.closest('#audio-btn')) hoverT = setTimeout(function () { speakEl(el); }, 450);
    });
  }
  /* Al cambiar de página se lee el título */
  window.addEventListener('hashchange', function () { if (on) setTimeout(function () { var h = document.querySelector('main h1'); if (h) speakEl(h); }, 300); });

  function paint() {
    var b = document.getElementById('audio-btn'); if (!b) return;
    b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.classList.toggle('on', on);
  }
  function set(v) {
    on = !!v; try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* modo privado */ }
    paint(); stop();
    say(on ? 'Audio activado. Toca cualquier opción para escucharla.' : 'Audio desactivado.');
  }
  function init() {
    var b = document.getElementById('audio-btn'); if (!b) return;
    b.addEventListener('click', function () { set(!on); });
    paint();
    if (window.speechSynthesis) speechSynthesis.getVoices();   /* precarga la lista de voces */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  TC.audio = { id: id, say: say, speakEl: speakEl, isOn: function () { return on; }, set: set,
    voices: function () { return window.speechSynthesis ? speechSynthesis.getVoices().map(function (v) { return v.lang; }) : []; } };
})(window.TC);
