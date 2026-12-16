#!/usr/bin/env node
/* Actualizador automático de TasaClara Bolivia (Node 18+, sin dependencias).
 *
 * Qué hace en cada ejecución:
 *  1. Tasas: busca en https://www.bcb.gob.bo/?q=tasas_interes la publicación semanal más
 *     reciente ("PUBLICACION ... TASAS ACT Y PAS.xlsx"), la descarga y extrae las tasas
 *     efectivas de cada entidad (créditos, DPF y cajas de ahorro).
 *  2. Dólar: lee el tipo de cambio oficial del BCB.
 *  3. Productos nuevos: visita la web oficial de cada entidad (entities.js, crawl: true),
 *     reúne los enlaces a productos (créditos, DPF, ahorro, tarjetas, seguros, SOAT…) y
 *     compara con la ejecución anterior. Lo nuevo se marca "Nuevo", aparece en la app con
 *     su botón "Solicitar" a esa página y genera una alerta.
 *  4. Guarda todo en js/data/live-data.js (lo usa la app) y data/live-data.json (API).
 *
 * Si una fuente falla, conserva los datos anteriores de esa fuente y lo informa.
 *
 * Uso:  node scripts/update-data.js            (todo)
 *       node scripts/update-data.js --no-crawl (solo tasas y dólar)
 * Programación: GitHub Actions (.github/workflows/actualizar-datos.yml), cron del servidor
 *       o UPDATE_EVERY_HOURS en server/server.js. */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const { parseWorkbook } = require('./lib/bcb-xlsx');
const { classifyLinks } = require('./lib/crawl');

const ROOT = path.resolve(__dirname, '..');
const OUT_JS = path.join(ROOT, 'js/data/live-data.js');
const OUT_JSON = path.join(ROOT, 'data/live-data.json');
const BCB_PAGE = 'https://www.bcb.gob.bo/?q=tasas_interes';
const BCB_TCO = 'https://www.bcb.gob.bo/bcb_tco_publico_ultima_cotizacion.php';
const UA = 'Mozilla/5.0 (compatible; TasaClaraBot/1.0; comparador informativo)';
const NEW_DAYS = 30; // días que un producto se muestra como "Nuevo"
const args = process.argv.slice(2);

const log = (...a) => console.log('[actualizador]', ...a);
const { boDate, boISO, parseWeek, parseDayMonthYear } = require('./lib/dates');
const today = () => boDate(); // fecha de Bolivia (UTC-4), no la de UTC
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);

async function get(url, as = 'text') {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 30000);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: '*/*' }, signal: ctrl.signal, redirect: 'follow' });
    if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + url);
    return as === 'buffer' ? new Uint8Array(await r.arrayBuffer()) : await r.text();
  } finally { clearTimeout(t); }
}

function loadPrevious() {
  try { delete require.cache[require.resolve(OUT_JS)]; return require(OUT_JS); } catch (e) { return null; }
}

async function updateRates(prev) {
  const html = await get(BCB_PAGE);
  const links = [...html.matchAll(/href="([^"]*TASAS[^"]*ACT[^"]*PAS[^"]*\.xlsx)"/gi)].map((m) => m[1]);
  if (!links.length) throw new Error('No se encontró la publicación semanal en la página del BCB');
  const file = new URL(links[0].replace(/ /g, '%20'), 'https://www.bcb.gob.bo/').href;
  if (prev && prev.rates && prev.rates.file === file) {
    log('Tasas: sin publicación nueva (' + prev.rates.week + ')');
    const w = prev.rates.validFrom ? null : parseWeek(prev.rates.week); // completa datos de versiones antiguas
    return w ? Object.assign({}, prev.rates, w) : prev.rates;
  }
  const buf = await get(file, 'buffer');
  const wb = await parseWorkbook(buf, async (d) => zlib.inflateRawSync(Buffer.from(d)));
  log('Tasas: ' + wb.week + ' · ' + Object.keys(wb.byKey).length + ' entidades');
  const w = parseWeek(wb.week);
  if (!w) throw new Error('No se pudo leer la semana de la publicación ("' + wb.week + '")');
  return Object.assign({ source: 'Banco Central de Bolivia - Información sobre el interés (tasas activas y pasivas efectivas)', page: BCB_PAGE, file, week: wb.week },
    w, { fetchedAt: boISO(), reference: wb.reference, byKey: wb.byKey });
}

async function updateExchange() {
  const html = await get(BCB_TCO);
  const v = (html.match(/Bs\s*([\d.,]+)\s*\/\s*\$us/) || [])[1];
  if (!v) throw new Error('No se encontró el tipo de cambio');
  const vig = ((html.match(/VIGENCIA:\s*([^<\n]+)/) || [])[1] || '').trim().toLowerCase();
  log('Dólar oficial: Bs ' + v + ' (' + vig + ')');
  const value = parseFloat(v.replace(/\./g, '').replace(',', '.'));
  if (!(value > 0)) throw new Error('Tipo de cambio ilegible: ' + v);
  return { value, vigencia: vig, validFrom: parseDayMonthYear(vig), fetchedAt: boISO(), source: 'Banco Central de Bolivia - Tipo de cambio oficial (TCO)', url: BCB_TCO };
}

/* Revisa la web oficial de cada entidad y detecta productos nuevos */
async function crawlProducts(entities, prevCatalog) {
  const byUrl = new Map((prevCatalog || []).map((c) => [c.url, c]));
  const first = !prevCatalog || !prevCatalog.length; // primera vez: nada se marca como nuevo
  const catalog = [], fresh = [], failed = [];
  for (const e of entities.filter((x) => x.crawl && x.website)) {
    const pages = [e.website].concat(e.productPages || []);
    const found = new Map();
    for (const page of pages) {
      try {
        const html = await get(page);
        classifyLinks(html, page, e).forEach((l) => { if (!found.has(l.url)) found.set(l.url, l); });
      } catch (err) { log('Aviso: no se pudo leer ' + page + ' (' + err.message + ')'); }
    }
    if (!found.size) { // sin acceso: conserva lo anterior de esa entidad
      (prevCatalog || []).filter((c) => c.entity === e.id).forEach((c) => catalog.push(c));
      failed.push(e.id);
      continue;
    }
    for (const l of found.values()) {
      const old = byUrl.get(l.url);
      const firstSeen = old ? old.firstSeen : today();
      const baseline = old ? !!old.baseline : first; // lo visto en la primera revisión no cuenta como "nuevo"
      const isNew = !baseline && (Date.parse(today()) - Date.parse(firstSeen)) / 864e5 <= NEW_DAYS;
      const item = { id: hash(l.url), entity: e.id, cat: l.cat, name: l.name, url: l.url, firstSeen, baseline, isNew };
      catalog.push(item);
      if (!old && !first) fresh.push(item);
    }
    log(e.name + ': ' + found.size + ' enlaces de productos');
  }
  return { catalog, fresh, failed };
}

/* Cambios de tasa relevantes entre la publicación anterior y la nueva */
function rateChanges(prevRates, rates, entities) {
  if (!prevRates || prevRates.file === rates.file) return [];
  const out = [], WATCH = [['act', 3, 'prestamos-personales', 'consumo'], ['act', 4, 'creditos-hipotecarios', 'vivienda'], ['pas', 5, 'dpf', 'DPF a 360 días']];
  entities.filter((e) => e.bcbKey).forEach((e) => {
    const a = prevRates.byKey[e.bcbKey], b = rates.byKey[e.bcbKey];
    if (!a || !b) return;
    WATCH.forEach(([kind, i, cat, label]) => {
      const o = a[kind].BOB[i], n = b[kind].BOB[i];
      if (o > 0 && n > 0 && Math.abs(n - o) >= 0.25) {
        out.push({ id: 'r-' + hash(rates.file + e.id + cat), type: 'tasa', entity: e.id, cat, date: today(),
          title: (n < o ? 'Bajó' : 'Subió') + ' la tasa de ' + label + ' en ' + e.name, text: o.toFixed(2) + ' % → ' + n.toFixed(2) + ' % (' + rates.week + ')' });
      }
    });
  });
  return out;
}

function write(live) {
  const body = '/* ARCHIVO GENERADO por scripts/update-data.js — no lo edites a mano.\n' +
    ' * Fuente de tasas: Banco Central de Bolivia, "Información sobre el interés".\n' +
    ' * act = [Empresarial, PYME, Microcrédito, Consumo, Vivienda]\n' +
    ' * pas = [Caja de ahorro, DPF 30, 60, 90, 180, 360, 720, 1080, Mayor] (días). 0 = sin operaciones esa semana. */\n' +
    '(function (root) {\n  var live = ' + JSON.stringify(live, null, 2) + ';\n' +
    '  root.TC = root.TC || {};\n  root.TC.data = root.TC.data || {};\n  root.TC.data.live = live;\n' +
    "  if (typeof module !== 'undefined' && module.exports) module.exports = live;\n" +
    "})(typeof window !== 'undefined' ? window : globalThis);\n";
  fs.writeFileSync(OUT_JS, body);
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(live, null, 2));
}

/* Estado de cada fuente: cuándo se revisó, cuándo trajo datos nuevos y si falló.
 * La app usa esto para NO presentar como recientes datos que no se pudieron renovar. */
function sourceStatus(prevSt, ok, changed, error, now) {
  const st = Object.assign({}, prevSt || {});
  st.checkedAt = now;
  if (ok) { st.status = 'ok'; st.lastSuccessAt = now; if (changed || !st.updatedAt) st.updatedAt = now; delete st.error; }
  else { st.status = 'error'; st.error = String(error).slice(0, 300); }
  return st;
}

async function main() {
  const prev = loadPrevious();
  const { entities } = require(path.join(ROOT, 'js/data/entities.js'));
  const now = boISO();
  const live = { generatedAt: now, status: { checkedAt: now, sources: {} }, rates: prev && prev.rates, exchangeRate: prev && prev.exchangeRate, catalog: (prev && prev.catalog) || [], changes: (prev && prev.changes) || [] };
  const prevSt = (prev && prev.status && prev.status.sources) || {};
  const errors = [];

  try {
    const r = await updateRates(prev);
    live.status.sources.rates = sourceStatus(prevSt.rates, true, !prev || !prev.rates || prev.rates.file !== r.file, null, now);
    live.rates = r;
  } catch (e) { errors.push('tasas: ' + e.message); live.status.sources.rates = sourceStatus(prevSt.rates, false, false, e.message, now); }
  try {
    const x = await updateExchange();
    const changed = !prev || !prev.exchangeRate || prev.exchangeRate.value !== x.value || prev.exchangeRate.vigencia !== x.vigencia;
    live.status.sources.exchange = sourceStatus(prevSt.exchange, true, changed, null, now);
    live.exchangeRate = changed || !prev.exchangeRate.fetchedAt ? x : prev.exchangeRate;
  } catch (e) { errors.push('dólar: ' + e.message); live.status.sources.exchange = sourceStatus(prevSt.exchange, false, false, e.message, now); }

  // Datos guardados por versiones antiguas del actualizador: completa vigencia y fecha de obtención
  if (live.rates && !live.rates.validFrom) Object.assign(live.rates, parseWeek(live.rates.week) || {});
  const legacyAt = prev && prev.generatedAt;
  ['rates', 'exchange'].forEach((k) => { const st = live.status.sources[k]; if (st && !st.updatedAt && legacyAt) st.updatedAt = legacyAt; });
  if (live.exchangeRate && !live.exchangeRate.validFrom) live.exchangeRate.validFrom = parseDayMonthYear(live.exchangeRate.vigencia);

  let newChanges = prev && prev.rates && live.rates ? rateChanges(prev.rates, live.rates, entities) : [];
  if (!args.includes('--no-crawl')) {
    const { catalog, fresh, failed } = await crawlProducts(entities, live.catalog);
    live.catalog = catalog;
    const crawled = entities.filter((x) => x.crawl && x.website).length;
    const ok = failed.length < crawled;
    live.status.sources.catalog = sourceStatus(prevSt.catalog, ok, fresh.length > 0, ok ? null : 'Ninguna web oficial respondió', now);
    live.status.sources.catalog.failedEntities = failed;
    if (failed.length) errors.push('webs sin respuesta: ' + failed.join(', '));
    const name = (id) => (entities.find((e) => e.id === id) || {}).name || id;
    newChanges = newChanges.concat(fresh.map((f) => ({ id: 'p-' + f.id, type: 'nuevo-producto', entity: f.entity, cat: f.cat, date: f.firstSeen, url: f.url,
      title: 'Nuevo producto en ' + name(f.entity) + ': ' + f.name, text: 'Detectado en su web oficial. Puedes solicitarlo desde TasaClara.' })));
  } else if (prevSt.catalog) live.status.sources.catalog = prevSt.catalog;
  const cutoff = Date.parse(today()) - 60 * 864e5;
  live.changes = newChanges.concat(live.changes).filter((c) => Date.parse(c.date) >= cutoff).slice(0, 200);
  live.status.newChanges = newChanges.length;

  if (!live.rates) throw new Error('No hay tasas disponibles (ni nuevas ni anteriores). ' + errors.join(' | '));
  write(live);
  log('Listo. ' + newChanges.length + ' novedad(es). Archivos: js/data/live-data.js y data/live-data.json');
  if (errors.length) { log('Con avisos: ' + errors.join(' | ')); process.exitCode = 2; }
}

if (require.main === module) main().catch((e) => { console.error('[actualizador] Error:', e.message); process.exit(1); });
module.exports = { main };
