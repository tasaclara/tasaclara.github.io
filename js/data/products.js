/* Construye el catálogo de productos a partir de DATOS REALES:
 *  - Tasas: publicación semanal del BCB (js/data/live-data.js, generado por scripts/update-data.js).
 *  - Entidades y webs oficiales: js/data/entities.js.
 *  - Productos encontrados en las webs oficiales por el actualizador: live.catalog.
 * No se inventan tasas: si una entidad no reportó operaciones, el producto no aparece
 * con tasa; los productos sin tasa pública (tarjetas, seguros) se muestran como
 * "Consultar en la web oficial". */
(function (root) {
  function build(entities, live) {
    var R = live.rates, products = [];
    var week = R.week, src = R.file;
    var byId = {}; entities.forEach(function (e) { byId[e.id] = e; });

    /* Página de producto encontrada por el actualizador (si existe) */
    function productPage(entityId, cat) {
      var hit = (live.catalog || []).filter(function (c) { return c.entity === entityId && c.cat === cat; })[0];
      return hit ? hit.url : null;
    }
    function nz(v) { return v > 0 ? v : null; }
    function push(p) {
      var e = byId[p.entity];
      p.currencies = p.currencies || ['BOB'];
      p.updated = p.updated || week;
      p.sourceUrl = p.sourceUrl || src;
      p.productUrl = productPage(p.entity, p.cat);
      p.applyUrl = p.applyUrl || p.productUrl || (e && e.website) || null;
      p.requirements = p.requirements || ['Consulta los requisitos vigentes en la web oficial de la entidad'];
      p.benefits = p.benefits || []; p.pros = p.pros || []; p.cons = p.cons || [];
      products.push(p);
    }

    var LOANS = [
      ['prestamos-personales', 3, 'Crédito de consumo', 'Tasa efectiva promedio ponderada de los créditos de CONSUMO desembolsados por la entidad en la semana.'],
      ['creditos-vehiculares', 3, 'Crédito para vehículo (consumo)', 'El BCB no publica una tasa separada para vehículos: se usa la tasa promedio de CONSUMO de la entidad como referencia.'],
      ['creditos-hipotecarios', 4, 'Crédito de vivienda', 'Tasa efectiva promedio ponderada de los créditos de VIVIENDA (incluye vivienda de interés social y otras).'],
      ['otros', 2, 'Microcrédito', 'Tasa efectiva promedio ponderada de MICROCRÉDITOS de la semana.'],
      ['otros', 1, 'Crédito PYME', 'Tasa efectiva promedio ponderada de créditos PYME de la semana.']
    ];

    entities.forEach(function (e) {
      var r = e.bcbKey && R.byKey[e.bcbKey];
      if (!r) return;
      LOANS.forEach(function (L) {
        var bob = nz(r.act.BOB[L[1]]), usd = nz(r.act.USD[L[1]]);
        if (!bob && !usd) return;
        var cur = []; if (bob) cur.push('BOB'); if (usd) cur.push('USD');
        push({ id: L[0] + '-' + e.id + '-' + L[1], cat: L[0], entity: e.id, name: L[2], subtype: L[2], currencies: cur,
          rate: { BOB: bob, USD: usd }, rateKind: 'TEA prom.', fees: 'Incluida en la tasa efectiva (cargos financieros). Seguros y otros gastos: ver tarifario de la entidad.',
          conditions: L[3] + ' Es un promedio: tu tasa final depende de tu evaluación, monto, plazo y garantías.',
          pros: bob ? [] : ['Opera en dólares esta semana'] });
      });
      var pb = r.pas.BOB, pu = r.pas.USD;
      var TERMS = [30, 60, 90, 180, 360, 720, 1080, 1440];
      var tb = {}, tu = {}, anyB = false, anyU = false;
      TERMS.forEach(function (t, i) { if (pb[i + 1] > 0) { tb[t] = pb[i + 1]; anyB = true; } if (pu[i + 1] > 0) { tu[t] = pu[i + 1]; anyU = true; } });
      if (anyB || anyU) {
        push({ id: 'dpf-' + e.id, cat: 'dpf', entity: e.id, name: 'Depósito a Plazo Fijo', currencies: [].concat(anyB ? ['BOB'] : [], anyU ? ['USD'] : []),
          rateTable: { BOB: anyB ? tb : null, USD: anyU ? tu : null }, rate: { BOB: tb[360] || null, USD: tu[360] || null }, rateKind: 'Tasa efectiva prom.',
          fees: 'Sin comisión de apertura habitual; confirma condiciones de cancelación anticipada.',
          conditions: 'Tasas efectivas promedio pagadas por la entidad en DPF de la semana, por plazo. Un plazo sin dato significa que no hubo operaciones a ese plazo.' });
      }
      if (pb[0] > 0 || pu[0] > 0) {
        push({ id: 'ahorro-' + e.id, cat: 'cuentas-ahorro', entity: e.id, name: 'Caja de ahorro', currencies: [].concat(pb[0] > 0 ? ['BOB'] : [], pu[0] > 0 ? ['USD'] : []),
          rate: { BOB: nz(pb[0]), USD: nz(pu[0]) }, rateKind: 'Tasa efectiva prom.', fees: 'Consulta costos de mantenimiento y tarjeta de débito en el tarifario oficial.',
          conditions: 'Tasa efectiva promedio pagada en cajas de ahorro durante la semana (puede variar según el saldo).' });
      }
    });

    /* Productos sin tasa en la publicación del BCB: se listan con enlace oficial */
    function info(cat, entity, name, conditions) {
      if (!byId[entity]) return;
      push({ id: cat + '-' + entity, cat: cat, entity: entity, name: name, info: true, rateKind: '—', fees: 'Consulta tarifas y costos en la web oficial.', conditions: conditions });
    }
    /* Tarjetas de crédito y débito: datos de las webs oficiales (js/data/cards.js) */
    var CARDS = root.TC && root.TC.data && root.TC.data.cards ? { cards: root.TC.data.cards, unread: root.TC.data.cardsUnread }
      : (typeof require === 'function' ? require('./cards.js') : { cards: [], unread: [] });
    var KIND = { credito: 'Crédito', debito: 'Débito', prepago: 'Prepago' };
    CARDS.cards.forEach(function (c, i) {
      if (!byId[c.entity]) return;
      var fees = [];
      if (c.maint != null) fees.push(c.maint ? 'Mantenimiento: Bs. ' + c.maint + ' al mes' : 'Sin costo de mantenimiento publicado');
      fees.push('Revisa el tarifario oficial para emisión, reposición y seguros.');
      push({ id: 'card-' + c.entity + '-' + i, cat: 'tarjetas-credito', entity: c.entity, name: c.name, card: true, kind: c.kind, kindLabel: KIND[c.kind],
        network: c.network, rate: { BOB: c.rate }, maint: c.maint, minIncome: c.minIncome, limitMin: c.limitMin, limitMax: c.limitMax,
        rateKind: 'tasa anual', benefits: c.notes, warnings: c.warnings, fees: fees.join(' '), updated: c.checked, sourceUrl: c.url, applyUrl: c.url, sourceLabel: c.source,
        conditions: 'Tarjeta de ' + KIND[c.kind].toLowerCase() + (c.network ? ' ' + c.network : '') + '. Datos publicados en ' + (c.source === 'Web oficial' ? 'la web oficial' : 'el ' + c.source.toLowerCase()) + ' de la entidad, revisados el ' + c.checked + '. Lo que no aparece es porque la entidad no lo publica allí.' });
    });
    /* Crédito preferencial para autos eléctricos e híbridos (js/data/programs.js) */
    var GREEN = root.TC && root.TC.data && root.TC.data.green ? root.TC.data.green
      : (typeof require === 'function' ? require('./programs.js').green : { loans: [] });
    GREEN.loans.forEach(function (g) {
      if (!byId[g.entity]) return;
      push({ id: 'eco-' + g.entity, cat: 'creditos-vehiculares', entity: g.entity, name: g.name, green: true, currencies: ['BOB'],
        rate: { BOB: g.rate }, rateKind: 'tasa publicada', termMin: 12, termMax: g.termMax, minIncome: g.minIncome || null, downPayment: g.down,
        benefits: ['Auto eléctrico o híbrido'].concat(g.notes.slice(0, 1)), pros: g.notes, updated: GREEN.checked, sourceUrl: g.url, applyUrl: g.url,
        fees: 'Seguro de desgravamen y seguro del vehículo según el tarifario del banco.',
        conditions: g.rateNote + '. ' + g.normal + '. Para: ' + g.vehicles + '. Publicado en la web oficial del banco, revisado el ' + GREEN.checked + '.' });
    });
    (GREEN.reported || []).forEach(function (g) {
      if (!byId[g.entity]) return;
      push({ id: 'eco-' + g.entity, cat: 'creditos-vehiculares', entity: g.entity, name: g.name, green: true, info: true, rateKind: '—',
        benefits: ['Auto eléctrico o híbrido', 'Tasa por confirmar'], updated: GREEN.checked, sourceUrl: g.sources[0][1], applyUrl: g.url,
        fees: 'Confirma tasa, seguros y comisiones en el banco.',
        conditions: g.rateLabel + ': ' + g.rateText + '. ' + g.rateNote + ' Para: ' + g.vehicles + '. ' + g.notes.join('. ') + '.' });
    });
    CARDS.unread.forEach(function (x) {
      info('tarjetas-credito', x.entity, 'Tarjetas de crédito y débito', x.note);
    });
    info('soat', 'univida', 'SOAT 2026', 'El SOAT es obligatorio y su tarifa la fija la APS según tipo y uso del vehículo; se compra en UNIVida (web, app y puntos de venta).');
    ['alianza', 'bisaseguros', 'lbc', 'credinform', 'crediseguro', 'fortalezaseg', 'illimani', 'msc', 'nacional'].forEach(function (id) {
      info('seguros-vehiculares', id, 'Seguro automotor', 'Aseguradora de seguros generales autorizada por la APS. Pide una cotización con el valor de tu vehículo y compara deducible y coberturas.');
    });
    ['alianza', 'lbc', 'crediseguro', 'fortalezaseg', 'nacional', 'vitalicia'].forEach(function (id) {
      info('seguros-vida', id, 'Seguro de vida', 'Aseguradora de personas autorizada por la APS. Solicita la cotización según tu edad y suma asegurada.');
    });
    ['alianza', 'lbc', 'crediseguro', 'nacional'].forEach(function (id) {
      info('seguros-salud', id, 'Seguro de salud', 'Aseguradora de personas autorizada por la APS. Consulta si ofrece planes de salud individuales o familiares.');
      info('seguros-viaje', id, 'Seguro de viaje / asistencia', 'Aseguradora de personas autorizada por la APS. Consulta disponibilidad de seguros de viaje y su cobertura médica.');
    });
    info('pensiones', 'gestora', 'Aportes al Sistema Integral de Pensiones', 'La Gestora administra los aportes obligatorios y voluntarios de largo plazo. Consulta tu estado de cuenta y cómo hacer aportes voluntarios.');

    /* Productos nuevos encontrados por el actualizador en las webs oficiales */
    (live.catalog || []).forEach(function (c) {
      if (!c.isNew) return;
      push({ id: 'web-' + c.id, cat: c.cat, entity: c.entity, name: c.name, info: true, isNew: true, rateKind: '—', updated: c.firstSeen,
        fees: 'Consulta en la web oficial.', conditions: 'Producto detectado automáticamente en la web oficial de la entidad el ' + c.firstSeen + '. Revisa sus condiciones allí.', sourceUrl: c.url });
    });
    return products;
  }

  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.buildProducts = build;
  if (root.TC.data.entities && root.TC.data.live) root.TC.data.products = build(root.TC.data.entities, root.TC.data.live);
  var L = root.TC.data.live;
  if (root.TC.config && L) {
    if (L.exchangeRate && L.exchangeRate.value) root.TC.config.exchangeRate = L.exchangeRate.value;
    root.TC.config.sampleDataNotice = 'Tasas oficiales del BCB (' + L.rates.week + '): promedios ponderados reportados por cada entidad, no ofertas personalizadas.';
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { build: build };
})(typeof window !== 'undefined' ? window : globalThis);
