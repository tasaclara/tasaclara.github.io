/* Buscador por categoría: filtros con cuadro numérico, resultados,
 * selección para comparar, Descargar PDF y Educación Financiera. */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui, S = TC.store;

  function amountCfg(cat, cur) {
    var a = cat.amount; if (!a) return null;
    if (a.isMoney === false || cur === 'BOB') return a;
    var ex = TC.config.exchangeRate, st = a.step >= 1000 ? 100 : a.step >= 100 ? 10 : 1;
    function r(v) { return Math.max(st, Math.round(v / ex / st) * st); }
    return { label: a.label, min: a.min === 0 ? 0 : r(a.min), max: r(a.max), step: st, def: r(a.def), presets: a.presets.map(r) };
  }
  function defaults(cat) {
    var cur = cat.currencies[0], a = amountCfg(cat, cur);
    return { currency: cur, amount: a ? a.def : null, term: cat.term ? cat.term.def : null, income: null, brand: 'Todas', benefit: 'Todos',
      vehicleType: 'Automóvil', use: 'Particular', dependents: 0, age: 35, destination: 'Sudamérica', entity: 'all', sort: 'best', kind: 'all', network: 'all', green: 'all' };
  }
  TC.search = { defaults: defaults, amountCfg: amountCfg };

  function params(cat) { return Object.assign(defaults(cat), S.get().lastParams[cat.id] || {}); }
  function saveParams(cat, q) { S.update(function (s) { s.lastParams[cat.id] = q; }); }

  function seg(name, opts, val) {
    return '<div class="seg" role="radiogroup">' + opts.map(function (o) {
      var v = o[0], l = o[1];
      return '<button type="button" role="radio" aria-checked="' + (v === val) + '" class="' + (v === val ? 'on' : '') + '" data-seg="' + name + '" data-v="' + esc(v) + '">' + esc(l) + '</button>';
    }).join('') + '</div>';
  }
  function select(id, label, opts, val) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label><select id="' + id + '">' +
      opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>';
  }

  /* En DPF y ahorro la entidad te paga a ti: conviene la tasa más alta.
   * En créditos y tarjetas pagas tú: conviene la más baja. */
  TC.search.paysYou = function (cat) { return ['deposit', 'savings', 'pension'].indexOf(cat.calc) > -1; };

  /* Calcula y ordena resultados */
  TC.search.results = function (cat, q, list) {
    var rows = list.map(function (p) { return { p: p, r: TC.calc.compute(cat, p, q) }; })
      .filter(function (x) { return q.entity === 'all' || x.p.entity === q.entity; });
    var dir = TC.search.paysYou(cat) ? -1 : 1;
    /* Los valores ausentes siempre van al final, sea cual sea la dirección */
    function byValue(av, bv) {
      if (av == null || bv == null) return (av == null ? 1 : 0) - (bv == null ? 1 : 0);
      return dir * (av - bv);
    }
    rows.sort(function (a, b) {
      if (a.r.eligible !== b.r.eligible) return a.r.eligible ? -1 : 1;
      if (q.sort === 'entity') return ui.entity(a.p.entity).name.localeCompare(ui.entity(b.p.entity).name, 'es');
      if (q.sort === 'rate') return byValue(a.r.rate, b.r.rate);
      if (a.r.sortKey != null || b.r.sortKey != null) return (a.r.sortKey != null ? a.r.sortKey : 2e6) - (b.r.sortKey != null ? b.r.sortKey : 2e6);
      return byValue(a.r.primary && a.r.primary.value, b.r.primary && b.r.primary.value);
    });
    return rows;
  };

  /* Filtros aplicados en texto (para PDF e historial) */
  TC.search.filterRows = function (cat, q) {
    var a = amountCfg(cat, q.currency), rows = [['Categoría', cat.name]];
    if (cat.currencies.length > 1) rows.push(['Moneda', TC.CUR[q.currency].name + ' (' + TC.CUR[q.currency].sym + ')']);
    if (a) rows.push([a.label, cat.amount.isMoney === false ? u.num(q.amount) + ' ' + (cat.amount.unit || '') : u.money(q.amount, q.currency, 0)]);
    if (cat.term) rows.push([cat.term.label, u.termLabel(q.term, cat.term.unit)]);
    if (cat.income && q.income) rows.push(['Ingreso mensual referencial', u.money(q.income, q.currency, 0)]);
    if (cat.brands) { rows.push(['Marca', q.brand]); rows.push(['Beneficio', q.benefit]); }
    if (cat.greenFilter && q.green === 'eco') rows.push(['Tipo de crédito', 'Auto eléctrico o híbrido']);
    if (cat.cardFilters) { rows.push(['Tipo de tarjeta', { all: 'Todas', credito: 'Crédito', debito: 'Débito', prepago: 'Prepago' }[q.kind] || 'Todas']); rows.push(['Marca', q.network === 'all' ? 'Todas' : q.network]); }
    if (cat.vehicleTypes) { rows.push(['Tipo de vehículo', q.vehicleType]); rows.push(['Uso', q.use]); }
    if (cat.dependents) rows.push(['Dependientes', String(q.dependents)]);
    if (cat.age) rows.push(['Edad del asegurado', q.age + ' años']);
    if (cat.destinations) rows.push(['Destino', q.destination]);
    rows.push(['Entidad', q.entity === 'all' ? 'Todas' : ui.entity(q.entity).name]);
    if (q.currency === 'USD') rows.push(['Tipo de cambio oficial BCB', 'Bs. ' + String(TC.config.exchangeRate).replace('.', ',') + ' por USD']);
    rows.push(cat.calc === 'cards' ? ['Fuente', 'Webs y tarifarios oficiales de cada banco, revisados el ' + TC.data.cardsChecked] : ['Fuente de tasas', 'BCB, ' + TC.data.live.rates.week]);
    return rows;
  };

  /* Tabla para PDF a partir de resultados */
  TC.search.pdfTable = function (cat, rows) {
    var labels = [];
    rows.forEach(function (x) { x.r.metrics.forEach(function (m) { if (labels.indexOf(m.label) < 0 && m.key !== 'cov') labels.push(m.label); }); });
    var head = ['Entidad', 'Producto'].concat(labels, ['Web oficial', 'Estado']);
    var body = rows.map(function (x) {
      var mm = {}; x.r.metrics.forEach(function (m) { mm[m.label] = m.display; });
      return [ui.entity(x.p.entity).name, x.p.name].concat(labels.map(function (l) { return mm[l] || '—'; }),
        [x.p.applyUrl || 'No verificada', x.r.eligible ? 'Cumple' : 'No cumple: ' + x.r.reasons.join('; ')]);
    });
    return { head: head, body: body };
  };

  TC.views = TC.views || {};
  TC.views.search = function (main, catId) {
    var cat = ui.cat(catId);
    if (!cat) { location.hash = 'inicio'; return; }
    var q = params(cat), list = [], ents = [], curs = cat.currencies;
    document.title = cat.name + ' · ' + TC.config.appName;

    function formHtml() {
      var a = amountCfg(cat, q.currency), h = '';
      if (curs.length > 1) h += '<div class="field"><span class="lbl">Moneda</span>' + seg('currency', curs.map(function (c) { return [c, TC.CUR[c].sym + ' ' + TC.CUR[c].name]; }), q.currency) + '</div>';
      if (a) h += ui.numField({ id: 'f-amount', label: a.label, value: q.amount, min: a.min, max: a.max, step: a.step, cur: q.currency, presets: a.presets, isMoney: cat.amount.isMoney, unit: cat.amount.unit });
      if (cat.term) h += select('f-term', cat.term.label, cat.term.options.map(function (o) { return [o, u.termLabel(o, cat.term.unit)]; }), q.term);
      if (cat.income) h += ui.numField({ id: 'f-income', label: 'Ingreso mensual', value: q.income, min: 0, max: q.currency === 'USD' ? 30000 : 200000, step: q.currency === 'USD' ? 50 : 500, cur: q.currency, optional: true, placeholder: 'Opcional', hint: cat.calc === 'cards' ? 'Opcional: oculta tarjetas que piden más ingreso' : 'Opcional: calcula cuota / ingreso' });
      if (cat.cardFilters) {
        h += '<div class="field"><span class="lbl">Tipo de tarjeta</span>' + seg('kind', [['all', 'Todas'], ['credito', 'Crédito'], ['debito', 'Débito'], ['prepago', 'Prepago']], q.kind) + '</div>';
        h += '<div class="field"><span class="lbl">Marca</span>' + seg('network', [['all', 'Todas'], ['Visa', 'Visa'], ['Mastercard', 'Mastercard']], q.network) + '</div>';
      }
      if (cat.brands) {
        h += '<div class="field"><span class="lbl">Marca</span>' + seg('brand', [['Todas', 'Todas']].concat(cat.brands.map(function (b) { return [b, b]; })), q.brand) + '</div>';
        h += select('f-benefit', 'Beneficios', [['Todos', 'Todos']].concat(cat.benefits.map(function (b) { return [b, b]; })), q.benefit);
      }
      if (cat.greenFilter) h += '<div class="field"><span class="lbl">Tipo de crédito</span>' + seg('green', [['all', 'Todos'], ['eco', 'Auto eléctrico o híbrido']], q.green || 'all') + '</div>';
      if (cat.vehicleTypes) {
        h += select('f-vehicle', 'Tipo de vehículo', cat.vehicleTypes.map(function (v) { return [v, v]; }), q.vehicleType);
        h += '<div class="field"><span class="lbl">Uso</span>' + seg('use', cat.uses.map(function (v) { return [v, v]; }), q.use) + '</div>';
      }
      if (cat.dependents) h += ui.numField({ id: 'f-dep', label: 'Dependientes', value: q.dependents, min: 0, max: 8, step: 1, isMoney: false, hint: 'Cónyuge e hijos a incluir' });
      if (cat.age) h += ui.numField({ id: 'f-age', label: 'Edad del asegurado', value: q.age, min: 18, max: 70, step: 1, isMoney: false, unit: 'años', hint: 'Entre 18 y 70 años' });
      if (cat.destinations) h += select('f-dest', 'Destino', cat.destinations.map(function (v) { return [v, v]; }), q.destination);
      h += select('f-entity', 'Entidad', [['all', 'Todas las entidades']].concat(ents.map(function (e) { return [e.id, e.name]; })), q.entity);
      return h;
    }

    function render() {
      main.innerHTML =
        '<section class="hero-search band"><div class="wrap">' +
          '<nav class="crumbs"><a href="#inicio">' + esc(TC.t('home')) + '</a> / <span>' + esc(cat.name) + '</span></nav>' + ui.draftNote() +
          '<div class="hs-grid"><div class="hs-title">' + ui.icon(cat.icon, 'hs-ico') + '<h1>Encuentra tu ' + esc(cat.short) + ' ideal</h1>' +
          '<p>' + (cat.calc === 'cards' ? 'Filtra por tipo y marca y mira la tasa, el mantenimiento y el ingreso mínimo que publica cada banco.' : 'Escribe tu monto y mira al instante cuánto pagarías o ganarías en cada entidad.') + '</p></div>' +
          '<form class="sform" id="sform" novalidate>' + formHtml() +
          '<div class="sform-actions"><button class="btn cta" type="submit">' + esc(TC.t('compareBtn')) + '</button><button class="btn ghost-light" type="button" id="pdf-top">' + ui.icon('download', 'sm') + esc(TC.t('pdf')) + '</button></div></form></div>' +
        '</div></section>' +
        '<div class="wrap res-grid"><section aria-live="polite" id="results"></section><aside id="edu-aside">' + ui.eduBox(cat.id, true) + '</aside></div>' +
        (TC.views.green && cat.greenFilter ? TC.views.green() : '') +
        (TC.views.productive && (cat.id === 'prestamos-personales' || cat.id === 'otros') ? TC.views.productive() : '');
      bind();
      renderResults();
      if (TC.pendingScroll) { var tgt = ui.$('#' + TC.pendingScroll); TC.pendingScroll = null; if (tgt) tgt.scrollIntoView({ block: 'start' }); }
    }

    function bind() {
      var f = ui.$('#sform');
      ui.$$('[data-seg]', f).forEach(function (b) {
        b.onclick = function () {
          var k = b.dataset.seg, v = b.dataset.v;
          if (k === 'currency' && v !== q.currency) {
            var a = cat.amount;
            if (a && a.isMoney !== false) q.amount = u.clamp(Math.round((v === 'USD' ? q.amount / TC.config.exchangeRate : q.amount * TC.config.exchangeRate)), amountCfg(cat, v).min, amountCfg(cat, v).max);
            if (q.income) q.income = Math.round(v === 'USD' ? q.income / TC.config.exchangeRate : q.income * TC.config.exchangeRate);
            q.currency = v; saveParams(cat, q); render(); return;
          }
          q[k] = v; ui.$$('[data-seg="' + k + '"]', f).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
          changed();
        };
      });
      ui.bindNum(f, 'f-amount', function (v) { if (v != null) { q.amount = v; changed(); } });
      ui.bindNum(f, 'f-income', function (v) { q.income = v; changed(); }, true);
      ui.bindNum(f, 'f-dep', function (v) { if (v != null) { q.dependents = v; changed(); } });
      ui.bindNum(f, 'f-age', function (v) { if (v != null) { q.age = v; changed(); } });
      [['f-term', 'term', Number], ['f-benefit', 'benefit'], ['f-vehicle', 'vehicleType'], ['f-dest', 'destination'], ['f-entity', 'entity']].forEach(function (d) {
        var el = ui.$('#' + d[0], f); if (el) el.onchange = function () { q[d[1]] = d[2] ? d[2](el.value) : el.value; changed(); };
      });
      f.onsubmit = function (e) {
        e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
        logHistory(); ui.$('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      ui.$('#pdf-top').onclick = downloadPdf;
    }

    function changed() { saveParams(cat, q); /* el store re-pinta los resultados */ }

    function logHistory() {
      var a = amountCfg(cat, q.currency);
      S.addHistory({ key: 's:' + cat.id + JSON.stringify(q), type: 'Búsqueda', cat: cat.id, params: JSON.parse(JSON.stringify(q)),
        label: cat.name + (a ? ' · ' + (cat.amount.isMoney === false ? u.num(q.amount) + ' ' + (cat.amount.unit || '') : u.money(q.amount, q.currency, 0)) : '') + (cat.term ? ' · ' + u.termLabel(q.term, cat.term.unit) : '') });
    }

    function downloadPdf() {
      var rows = TC.search.results(cat, q, list), t = TC.search.pdfTable(cat, rows);
      logHistory();
      TC.pdf.report({ kind: 'Búsqueda', title: 'Búsqueda de ' + cat.name, subtitle: rows.filter(function (x) { return x.r.eligible; }).length + ' de ' + rows.length + ' productos cumplen tus filtros',
        filters: TC.search.filterRows(cat, q), tableTitle: 'Resultados ordenados', head: t.head, body: t.body, landscape: t.head.length > 7,
        notes: notes(), education: TC.data.education[cat.id], filename: 'tasaclara-' + cat.id + '-' + u.today() + '.pdf' })
        .then(function (st) { if (st === 'saved') ui.toast('PDF descargado'); })
        .catch(function () { ui.toast('No se pudo generar el PDF en este navegador'); });
    }
    function notes() {
      var L = TC.data.live;
      if (cat.calc === 'cards') return ['Datos copiados de la web o el tarifario oficial de cada banco el ' + TC.data.cardsChecked + '. Un dato "No publicado" significa que el banco no lo muestra allí.',
        'Orden: primero las tarjetas con tasa publicada (de menor a mayor), luego las que solo publican el mantenimiento y al final las que remiten a su web.',
        'Pagar solo el mínimo de una tarjeta de crédito genera intereses sobre el saldo: confirma la tasa vigente con el banco antes de solicitarla.'];
      var n = ['Cálculos estimados con las tasas referenciales mostradas; la entidad define las condiciones finales.'];
      n.push('Fuente de tasas: ' + L.rates.source + ', ' + L.rates.week + '. Son tasas efectivas promedio ponderadas por monto de lo que cada entidad operó esa semana.');
      if (cat.calc === 'loan') n.push('Cuota calculada con sistema francés (cuota fija) usando la tasa promedio; no incluye seguros ni otros cargos que la entidad pueda sumar.');
      if (cat.calc === 'deposit') n.push('Ganancia antes de impuestos (RC-IVA si corresponde), calculada con la tasa efectiva anual y base 360 días. Si cobras los intereses cada mes, el monto puede ser distinto.');
      if (cat.calc === 'info') n.push('No existe una publicación oficial de precios por entidad para esta categoría: compara condiciones en la web oficial de cada una.');
      if (q.currency === 'USD') n.push('Tipo de cambio oficial BCB: Bs. ' + String(TC.config.exchangeRate).replace('.', ',') + ' por USD (' + L.exchangeRate.vigencia + ').');
      return n;
    }

    function renderResults() {
      var box = ui.$('#results'); if (!box) return;
      var rows = TC.search.results(cat, q, list), ok = rows.filter(function (x) { return x.r.eligible; }).length;
      var sel = S.get().compare, selIds = sel.cat === cat.id ? sel.ids : [];
      var following = S.get().interests.indexOf(cat.id) > -1;
      box.innerHTML =
        '<div class="res-head"><div><h2>' + ok + ' de ' + rows.length + ' productos cumplen tu búsqueda</h2><p class="muted">' + (cat.calc === 'cards' ? 'Webs oficiales de los bancos · revisadas el ' + esc(TC.data.cardsChecked) : 'Tasas oficiales del BCB · ' + esc(TC.data.live.rates.week) + ' · <a href="' + esc(TC.data.live.rates.page) + '" target="_blank" rel="noopener">ver fuente</a>') + '</p></div>' +
        '<div class="res-tools">' +
          '<label class="sort"><span>Ordenar</span><select id="f-sort">' + [['best', 'Mejor resultado'], ['rate', TC.search.paysYou(cat) ? 'Tasa más alta' : 'Tasa más baja'], ['entity', 'Entidad A-Z']].map(function (o) { return '<option value="' + o[0] + '"' + (q.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>' +
          '<button class="btn soft" id="follow" aria-pressed="' + following + '">' + ui.icon('bell', 'sm') + (following ? 'Siguiendo' : 'Seguir categoría') + '</button>' +
          '<button class="btn cta" id="pdf">' + esc(TC.t('pdf')) + '</button>' +
        '</div></div>' +
        (rows.length ? '<ol class="cards">' + rows.map(function (x, i) { return card(x, i, selIds); }).join('') + '</ol>' : '<p class="empty">No hay productos para esta categoría.</p>') +
        notes().map(function (n) { return '<p class="fine">' + esc(n) + '</p>'; }).join('');
      ui.$('#f-sort').onchange = function () { q.sort = this.value; changed(); };
      ui.$('#pdf').onclick = downloadPdf;
      ui.$('#follow').onclick = function () {
        var on = TC.alerts.follow(cat.id);
        ui.toast(on ? (S.get().user ? 'Te avisaremos por correo de cambios en ' + cat.name : 'Siguiendo ' + cat.name + '. Crea tu cuenta en Alertas para recibir correos.') : 'Dejaste de seguir ' + cat.name + ' en esta web.' + (S.get().user && TC.api.emailReady() ? ' Para dejar de recibir correos, toca “Unsubscribe” (darse de baja) al final de cualquiera de ellos.' : ''));
        renderResults();
      };
      ui.$$('[data-cmp]', box).forEach(function (c) { c.onchange = function () { TC.compare.toggle(cat.id, c.dataset.cmp, c); }; });
      ui.$$('[data-det]', box).forEach(function (b) {
        b.onclick = function () { var x = rows.filter(function (r) { return r.p.id === b.dataset.det; })[0]; ui.detail(x.p, cat, x.r, q.currency); };
      });
    }

    function card(x, i, selIds) {
      var p = x.p, r = x.r, ent = ui.entity(p.entity), on = selIds.indexOf(p.id) > -1;
      var sec = r.metrics.filter(function (m) { return m !== r.primary && m.key !== 'cov'; }).slice(0, 3);
      if (r.info) sec = [{ label: 'Tipo de entidad', display: ent.type }, { label: 'Regulador', display: ent.regulator }];
      if (p.card) {
        var kv = r.metrics.filter(function (m) { return m.key === 'kind' || m.key === 'net'; });
        var extra = r.metrics.filter(function (m) { return m !== r.primary && ['rate', 'maint', 'inc', 'lim'].indexOf(m.key) > -1 && m.value != null; });
        sec = kv.concat(extra).slice(0, 3);
      }
      return '<li class="pcard ' + (r.eligible ? '' : 'off') + (i === 0 && r.eligible ? ' top' : '') + '">' +
        (i === 0 && r.eligible ? '<span class="ribbon">Mejor resultado</span>' : '') +
        '<div class="pc-id">' + ui.entityBadge(ent) + '<div><h3>' + esc(p.name) + (p.isNew ? ' <span class="new">Nuevo</span>' : '') + '</h3><p>' + esc(ent.name) + '</p></div></div>' +
        '<div class="pc-main">' + (r.primary ? '<small>' + esc(r.primary.label) + '</small><strong>' + esc(r.primary.display) + '</strong>' : '<small>Sin cálculo</small>') + '</div>' +
        '<dl class="pc-sec">' + sec.map(function (m) { return '<div><dt>' + esc(m.label) + '</dt><dd>' + esc(m.display) + '</dd></div>'; }).join('') + '</dl>' +
        '<ul class="tags">' + p.benefits.slice(0, 2).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
        (r.eligible ? '' : '<p class="why">' + esc(r.reasons.join(' · ')) + '</p>') +
        '<div class="pc-act"><label class="check sm"><input type="checkbox" data-cmp="' + esc(p.id) + '"' + (on ? ' checked' : '') + '><span>' + esc(TC.t('pick')) + '</span></label>' +
        '<button class="btn link-cta" data-det="' + esc(p.id) + '">' + esc(TC.t('detail')) + '</button>' + ui.applyBtn(p) + '</div></li>';
    }

    Promise.all([TC.api.products(cat.id), TC.api.entities()]).then(function (res) {
      list = res[0];
      curs = cat.currencies.filter(function (c) { return list.some(function (p) { return p.currencies.indexOf(c) > -1; }); });
      if (!curs.length) curs = ['BOB'];
      if (curs.indexOf(q.currency) < 0) { q.currency = curs[0]; var ac = amountCfg(cat, q.currency); if (ac) q.amount = ac.def; }
      var ids = list.map(function (p) { return p.entity; });
      ents = res[1].filter(function (e) { return ids.indexOf(e.id) > -1; });
      render();
    });
    main.innerHTML = '<div class="wrap loading">Cargando productos…</div>';
    TC.search.rerender = function () { if (ui.$('#results')) renderResults(); };
  };
})(window.TC);
