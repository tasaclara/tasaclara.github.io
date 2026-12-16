/* Vistas nuevas: créditos productivos del Estado (dentro de Préstamos),
 * Bonos e Invertir en la Bolsa Boliviana de Valores. Datos: js/data/programs.js */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui;
  function ext(href, label, cls) {
    return '<a class="' + (cls || 'link') + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + '</a>';
  }
  function srcList(sources) {
    return '<p class="fine src">Fuente: ' + sources.map(function (s) { return ext(s[1], s[0]); }).join(' · ') + '</p>';
  }
  TC.ui.draftNote = function () {
    var l = TC.i18n && TC.i18n.info();
    return l && l.draft ? '<p class="draft" role="note">' + esc(TC.t('draft')) + '</p>' : '';
  };
  TC.views = TC.views || {};

  /* ---------- Créditos productivos (se inserta en Préstamos) ---------- */
  TC.views.productive = function () {
    var P = TC.data.productive, C = P.caps;
    var state = P.programs.filter(function (x) { return x.state; }), bank = P.programs.filter(function (x) { return !x.state; });
    function prog(x) {
      var ent = ui.entity(x.entity);
      return '<article class="prog' + (x.highlight ? ' hl' : '') + '">' +
        '<header class="prog-h">' + ui.entityBadge(ent) + '<div><h3>' + esc(x.name) + '</h3><p>' + esc(ent.name) + '</p></div></header>' +
        (x.rates ? '<dl class="prog-rates">' + x.rates.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        (x.amounts ? '<dl class="prog-amt">' + x.amounts.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
        (x.terms ? '<p><b>Plazos:</b> ' + esc(x.terms) + '</p>' : '') +
        '<p><b>Para quién:</b> ' + esc(x.who) + '</p>' +
        (x.conditions ? '<ul class="ticks">' + x.conditions.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' : '') +
        (x.origin ? '<p class="muted">' + esc(x.origin) + '</p>' : '') +
        '<div class="prog-f">' + ext(x.url, TC.t('apply') + ' ↗', 'btn cta sm') + srcList(x.sources) + '</div></article>';
    }
    return '<section class="band prod-band" id="productivos" aria-labelledby="prod-t"><div class="wrap">' +
      '<div class="sec-head"><h2 id="prod-t">' + esc(TC.t('prodTitle')) + '</h2>' +
      '<p>Programas con recursos del Estado que hoy se piden en los bancos, con tasas fijas bajas para producir. Revisado el ' + esc(P.checked) + ' en las webs oficiales.</p></div>' +
      '<div class="prog-grid">' + state.map(prog).join('') + '</div>' +
      '<div class="caps"><div><h3>' + esc(C.title) + '</h3><p class="muted">' + esc(C.date) + '. Topes que todo banco debe respetar en créditos productivos nuevos.</p>' +
        '<ul class="ticks">' + C.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' + srcList(C.sources) + '</div>' +
        '<table class="cap-t"><thead><tr><th scope="col">Tamaño de empresa</th><th scope="col">Antes</th><th scope="col">Ahora (máximo)</th></tr></thead><tbody>' +
        C.rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + u.pct(r[1]) + '</td><td><b>' + u.pct(r[2]) + '</b></td></tr>'; }).join('') +
        '</tbody></table></div>' +
      '<h3 class="sub">Créditos productivos propios de los bancos</h3><div class="prog-grid">' + bank.map(prog).join('') + '</div>' +
      '</div></section>';
  };

  /* ---------- Crédito para autos eléctricos o híbridos ---------- */
  TC.views.green = function () {
    var G = TC.data.green;
    if (!G) return '';
    function card(x) {
      var ent = ui.entity(x.entity);
      return '<article class="prog">' +
        '<header class="prog-h">' + ui.entityBadge(ent) + '<div><h3>' + esc(x.name) + '</h3><p>' + esc(ent.name) + '</p></div></header>' +
        '<dl class="prog-rates"><div><dt>Tasa preferencial</dt><dd>' + u.pct(x.rate) + '<small>' + esc(x.rateNote) + '</small></dd></div><div><dt>Tasa común</dt><dd class="was">' + u.pct(x.normal) + '<small>' + esc(x.normalNote) + '</small></dd></div></dl>' +
        '<p><b>Vehículos:</b> ' + esc(x.vehicles) + '</p>' +
        '<ul class="ticks">' + x.notes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
        '<div class="prog-f">' + ext(x.url, TC.t('apply') + ' ↗', 'btn cta sm') + srcList(x.sources) + '</div></article>';
    }
    function rep(x) {
      var ent = ui.entity(x.entity);
      return '<article class="prog">' +
        '<header class="prog-h">' + ui.entityBadge(ent) + '<div><h3>' + esc(x.name) + ' <span class="tag warn">Por confirmar</span></h3><p>' + esc(ent.name) + '</p></div></header>' +
        '<dl class="prog-rates"><div><dt>' + esc(x.rateLabel) + '</dt><dd>' + esc(x.rateText) + '<small>' + esc(x.rateNote) + '</small></dd></div>' +
        (x.normal ? '<div><dt>Tasa común</dt><dd class="was">' + u.pct(x.normal) + '<small>' + esc(x.normalNote) + '</small></dd></div>' : '') + '</dl>' +
        '<p><b>Vehículos:</b> ' + esc(x.vehicles) + '</p>' +
        '<ul class="ticks">' + x.notes.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
        '<div class="prog-f">' + ext(x.url, 'Ver condiciones ↗', 'btn soft sm') + srcList(x.sources) + '</div></article>';
    }
    return '<section class="band prod-band" id="autos-eco" aria-labelledby="eco-t"><div class="wrap">' +
      '<div class="sec-head"><h2 id="eco-t">Crédito preferencial para autos eléctricos o híbridos</h2>' +
      '<p>Algunos bancos cobran menos interés si compras un auto eléctrico o híbrido. Revisado el ' + esc(G.checked) + ' en las webs oficiales.</p></div>' +
      '<div class="prog-grid two-up">' + G.loans.map(card).join('') + '</div>' +
      (G.reported && G.reported.length ? '<h3 class="sub">Otras líneas verdes, con tasa por confirmar</h3>' +
        '<p class="muted eco-none">Estos bancos tienen la línea, pero su tasa no figura en su web. Mostramos lo que anunciaron en sus redes o lo que publica el concesionario. Pide la tasa vigente por escrito antes de firmar.</p>' +
        '<div class="prog-grid">' + G.reported.map(rep).join('') + '</div>' : '') +
      '<p class="muted eco-none">' + esc(G.none) + '</p>' +
      '</div></section>';
  };

  /* ---------- Bonos ---------- */
  TC.views.bonds = function (main) {
    document.title = TC.t('bondsTitle') + ' · ' + TC.config.appName;
    var B = TC.data.bonds, M = B.market;
    function bond(x) {
      var ent = ui.entity(x.entity);
      return '<article class="bond">' +
        '<header class="prog-h">' + ui.entityBadge(ent) + '<div><h3>' + esc(x.name) + '</h3><p>' + esc(ent.name) + ' · ' + esc(x.status) + '</p></div></header>' +
        '<div class="bond-rate"><small>Tasa anual</small><strong>' + u.pct(x.rate) + '</strong><span>en ' + esc(TC.CUR[x.currency].name.toLowerCase()) + '</span></div>' +
        '<dl class="pc-sec bond-sec">' +
          [['Valor de cada bono', u.money(x.nominal, x.currency, 0)], ['Vence', x.maturity], ['Plazo', u.num(x.days) + ' días'], ['Calificación', x.rating + ' (' + x.rater + ')'], ['Emitido', x.issued], ['Bonos por colocar', u.num(x.left)]]
            .map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '<p class="fine">Clave de pizarra: ' + esc(x.key) + '</p></article>';
    }
    main.innerHTML =
      '<section class="hero-search band"><div class="wrap">' +
        '<nav class="crumbs"><a href="#inicio">' + esc(TC.t('home')) + '</a> / <span>' + esc(TC.t('bondsTitle')) + '</span></nav>' + ui.draftNote() +
        '<div class="hs-grid"><div class="hs-title">' + ui.icon('coin', 'hs-ico') + '<h1>' + esc(TC.t('bondsTitle')) + '</h1>' +
        '<p>Bonos que emiten los bancos para invertir en la Bolsa, y bonos del Estado que cobras en un banco.</p></div>' +
        '<div class="hs-side"><p>Un bono es un préstamo que tú le haces al banco: te paga una tasa fija durante varios años y te devuelve tu dinero al vencer. Se compra a través de una agencia de bolsa.</p>' +
        '<div class="row-btns"><a class="btn cta" href="#invertir">' + esc(TC.t('invest')) + '</a><button class="btn ghost-light" id="bond-pdf">' + ui.icon('download', 'sm') + esc(TC.t('pdf')) + '</button></div></div></div>' +
      '</div></section>' +
      '<div class="band"><div class="wrap">' +
        '<div class="sec-head"><h2>Bonos de bancos que hoy se venden en la Bolsa</h2><p>Emisiones de bancos en colocación según la Bolsa Boliviana de Valores al ' + esc(M.asOf) + '.</p></div>' +
        '<div class="bond-grid">' + M.items.map(bond).join('') + '</div>' +
        '<p class="warnbox">Son bonos subordinados: si el banco quebrara, se pagan después que los depósitos y otras deudas, y no los cubre el Fondo de Protección del Ahorrista. Por eso pagan más que un DPF.</p>' +
        srcList([[M.source + ' (PDF, ' + M.asOf + ')', M.url], ['Oportunidades de inversión de la BBV', M.page]]) +
        '<div class="two">' +
          '<section class="panel"><h2>Programas de bonos de bancos registrados en ASFI</h2><p class="muted">Prospectos oficiales: ahí están la tasa, el plazo y los riesgos de cada emisión.</p><ul class="notes">' +
            B.prospectus.map(function (x) { return '<li><b>' + esc(x.name) + '</b><span>' + esc(ui.entity(x.entity).name) + '</span>' + ext(x.url, 'Prospecto PDF ↗') + '</li>'; }).join('') +
          '</ul>' + srcList([['ASFI, prospectos', B.prospectusPage]]) + '</section>' +
          '<section class="panel"><h2>Bonos del Estado que cobras en el banco</h2><p class="muted">Pagos sociales que los bancos entregan por cuenta del Estado.</p><ul class="notes">' +
            B.social.map(function (x) { return '<li><b>' + esc(x.name) + (x.amount ? ' · ' + esc(x.amount) : '') + '</b><span>' + esc(x.how) + '</span>' + ext(x.url, 'Ver en ' + ui.entity(x.entity).name + ' ↗') + '</li>'; }).join('') +
          '</ul></section>' +
        '</div>' +
      '</div></div>';
    ui.$('#bond-pdf').onclick = function () {
      TC.pdf.report({ kind: 'Bonos', title: 'Bonos de bancos en la Bolsa Boliviana de Valores', subtitle: 'Emisiones en colocación al ' + M.asOf,
        filters: [['Fuente', M.source], ['Fecha del reporte', M.asOf]], tableTitle: 'Emisiones de bancos',
        head: ['Entidad', 'Bono', 'Tasa', 'Moneda', 'Valor nominal', 'Vencimiento', 'Calificación', 'Por colocar'],
        body: M.items.map(function (x) { return [ui.entity(x.entity).name, x.name, u.pct(x.rate), x.currency === 'BOB' ? 'Bs.' : 'USD', u.money(x.nominal, x.currency, 0), x.maturity, x.rating + ' ' + x.rater, u.num(x.left)]; }),
        landscape: true, notes: ['Bonos subordinados: se pagan después de los depósitos y no los cubre el Fondo de Protección del Ahorrista.', 'Se compran a través de una agencia de bolsa autorizada por ASFI.', 'Fuente: ' + M.url],
        filename: 'tasaclara-bonos-' + u.today() + '.pdf' })
        .then(function (st) { if (st === 'saved') ui.toast('PDF descargado'); })
        .catch(function () { ui.toast('No se pudo generar el PDF en este navegador'); });
    };
  };

  /* ---------- Invertir en la Bolsa Boliviana de Valores ---------- */
  TC.views.invest = function (main) {
    document.title = TC.t('investTitle') + ' · ' + TC.config.appName;
    var V = TC.data.bbv;
    main.innerHTML =
      '<section class="invest band"><div class="wrap">' +
        '<nav class="crumbs"><a href="#inicio">' + esc(TC.t('home')) + '</a> / <span>' + esc(TC.t('invest')) + '</span></nav>' + ui.draftNote() +
        '<div class="inv-grid"><div>' + ui.icon('compare', 'hs-ico') + '<h1>' + esc(TC.t('investTitle')) + '</h1>' +
          '<p class="inv-lead">La Bolsa Boliviana de Valores es donde empresas y bancos venden bonos, pagarés y cuotas de fondos. Tú compras a través de una agencia de bolsa y recibes intereses.</p>' +
          '<div class="inv-links">' +
            '<a class="btn cta big" href="' + esc(V.web) + '" target="_blank" rel="noopener">' + esc(TC.t('web')) + ' ↗</a>' +
            '<a class="btn fb big" href="' + esc(V.facebook) + '" target="_blank" rel="noopener"><svg class="ico sm" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>' + esc(TC.t('fb')) + ' ↗</a>' +
          '</div><p class="fine inv-fine">bbv.com.bo · facebook.com/BolsaBBV, enlazado desde la web oficial de la BBV</p></div>' +
          '<aside class="inv-card"><h2>La BBV hoy</h2><p class="muted">Tasas en bolivianos publicadas en su portada el ' + esc(V.snapshot.date) + '.</p>' +
            '<dl class="inv-dl">' + V.snapshot.rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>' +
            ext(V.opportunities, 'Ver oportunidades de inversión ↗') + '</aside></div>' +
      '</div></section>' +
      '<section class="band"><div class="wrap"><div class="sec-head"><h2>Cómo empezar</h2></div><div class="steps">' +
        [['1', 'Elige una agencia de bolsa', 'Solo las agencias autorizadas por ASFI pueden comprar por ti. La BBV publica la lista de participantes del mercado.'],
         ['2', 'Define tu perfil', 'Cuánto puedes invertir, por cuánto tiempo y cuánto riesgo aceptas. La agencia te asesora.'],
         ['3', 'Compra y cobra', 'Elige un bono o pagaré, recibe tus intereses y tu capital al vencimiento.']]
          .map(function (x) { return '<div class="step"><b>' + x[0] + '</b><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div>'; }).join('') +
      '</div><p class="row-btns">' + ext(V.learn, 'Cartilla informativa de la BBV ↗') + '<a class="link" href="#bonos">Ver bonos de bancos en venta →</a></p></div></section>';
  };
})(window.TC);
