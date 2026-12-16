#!/usr/bin/env node
/* Validador financiero de TasaClara (Node 18+, sin dependencias).
 *
 * Revisa js/data/live-data.js y data/live-data.json ANTES de guardarlos o publicarlos:
 *  - Estructura completa (fuentes, semana, vigencia, tasas por entidad).
 *  - Tasas anormales (negativas, imposibles o fuera de rango habitual).
 *  - Datos incompletos o duplicados (entidades, productos, novedades).
 *  - Errores de extracción (semana ilegible, menos entidades que antes, dólar fuera de rango).
 *  - Cambios inesperados frente a la versión anterior (--prev archivo.json).
 *  - Datos viejos: tasas de hace más de 21 días o una fuente que lleva días fallando.
 *
 * Resultado: "errores" bloquean (código de salida 1: no se guarda ni se publica);
 * "avisos" se informan pero no bloquean (código 0).
 *
 * Uso:  node scripts/validate-data.js
 *       node scripts/validate-data.js --prev /tmp/anterior.json
 *       node scripts/validate-data.js --json       (informe en JSON)            */
'use strict';
const fs = require('fs');
const path = require('path');
const { boDate, parseWeek, daysBetween } = require('./lib/dates');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const argVal = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };

/* Umbrales (en puntos porcentuales salvo que se indique) */
const LIMITS = {
  act: { max: 60, warn: 45 },          // tasas activas efectivas
  pas: { max: 25, warn: 15 },          // tasas pasivas efectivas
  jumpWarn: 5,                         // cambio semanal de una tasa que se avisa
  minEntities: 15,                     // entidades mínimas en la publicación del BCB
  entityDrop: 0.2,                     // caída máxima de entidades frente a la versión anterior
  fx: { min: 5, max: 40, jump: 0.15 }, // dólar oficial Bs/USD y variación máxima (15 %)
  staleRatesDays: 21,                  // la semana del BCB no debería tener más de 3 semanas
  sourceFailDays: 3                    // días seguidos fallando antes de avisar
};

function loadJs(file) {
  const p = path.resolve(file);
  delete require.cache[require.resolve(p)];
  return require(p);
}

function validate(live, prev, opts = {}) {
  const errors = [], warnings = [];
  const E = (m) => errors.push(m), W = (m) => warnings.push(m);
  const today = opts.today || boDate();
  const isNum = (v) => typeof v === 'number' && Number.isFinite(v);
  const isDate = (s) => typeof s === 'string' && !Number.isNaN(Date.parse(s));

  if (!live || typeof live !== 'object') { E('No hay datos.'); return { errors, warnings }; }
  if (!isDate(live.generatedAt)) E('generatedAt falta o no es una fecha válida.');

  /* ---- Tasas del BCB ---- */
  const R = live.rates;
  if (!R || !R.byKey) E('Faltan las tasas del BCB (rates.byKey).');
  else {
    if (!R.source || !R.page || !R.file) E('Las tasas no indican su fuente (source, page, file).');
    const w = parseWeek(R.week);
    if (!w) E('No se entiende la semana de la publicación: "' + R.week + '".');
    else {
      if (R.validFrom && (R.validFrom !== w.validFrom || R.validTo !== w.validTo)) E('La vigencia guardada (' + R.validFrom + ' a ' + R.validTo + ') no coincide con "' + R.week + '".');
      if (w.validFrom > today) E('La semana de las tasas empieza en el futuro (' + w.validFrom + ').');
      const age = daysBetween(w.validTo, today);
      if (age > LIMITS.staleRatesDays) W('Las tasas son de hace ' + age + ' días (' + R.week + '). Revisa si el BCB publicó algo nuevo.');
    }
    const keys = Object.keys(R.byKey);
    if (keys.length < LIMITS.minEntities) E('Solo ' + keys.length + ' entidades en la publicación (mínimo ' + LIMITS.minEntities + '): posible error al leer el Excel.');
    const seen = new Set();
    keys.forEach((k) => {
      const norm = k.trim().toUpperCase();
      if (seen.has(norm)) E('Entidad duplicada en las tasas: ' + k); seen.add(norm);
      const e = R.byKey[k];
      [['act', 5], ['pas', 9]].forEach(([kind, len]) => {
        ['BOB', 'USD'].forEach((cur) => {
          const arr = e && e[kind] && e[kind][cur];
          if (!Array.isArray(arr) || arr.length !== len) { E(k + ': ' + kind + '.' + cur + ' incompleto (se esperaban ' + len + ' valores).'); return; }
          arr.forEach((v, i) => {
            if (!isNum(v) || v < 0) E(k + ': valor inválido en ' + kind + '.' + cur + '[' + i + '] = ' + v);
            else if (v > LIMITS[kind].max) E(k + ': tasa imposible ' + v + ' % en ' + kind + '.' + cur + '[' + i + '].');
            else if (v > LIMITS[kind].warn) W(k + ': tasa muy alta ' + v + ' % en ' + kind + '.' + cur + '[' + i + '].');
          });
        });
      });
      const all = ['act', 'pas'].flatMap((kind) => ['BOB', 'USD'].flatMap((c) => (e && e[kind] && e[kind][c]) || []));
      if (all.length && all.every((v) => v === 0)) W(k + ': no reportó ninguna tasa esa semana (todo en 0).');
    });

    /* Cambios inesperados frente a la versión anterior */
    if (prev && prev.rates && prev.rates.byKey) {
      const pk = Object.keys(prev.rates.byKey);
      if (pk.length && keys.length < pk.length * (1 - LIMITS.entityDrop)) E('Las entidades bajaron de ' + pk.length + ' a ' + keys.length + ': posible error de extracción.');
      const pw = parseWeek(prev.rates.week);
      if (pw && w && w.validFrom < pw.validFrom) E('La nueva publicación (' + R.week + ') es más antigua que la anterior (' + prev.rates.week + ').');
      if (prev.rates.file !== R.file) {
        keys.forEach((k) => {
          const a = prev.rates.byKey[k], b = R.byKey[k];
          if (!a || !b) return;
          ['act', 'pas'].forEach((kind) => ['BOB', 'USD'].forEach((cur) => ((b[kind] && b[kind][cur]) || []).forEach((v, i) => {
            const o = a[kind] && a[kind][cur] && a[kind][cur][i];
            if (o > 0 && v > 0 && Math.abs(v - o) >= LIMITS.jumpWarn) W(k + ': ' + kind + '.' + cur + '[' + i + '] cambió de ' + o + ' % a ' + v + ' % en una semana.');
          })));
        });
      } else if (JSON.stringify(prev.rates.byKey) !== JSON.stringify(R.byKey)) E('Las tasas cambiaron sin una publicación nueva del BCB (mismo archivo).');
    }
  }

  /* ---- Dólar oficial ---- */
  const X = live.exchangeRate;
  if (!X || !isNum(X.value)) E('Falta el tipo de cambio oficial.');
  else {
    if (X.value < LIMITS.fx.min || X.value > LIMITS.fx.max) E('Tipo de cambio fuera de rango: Bs ' + X.value + '.');
    const pv = prev && prev.exchangeRate && prev.exchangeRate.value;
    if (pv && Math.abs(X.value - pv) / pv > LIMITS.fx.jump) E('El dólar oficial cambió más de ' + LIMITS.fx.jump * 100 + ' % (Bs ' + pv + ' → ' + X.value + '): confirma antes de publicar.');
    if (!X.vigencia) W('El tipo de cambio no indica su vigencia.');
  }

  /* ---- Productos detectados en webs oficiales ---- */
  const cats = opts.categories ? new Set(opts.categories) : null;
  const ents = opts.entities ? new Set(opts.entities) : null;
  const ids = new Set(), urls = new Set();
  (live.catalog || []).forEach((c, i) => {
    const where = 'Producto #' + i + ' (' + (c && c.name) + ')';
    if (!c || !c.id || !c.url || !c.name || !c.entity || !c.cat) { E(where + ': datos incompletos.'); return; }
    if (ids.has(c.id)) E(where + ': id duplicado ' + c.id); ids.add(c.id);
    if (urls.has(c.url)) E(where + ': enlace duplicado ' + c.url); urls.add(c.url);
    if (!/^https?:\/\//i.test(c.url)) E(where + ': enlace no válido ' + c.url);
    if (cats && !cats.has(c.cat)) E(where + ': categoría desconocida "' + c.cat + '".');
    if (ents && !ents.has(c.entity)) E(where + ': entidad desconocida "' + c.entity + '".');
    if (!isDate(c.firstSeen)) E(where + ': fecha firstSeen inválida.');
    else if (c.firstSeen > today) E(where + ': fecha firstSeen en el futuro.');
  });
  if (prev && prev.catalog && prev.catalog.length > 20 && (live.catalog || []).length < prev.catalog.length * 0.5) W('El catálogo bajó de ' + prev.catalog.length + ' a ' + (live.catalog || []).length + ' productos.');

  /* ---- Novedades ---- */
  const chIds = new Set();
  (live.changes || []).forEach((c, i) => {
    if (!c || !c.id || !c.title || !c.cat || !isDate(c.date)) { E('Novedad #' + i + ': datos incompletos.'); return; }
    if (chIds.has(c.id)) E('Novedad duplicada: ' + c.id); chIds.add(c.id);
    if (cats && !cats.has(c.cat)) E('Novedad ' + c.id + ': categoría desconocida "' + c.cat + '".');
  });

  /* ---- Estado de las fuentes ---- */
  const S = live.status && live.status.sources;
  if (!S) W('Los datos no traen el estado de las fuentes (status). Se completa en la próxima actualización.');
  else Object.keys(S).forEach((k) => {
    const s = S[k];
    if (s.status === 'error') {
      const since = s.lastSuccessAt || s.updatedAt;
      const d = since ? daysBetween(since.slice(0, 10), today) : null;
      if (d == null || d >= LIMITS.sourceFailDays) W('La fuente "' + k + '" falla' + (d != null ? ' desde hace ' + d + ' días' : '') + ': ' + (s.error || 'sin detalle'));
    }
  });

  return { errors, warnings };
}

function main() {
  const jsFile = path.join(ROOT, 'js/data/live-data.js'), jsonFile = path.join(ROOT, 'data/live-data.json');
  const r = { errors: [], warnings: [] };
  let live = null;
  try { live = loadJs(jsFile); } catch (e) { r.errors.push('js/data/live-data.js no se puede cargar: ' + e.message); }
  let prev = null;
  const prevFile = argVal('--prev');
  if (prevFile) { try { prev = JSON.parse(fs.readFileSync(prevFile, 'utf8')); } catch (e) { prev = null; } }
  if (live) {
    const { categories } = require(path.join(ROOT, 'js/data/categories.js'));
    const { entities } = require(path.join(ROOT, 'js/data/entities.js'));
    const v = validate(live, prev, { categories: categories.map((c) => c.id), entities: entities.map((e) => e.id) });
    r.errors.push(...v.errors); r.warnings.push(...v.warnings);
    try {
      if (JSON.stringify(JSON.parse(fs.readFileSync(jsonFile, 'utf8'))) !== JSON.stringify(live)) r.errors.push('data/live-data.json no coincide con js/data/live-data.js.');
    } catch (e) { r.errors.push('No se pudo leer data/live-data.json: ' + e.message); }
  }

  if (args.includes('--json')) console.log(JSON.stringify(r, null, 2));
  else {
    console.log('Validación de datos: ' + r.errors.length + ' error(es), ' + r.warnings.length + ' aviso(s)');
    r.errors.forEach((m) => console.log('  ERROR  ' + m));
    r.warnings.forEach((m) => console.log('  AVISO  ' + m));
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    const md = '## Validación de datos\n\n' + (r.errors.length ? '**' + r.errors.length + ' error(es): no se publica.**\n\n' : '**Sin errores.**\n\n') +
      r.errors.map((m) => '- ❌ ' + m).join('\n') + '\n' + r.warnings.map((m) => '- ⚠️ ' + m).join('\n') + '\n';
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);
  }
  if (process.env.GITHUB_ACTIONS) {
    r.warnings.forEach((m) => console.log('::warning title=Datos::' + m.replace(/[\r\n]/g, ' ')));
    r.errors.forEach((m) => console.log('::error title=Datos::' + m.replace(/[\r\n]/g, ' ')));
  }
  process.exitCode = r.errors.length ? 1 : 0;
}

if (require.main === module) main();
module.exports = { validate, LIMITS };
