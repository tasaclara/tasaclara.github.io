/* Comparación lado a lado (2 a 4 productos de una misma categoría). */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui, S = TC.store, C = TC.config;

  TC.compare = {
    toggle: function (catId, id, input) {
      var s = S.get(), sel = s.compare, reset = false;
      if (sel.cat !== catId) { sel = { cat: catId, ids: [] }; reset = s.compare.ids.length > 0; }
      var i = sel.ids.indexOf(id);
      if (i > -1) sel.ids.splice(i, 1);
      else if (sel.ids.length >= C.maxCompare) { if (input) input.checked = false; ui.toast('Puedes comparar hasta ' + C.maxCompare + ' productos'); return; }
      else sel.ids.push(id);
      S.set({ compare: sel });
      if (reset) ui.toast('Empezamos una comparación nueva en ' + ui.cat(catId).name);
    },
    clear: function () { S.set({ compare: { cat: null, ids: [] } }); }
  };

  /* Barra inferior con la selección */
  TC.compare.tray = function () {
    var el = ui.$('#tray'), sel = S.get().compare, route = location.hash.replace('#', '');
    if (!sel.ids.length || route === 'comparar') { el.hidden = true; document.body.classList.remove('has-tray'); return; }
    el.hidden = false; document.body.classList.add('has-tray');
    var prods = sel.ids.map(function (id) { return TC.productCache[id]; }).filter(Boolean);
    el.innerHTML = '<div class="wrap tray-in"><div class="tray-list">' + ui.icon('compare', 'sm') + '<b>' + sel.ids.length + '/' + C.maxCompare + '</b>' +
      prods.map(function (p) { return '<span class="tray-chip">' + esc(p.name) + '<button aria-label="Quitar ' + esc(p.name) + '" data-rm="' + esc(p.id) + '">×</button></span>'; }).join('') + '</div>' +
      '<div class="tray-act"><button class="link" id="tray-clear">Limpiar</button>' +
      '<a class="btn cta ' + (sel.ids.length < C.minCompare ? 'disabled' : '') + '" href="#comparar" aria-disabled="' + (sel.ids.length < C.minCompare) + '">' +
      (sel.ids.length < C.minCompare ? 'Elige ' + (C.minCompare - sel.ids.length) + ' más' : 'Comparar ahora') + '</a></div></div>';
    ui.$$('[data-rm]', el).forEach(function (b) { b.onclick = function () { TC.compare.toggle(sel.cat, b.dataset.rm); }; });
    ui.$('#tray-clear').onclick = TC.compare.clear;
    var a = ui.$('a.btn', el); a.onclick = function (e) { if (a.classList.contains('disabled')) e.preventDefault(); };
  };

  /* A favor / En contra de cada producto. Sale solo de los datos ya cargados y de los productos
   * que se están comparando (tasa, costos, moneda, requisitos publicados): no se inventa nada. */
  function val(x, key) { var m = x.r.metrics.filter(function (k) { return k.key === key; })[0]; return m && m.value != null ? m.value : null; }
  function range(rows, get) {
    var v = rows.map(get).filter(function (n) { return n != null; });
    return v.length > 1 ? { min: Math.min.apply(null, v), max: Math.max.apply(null, v) } : null;
  }
  /* Añade el texto que toca si el producto tiene el valor más bajo o el más alto de la comparación */
  function extremes(x, rows, get, onMin, onMax) {
    var v = get(x), r = range(rows, get);
    if (v == null || !r || r.max === r.min) return;
    if (v === r.min) onMin();
    if (v === r.max) onMax();
  }

  function loanPoints(x, rows, q, pros, cons) {
    var p = x.p, cur = q.currency || 'BOB', total = val(x, 'total'), ratio = val(x, 'ratio');
    var totals = range(rows, function (r) { return val(r, 'total'); });
    extremes(x, rows, function (r) { return val(r, 'rate'); },
      function () { pros.push('Tasa más baja de esta comparación'); }, function () { cons.push('Tasa más alta de esta comparación'); });
    if (total != null && totals) {
      if (totals.max - total >= 1) pros.push('Pagarías ' + u.money(totals.max - total, cur, 0) + ' menos en total que con la opción más cara');
      if (total - totals.min >= 1) cons.push('Pagarías ' + u.money(total - totals.min, cur, 0) + ' más en total que con la opción más barata');
    }
    if (ratio != null && ratio <= 40) pros.push('La cuota no supera el 40 % de tu ingreso');
    if (p.currencies.length > 1) pros.push('Reporta créditos en bolivianos y en dólares');
    x.r.reasons.forEach(function (t) { cons.push(t); });
    if (p.info) cons.push('Tasa sin confirmar: consúltala en la entidad');
    if (p.downPayment) cons.push('Pide una cuota inicial de ' + p.downPayment + ' %');
    if (p.minIncome) cons.push('Pide un ingreso mínimo de ' + u.money(p.minIncome, 'BOB', 0));
    if (val(x, 'rate') != null && p.rateKind === 'TEA prom.') cons.push('La tasa es un promedio: la tuya puede ser distinta');
  }

  /* DPF y cuentas de ahorro: conviene la tasa más alta */
  function savingsPoints(x, rows, q, pros, cons) {
    var p = x.p, cur = q.currency || 'BOB';
    var gainOf = function (r) { var g = val(r, 'gain'); return g != null ? g : val(r, 'int'); };
    var gain = gainOf(x), gains = range(rows, gainOf);
    extremes(x, rows, function (r) { return val(r, 'rate'); },
      function () { cons.push('Tasa más baja de esta comparación'); }, function () { pros.push('Tasa más alta de esta comparación'); });
    if (gain != null && gains) {
      if (gain - gains.min >= 1) pros.push('Ganarías ' + u.money(gain - gains.min, cur, 0) + ' más que con la opción que menos paga');
      if (gains.max - gain >= 1) cons.push('Ganarías ' + u.money(gains.max - gain, cur, 0) + ' menos que con la opción que más paga');
    }
    if (p.currencies.length > 1) pros.push('Reporta tasas en bolivianos y en dólares');
    x.r.reasons.forEach(function (t) { cons.push(t); });
    if (p.info) cons.push('Tasa sin confirmar: consúltala en la entidad');
    if (val(x, 'rate') != null) cons.push('La tasa es un promedio: la tuya puede ser distinta');
  }

  function cardPoints(x, rows, q, pros, cons) {
    var p = x.p, warn = p.warnings || [];
    extremes(x, rows, function (r) { return val(r, 'rate'); },
      function () { pros.push('Tasa más baja de esta comparación'); }, function () { cons.push('Tasa más alta de esta comparación'); });
    if (p.maint === 0) pros.push('Sin costo de mantenimiento publicado');
    extremes(x, rows, function (r) { return r.p.maint; },
      function () { if (p.maint) pros.push('Mantenimiento más bajo de esta comparación'); }, function () { cons.push('Mantenimiento más alto de esta comparación'); });
    extremes(x, rows, function (r) { return r.p.limitMax; },
      function () {}, function () { pros.push('Límite de crédito más alto de esta comparación'); });
    (p.benefits || []).forEach(function (t) { if (warn.indexOf(t) < 0) pros.push(t); });

    x.r.reasons.forEach(function (t) { cons.push(t); });
    if (p.minIncome && !x.r.reasons.some(function (t) { return t.indexOf('Ingreso mínimo') === 0; })) cons.push('Pide un ingreso mínimo de ' + u.money(p.minIncome, 'BOB', 0));
    warn.forEach(function (t) { cons.push(t); });
    if (p.info) cons.push('Tasa y costos sin confirmar: consúltalos en la entidad');
    else {
      if (p.kind === 'credito' && val(x, 'rate') == null) cons.push('No publica su tasa de interés');
      if (p.maint == null) cons.push('No publica el costo de mantenimiento');
    }
  }

  var POINTS = { loan: loanPoints, deposit: savingsPoints, savings: savingsPoints, cards: cardPoints };
  function points(cat, x, rows, q) {
    var p = x.p, pros = [], cons = [], add = POINTS[cat.calc];
    if (add) add(x, rows, q, pros, cons);
    (p.pros || []).forEach(function (t) { if (pros.indexOf(t) < 0) pros.push(t); });
    if (add && !p.applyUrl) cons.push('Web oficial sin verificar');
    (p.cons || []).forEach(function (t) { if (cons.indexOf(t) < 0) cons.push(t); });
    return { pros: pros, cons: cons };
  }

  TC.views.compare = function (main) {
    document.title = 'Comparar · ' + C.appName;
    var sel = S.get().compare, cat = sel.cat && ui.cat(sel.cat);
    if (!cat || sel.ids.length < C.minCompare) {
      main.innerHTML = '<section class="band wrap empty-state">' + ui.icon('compare', 'big') + '<h1>Compara productos lado a lado</h1>' +
        '<p>Marca la casilla <b>Comparar</b> en ' + C.minCompare + ' a ' + C.maxCompare + ' productos de una misma categoría y vuelve aquí.</p>' +
        (cat ? '<a class="btn cta" href="#cat-' + cat.id + '">Volver a ' + esc(cat.name) + '</a>' : '<a class="btn cta" href="#inicio">Elegir una categoría</a>') + '</section>';
      return;
    }
    var q = Object.assign(TC.search.defaults(cat), S.get().lastParams[cat.id] || {});
    TC.api.products(cat.id).then(function (list) {
      var rows = sel.ids.map(function (id) { return list.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean)
        .map(function (p) { return { p: p, r: TC.calc.compute(cat, p, q) }; });
      var labels = [];
      rows.forEach(function (x) { x.r.metrics.forEach(function (m) { if (!labels.some(function (l) { return l.label === m.label; })) labels.push(m); }); });
      /* Mejor valor por métrica */
      var best = {};
      labels.forEach(function (m) {
        if (!m.better) return;
        var vals = rows.map(function (x) { var mm = x.r.metrics.filter(function (k) { return k.label === m.label; })[0]; return mm && mm.value != null ? mm.value : null; }).filter(function (v) { return v != null; });
        if (vals.length > 1) best[m.label] = m.better === 'low' ? Math.min.apply(null, vals) : Math.max.apply(null, vals);
      });
      function li(a) { return a && a.length ? '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '—'; }
      var trows = [
        ['Entidad', function (x) { var e = ui.entity(x.p.entity); return ui.entityBadge(e) + ' ' + esc(e.name) + '<br><small class="muted">' + esc(e.type) + '</small>'; }]
      ].concat(labels.map(function (m) {
        return [m.label, function (x) {
          var mm = x.r.metrics.filter(function (k) { return k.label === m.label; })[0];
          if (!mm) return '—';
          var isBest = best[m.label] != null && mm.value === best[m.label];
          return '<span class="' + (isBest ? 'best' : '') + '">' + esc(mm.display) + (isBest ? ' <em>mejor</em>' : '') + '</span>';
        }];
      }), [
        ['Comisiones y gastos', function (x) { return esc(x.p.fees || '—'); }],
        ['Dato de la semana', function (x) { return esc(x.p.updated); }],
        ['Requisitos', function (x) { return li(x.p.requirements); }],
        ['Beneficios', function (x) { return li(x.p.benefits); }],
        ['A favor', function (x) { return li(points(cat, x, rows, q).pros); }],
        ['En contra', function (x) { return li(points(cat, x, rows, q).cons); }],
        ['Condiciones', function (x) { return esc(x.p.conditions || '—'); }],
        ['¿Cumple tu búsqueda?', function (x) { return x.r.eligible ? '<span class="ok">Sí</span>' : '<span class="no">No: ' + esc(x.r.reasons.join(' · ')) + '</span>'; }],
        ['Solicitar', function (x) { return ui.applyBtn(x.p); }, function (x) { return x.p.applyUrl || 'Web no verificada'; }]
      ]);

      main.innerHTML = '<section class="band cmp-head"><div class="wrap"><nav class="crumbs"><a href="#inicio">Inicio</a> / <a href="#cat-' + cat.id + '">' + esc(cat.name) + '</a> / <span>Comparar</span></nav>' +
        '<div class="cmp-top"><div><h1>Comparando ' + rows.length + ' productos de ' + esc(cat.name) + '</h1>' +
        '<p class="chips-line">' + TC.search.filterRows(cat, q).slice(1).map(function (r) { return '<span class="chip sm static">' + esc(r[0]) + ': <b>' + esc(r[1]) + '</b></span>'; }).join('') + '</p></div>' +
        '<div class="cmp-act"><a class="btn ghost-light" href="#cat-' + cat.id + '">Cambiar filtros</a><button class="btn cta" id="pdf-cmp">Descargar PDF</button></div></div></div></section>' +
        '<div class="wrap"><div class="scroll cmp-scroll"><table class="cmp"><thead><tr><th scope="col">Producto</th>' +
        rows.map(function (x) { return '<th scope="col"><div class="cmp-th"><b>' + esc(x.p.name) + '</b><button class="link" data-rm="' + esc(x.p.id) + '">Quitar</button></div></th>'; }).join('') +
        '</tr></thead><tbody>' + trows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th>' + rows.map(function (x) { return '<td>' + r[1](x) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div><p class="fine">Valores estimados con los filtros de tu última búsqueda. ' + esc(C.sampleDataNotice) + ' <a href="' + esc(TC.data.live.rates.page) + '" target="_blank" rel="noopener">Fuente BCB</a>.</p>' +
        '<div class="cmp-edu">' + ui.eduBox(cat.id) + '</div></div>';

      ui.$$('[data-rm]', main).forEach(function (b) { b.onclick = function () { TC.compare.toggle(cat.id, b.dataset.rm); TC.views.compare(main); }; });
      ui.$('#pdf-cmp').onclick = function () {
        var head = ['Concepto'].concat(rows.map(function (x) { return x.p.name; }));
        var plain = function (h) { var d = document.createElement('div'); d.innerHTML = h.replace(/<span class="badge"[^>]*>[^<]*<\/span>/, '').replace(/<li>/g, '- ').replace(/<\/li>/g, '\n').replace(/<br>/g, '\n'); return d.textContent.replace(/ mejor$/, ' (mejor)').trim(); };
        var body = trows.map(function (r) { return [r[0] === 'Solicitar' ? 'Web oficial' : r[0]].concat(rows.map(function (x) { return r[2] ? r[2](x) : plain(r[1](x)); })); });
        S.addHistory({ key: 'c:' + sel.ids.join(','), type: 'Comparación', cat: cat.id, params: q, ids: sel.ids.slice(), label: cat.name + ' · ' + rows.map(function (x) { return x.p.name; }).join(' vs ') });
        TC.pdf.report({ kind: 'Comparación', title: 'Comparación de ' + cat.name, subtitle: rows.length + ' productos lado a lado',
          filters: TC.search.filterRows(cat, q), tableTitle: 'Tabla comparativa', head: head, body: body, landscape: rows.length > 2, firstColWidth: 110,
          notes: ['Los valores marcados como (mejor) son los más convenientes en esa fila. Cálculos estimados con tasas promedio.', 'Fuente: ' + TC.data.live.rates.source + ', ' + TC.data.live.rates.week + ' (' + TC.data.live.rates.page + ').'],
          education: TC.data.education[cat.id], filename: 'tasaclara-comparacion-' + cat.id + '-' + u.today() + '.pdf' })
          .then(function (st) { if (st === 'saved') ui.toast('PDF descargado'); })
          .catch(function () { ui.toast('No se pudo generar el PDF en este navegador'); });
      };
    });
  };
})(window.TC);
