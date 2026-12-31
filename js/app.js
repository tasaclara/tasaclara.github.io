/* Arranque: enrutador por hash, cabecera, barra de comparación y
 * aviso de registro una sola vez, nunca en la primera visita. */
(function (TC) {
  var ui = TC.ui, S = TC.store;
  var main = ui.$('#main'), lastRoute = null;

  function route() {
    var h = (location.hash || '#inicio').slice(1) || 'inicio';
    var changedPage = h !== lastRoute; lastRoute = h;
    ui.$$('[data-nav]').forEach(function (a) {
      var on = a.dataset.nav === h || (a.dataset.nav === 'educacion' && h.indexOf('edu-') === 0) || (a.dataset.nav === 'inicio' && (h.indexOf('cat-') === 0 || h === 'productivos'));
      a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (h === 'productivos') { TC.pendingScroll = 'productivos'; TC.views.search(main, 'prestamos-personales'); }
    else if (h.indexOf('cat-') === 0) TC.views.search(main, h.slice(4));
    else if (h === 'comparar') TC.views.compare(main);
    else if (h === 'alertas') TC.views.alerts(main);
    else if (h === 'educacion') TC.views.education(main);
    else if (h.indexOf('edu-') === 0) TC.views.education(main, h.slice(4));
    else if (h === 'bonos') TC.views.bonds(main);
    else if (h === 'invertir') TC.views.invest(main);
    else TC.views.home(main);
    if (changedPage) { window.scrollTo(0, 0); main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter'); clearTimeout(route.t); route.t = setTimeout(function () { main.classList.remove('enter'); }, 900); }
    TC.compare.tray(); header();
  }

  function header() {
    var s = S.get();
    var n = s.compare.ids.length, unread = s.notifications.filter(function (x) { return !x.read; }).length;
    ui.$$('[data-badge="cmp"]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    ui.$$('[data-badge="al"]').forEach(function (b) { b.textContent = unread; b.hidden = !unread; });
    var acc = ui.$('#acct');
    if (s.user) { acc.textContent = s.user.email.split('@')[0]; acc.title = s.user.email; acc.className = 'btn soft acct'; acc.onclick = function () { location.hash = 'alertas'; }; }
    else { acc.textContent = TC.t('account'); acc.title = ''; acc.className = 'btn cta acct'; acc.onclick = function () { TC.account.open({ cat: currentCat() }); }; }
  }
  function currentCat() { var h = location.hash.slice(1); return h.indexOf('cat-') === 0 ? h.slice(4) : null; }

  /* Re-pinta piezas ligeras al cambiar el estado (sin volver a pedir datos) */
  S.on(function () {
    header(); TC.compare.tray();
    if ((location.hash.indexOf('#cat-') === 0 || location.hash === '#productivos') && TC.search.rerender) TC.search.rerender();
  });

  /* Selector de idioma (arriba a la izquierda) */
  var langSel = ui.$('#lang');
  langSel.innerHTML = TC.i18n.langs.map(function (l) { return '<option value="' + l.id + '">' + l.name + (l.draft ? ' (borrador)' : '') + '</option>'; }).join('');
  langSel.value = TC.i18n.get();
  function langCode() { ui.$('#lang-code').textContent = TC.i18n.info().short; }
  langCode();
  langSel.onchange = function () { TC.i18n.set(langSel.value); langCode(); };
  TC.i18n.apply();
  TC.i18n.on(function () { var y = window.scrollY; route(); window.scrollTo(0, y); });

  ui.$('#fx').textContent = 'Bs. ' + String(TC.config.exchangeRate).replace('.', ',');
  ui.$('#src-week').textContent = TC.data.live.rates.week;
  ui.$('#src-link').href = TC.data.live.rates.page;
  (function () { // estado de los datos: fecha de vigencia, última revisión y fallas
    var f = TC.freshness(), el = ui.$('#data-status');
    el.textContent = f.text + (f.notes.length ? ' ' + f.notes.join(' ') : '');
    el.className = 'fine data-status ' + f.level;
  })();
  if (TC.isDemo()) document.documentElement.classList.add('is-demo');
  ui.$$('[data-pol]').forEach(function (b) { b.onclick = function () { TC.account.policy(b.dataset.pol); }; });

  TC.api.entities().then(function (ents) {
    TC.entitiesById = {}; ents.forEach(function (e) { TC.entitiesById[e.id] = e; });
    window.addEventListener('hashchange', route);
    route();
    TC.api.products().then(function () { TC.compare.tray(); });
    TC.alerts.check().then(function (n) { if (n) { header(); ui.toast(n + ' novedad(es) en tus alertas', { label: 'Ver', fn: function () { location.hash = 'alertas'; } }); } });
    /* Pedimos el correo UNA sola vez, a quien vuelve al menos un día después de su primera visita */
    if (!S.get().firstVisitAt) S.set({ firstVisitAt: new Date().toISOString() });
    var returning = Date.now() - new Date(S.get().firstVisitAt).getTime() >= 864e5;
    if (returning && !S.get().user && !S.get().authPromptSeen) setTimeout(function () { if (!ui.$('.modal-wrap')) TC.account.open({ cat: currentCat() }); }, 900);
  }).catch(function () {
    main.innerHTML = '<div class="wrap band"><h1>No pudimos cargar los datos</h1><p>Revisa la URL de la API en js/config.js.</p></div>';
  });
})(window.TC);
