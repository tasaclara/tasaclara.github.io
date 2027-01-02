/* Vistas: Inicio, Alertas / Mi cuenta / Historial y Educación financiera. */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui, S = TC.store;

  function catGrid() {
    var sc = TC.data.homeShortcuts || [];
    function tile(href, name, icon, extra) {
      return '<li><a href="' + href + '" class="cat' + (extra || '') + '">' + ui.icon(icon) + '<span>' + esc(name) + '</span></a></li>';
    }
    function short(s) { return tile(s.href, s.name, s.icon, ' alt' + (s.dark ? ' dark' : '')); }
    var h = '';
    TC.data.categories.forEach(function (c) {
      h += tile('#cat-' + c.id, c.name, c.icon);
      sc.filter(function (s) { return s.after === c.id; }).forEach(function (s) { h += short(s); });
    });
    sc.filter(function (s) { return !s.after; }).forEach(function (s) { h += short(s); });
    return '<ul class="cat-grid">' + h + '</ul>';
  }
  function eduPicker(sel) {
    return '<div class="chips scroll" role="tablist">' + TC.data.categories.map(function (c) {
      return '<button role="tab" class="chip ' + (c.id === sel ? 'on' : '') + '" aria-selected="' + (c.id === sel) + '" data-edu="' + c.id + '">' + esc(c.name) + '</button>';
    }).join('') + '</div>';
  }

  TC.views.home = function (main) {
    document.title = TC.config.appName;
    var s = S.get(), eduSel = 'prestamos-personales';
    main.innerHTML =
      '<section class="home-hero band"><div class="wrap">' +
        TC.ui.draftNote() +
        '<h1>' + esc(TC.t('heroTitle')) + '</h1>' +
        '<p class="lead">' + esc(TC.t('heroLead')) + '</p>' +
        catGrid() +
        '<p class="fine center">Tasas oficiales del Banco Central de Bolivia · ' + esc(TC.data.live.rates.week) + ' · Dólar oficial Bs. ' + esc(String(TC.config.exchangeRate).replace('.', ',')) + ' · <a href="' + esc(TC.data.live.rates.page) + '" target="_blank" rel="noopener">ver fuente</a></p>' +
      '</div></section>' +
      '<section class="band steps-band"><div class="wrap steps">' +
        [['1', TC.t('step1'), TC.t('step1d')], ['2', TC.t('step2'), TC.t('step2d')], ['3', TC.t('step3'), TC.t('step3d')]]
          .map(function (x) { return '<div class="step"><b>' + x[0] + '</b><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div>'; }).join('') +
      '</div></section>' +
      '<section class="band more-band"><div class="wrap more">' +
        '<a class="more-card" href="#productivos">' + ui.icon('cash') + '<span><b>' + esc(TC.t('prodTitle')) + '</b><small>Fideicomiso Impulso Productivo al 6 % y 6,5 %, FOCREA, FIREDIN y los nuevos topes de tasa.</small></span></a>' +
        '<a class="more-card" href="#bonos">' + ui.icon('coin') + '<span><b>' + esc(TC.t('bondsTitle')) + '</b><small>Bonos de BMSC y BancoSol en venta en la Bolsa, prospectos de ASFI y bonos del Estado.</small></span></a>' +
        '<a class="more-card dark" href="#invertir">' + ui.icon('compare') + '<span><b>' + esc(TC.t('investLong')) + '</b><small>Web oficial y Facebook de la BBV, y cómo empezar.</small></span></a>' +
      '</div></section>' +
      '<section class="band edu-band"><div class="wrap"><div class="sec-head"><h2>Educación financiera</h2><p>Elige un producto y aprende cómo funciona, en palabras simples.</p></div>' +
        eduPicker(eduSel) + '<div id="home-edu">' + ui.eduBox(eduSel, true) + '</div></div></section>' +
      (s.history.length ? '<section class="band"><div class="wrap"><div class="sec-head"><h2>Retoma tus búsquedas</h2></div><ul class="hist">' +
        s.history.slice(0, 4).map(histItem).join('') + '</ul></div></section>' : '');
    ui.$$('[data-edu]', main).forEach(function (b) {
      b.onclick = function () {
        ui.$$('[data-edu]', main).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
        ui.$('#home-edu').innerHTML = ui.eduBox(b.dataset.edu, true);
      };
    });
    bindHist(main);
  };

  function histItem(h) {
    return '<li><span class="h-type">' + esc(h.type) + '</span><span class="h-label">' + esc(h.label) + '</span><span class="h-date">' + esc(u.dateTime(h.at)) + '</span>' +
      '<button class="link" data-rep="' + esc(h.id) + '">Repetir</button></li>';
  }
  function bindHist(root) {
    ui.$$('[data-rep]', root).forEach(function (b) {
      b.onclick = function () {
        var h = S.get().history.filter(function (x) { return x.id === b.dataset.rep; })[0]; if (!h) return;
        S.update(function (s) { s.lastParams[h.cat] = h.params; if (h.ids) s.compare = { cat: h.cat, ids: h.ids.slice() }; });
        location.hash = h.ids ? 'comparar' : 'cat-' + h.cat;
      };
    });
  }

  /* La web no puede dar de baja en MailerLite: se pide por correo, con el mensaje ya escrito */
  function mailLink(email) {
    var to = TC.account.mail;
    return '<a class="link" href="mailto:' + to + '?subject=' + encodeURIComponent('Eliminar mi correo de TasaClara') +
      '&amp;body=' + encodeURIComponent('Por favor, eliminen este correo de la lista de alertas: ' + email) + '">' + to + '</a>';
  }

  TC.views.alerts = function (main) {
    document.title = 'Alertas · ' + TC.config.appName;
    var s = S.get(), user = s.user;
    S.update(function (st) { st.notifications.forEach(function (n) { n.read = true; }); });
    var acc = user ?
      '<div class="panel"><h2>Mi cuenta</h2><p><b>' + esc(user.email) + '</b></p>' +
        '<p class="muted">Aceptaste la Política de Privacidad y la Política de Uso el ' + esc(u.dateTime(user.acceptedAt)) + '.</p>' +
        '<h3>Dejar de recibir correos</h3><p>Abre cualquier correo de TasaClara y toca “Unsubscribe” (darse de baja), al final del mensaje. Dejar de seguir una categoría aquí cambia lo que ves en esta web, pero no detiene los correos.</p>' +
        '<h3>Borrar tu correo de nuestra lista</h3><p>Escríbenos a ' + mailLink(user.email) + ' desde ese mismo correo y lo eliminamos.</p>' +
        '<div class="row-btns"><button class="btn soft" id="al-out">Cerrar sesión</button><button class="link danger" id="al-del">Borrar mis datos de este dispositivo</button></div></div>'
      : '<div class="panel invite">' + ui.icon('bell', 'big') + '<h2>Activa alertas automáticas</h2><p>Crea tu cuenta con tu correo y te avisaremos cuando cambien las tasas de las categorías que sigues.</p><button class="btn cta" id="al-create">Crear cuenta</button></div>';

    main.innerHTML = '<section class="band"><div class="wrap"><h1>Alertas y mi actividad</h1>' +
      '<div class="al-grid">' + acc +
      '<div class="panel"><h2>Categorías que sigues</h2><p class="muted">Toca para seguir o dejar de seguir.</p><div class="chips wrapchips">' +
        TC.data.categories.map(function (c) { var on = s.interests.indexOf(c.id) > -1; return '<button class="chip ' + (on ? 'on' : '') + '" aria-pressed="' + on + '" data-fol="' + c.id + '">' + esc(c.name) + '</button>'; }).join('') +
      '</div></div></div>' +
      '<div class="panel"><div class="panel-head"><h2>Novedades</h2>' + (TC.isDemo() ? '<button class="btn soft" id="al-sim">Simular un cambio (demo)</button>' : '') + '</div>' +
        '<p class="muted">El actualizador revisa cada día la publicación de tasas del BCB y las webs oficiales de las entidades. Cuando una tasa cambia o aparece un producto nuevo en una categoría que sigues, lo verás aquí' + (TC.api.emailReady() ? ' y te llegará por correo' : '') + '. ' + esc(TC.freshness().text) + '</p>' +
        (TC.freshness().notes.length ? '<p class="data-status ' + TC.freshness().level + '">' + esc(TC.freshness().notes.join(' ')) + '</p>' : '') +
        (s.notifications.length ? '<ul class="notes">' + s.notifications.map(function (n) {
          return '<li><b>' + esc(n.title) + '</b><span>' + esc(n.text) + '</span><small>' + esc(u.dateTime(n.at)) + '</small><a class="link" href="#cat-' + esc(n.cat) + '">Ver</a></li>';
        }).join('') + '</ul>' : '<p class="empty">Aún no hay cambios en las categorías que sigues.</p>') + '</div>' +
      (user && TC.isDemo() ? '<details class="panel"><summary><h2>Correos que se enviarían (' + s.outbox.length + ')</h2></summary><p class="muted">Vista previa de los correos automáticos. Conecta un servicio de envío en el backend para mandarlos de verdad.</p>' +
        (s.outbox.length ? '<ul class="outbox">' + s.outbox.map(function (m) { return '<li><small>Para: ' + esc(m.to) + ' · ' + esc(u.dateTime(m.at)) + '</small><b>' + esc(m.subject) + '</b><pre>' + esc(m.body) + '</pre></li>'; }).join('') + '</ul>' : '<p class="empty">Sin correos todavía.</p>') + '</details>' : '') +
      '<div class="panel"><div class="panel-head"><h2>Historial</h2>' + (s.history.length ? '<button class="link" id="al-hclear">Borrar historial</button>' : '') + '</div>' +
        (s.history.length ? '<ul class="hist">' + s.history.map(histItem).join('') + '</ul>' : '<p class="empty">Tus búsquedas y comparaciones aparecerán aquí.</p>') + '</div>' +
      '</div></section>';

    var re = function () { TC.views.alerts(main); };
    if (ui.$('#al-create')) ui.$('#al-create').onclick = function () { TC.account.open(); };
    if (ui.$('#al-out')) ui.$('#al-out').onclick = function () { S.set({ user: null }); ui.toast('Sesión cerrada'); re(); };
    if (ui.$('#al-del')) ui.$('#al-del').onclick = function () {
      var md = ui.modal('<h2>¿Borrar tus datos de este dispositivo?</h2><p>Se borrarán de este navegador tu correo, categorías seguidas, novedades, búsquedas e historial.</p><p><b>Esto no detiene los correos.</b> Para eso toca “Unsubscribe” (darse de baja) al final de cualquier correo, o escríbenos a ' + mailLink(S.get().user.email) + '.</p><div class="row-btns"><button class="btn soft" id="d-no">Cancelar</button><button class="btn cta" id="d-yes">Borrar</button></div>', { label: 'Borrar mis datos de este dispositivo' });
      ui.$('#d-no', md.el).onclick = md.close;
      ui.$('#d-yes', md.el).onclick = function () { var e = S.get().user.email; TC.api.unsubscribe(e); S.reset(); S.set({ authPromptSeen: true }); md.close(); ui.toast('Datos borrados de este dispositivo'); re(); };
    };
    ui.$$('[data-fol]', main).forEach(function (b) { b.onclick = function () { TC.alerts.follow(b.dataset.fol); re(); }; });
    if (ui.$('#al-sim')) ui.$('#al-sim').onclick = function () {
      TC.alerts.simulate().then(function (n) { ui.toast(n ? n + ' tasa(s) cambiaron' + (S.get().user ? '. Te enviamos un correo (simulado).' : '') : 'Sigue al menos una categoría con tasas para ver cambios'); re(); });
    };
    if (ui.$('#al-hclear')) ui.$('#al-hclear').onclick = function () { S.set({ history: [] }); re(); };
    bindHist(main);
  };

  TC.views.education = function (main, catId) {
    var sel = catId && TC.data.education[catId] ? catId : 'prestamos-personales';
    document.title = 'Educación financiera · ' + TC.config.appName;
    main.innerHTML = '<section class="band"><div class="wrap"><h1>Educación financiera</h1><p class="lead">Lo esencial de cada producto, sin jerga. Elige uno:</p>' +
      eduPicker(sel) + '<div class="edu-page">' + ui.eduBox(sel) +
      '<aside class="panel"><h2>¿Listo para comparar?</h2><p>Aplica lo que aprendiste con tu propio monto.</p><a class="btn cta" href="#cat-' + sel + '">Comparar ' + esc(ui.cat(sel).name) + '</a></aside></div>' +
      '<div class="panel"><div class="panel-head"><h2>Glosario completo</h2><input type="search" id="g-q" placeholder="Buscar término…" aria-label="Buscar término"></div><dl class="gloss cols" id="g-list"></dl></div>' +
      '</div></section>';
    function list(qs) {
      qs = (qs || '').toLowerCase();
      var items = TC.data.glossaryAll.filter(function (g) { return !qs || (g.term + ' ' + g.def).toLowerCase().indexOf(qs) > -1; });
      ui.$('#g-list').innerHTML = items.length ? items.map(function (g) { return '<div><dt>' + esc(g.term) + '</dt><dd>' + esc(g.def) + '</dd></div>'; }).join('') : '<p class="empty">Sin resultados.</p>';
    }
    list(); ui.$('#g-q').oninput = function () { list(this.value); };
    ui.$$('[data-edu]', main).forEach(function (b) { b.onclick = function () { location.hash = 'edu-' + b.dataset.edu; }; });
  };
})(window.TC);
