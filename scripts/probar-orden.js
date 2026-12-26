#!/usr/bin/env node
/* Prueba del orden de resultados (sin dependencias).
 * DPF y ahorro: primero la tasa más alta. Créditos y tarjetas: primero la más baja.
 * Uso:  node scripts/probar-orden.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..');

/* Navegador mínimo para cargar los mismos archivos que usa la web */
const el = { style: {}, setAttribute() {}, appendChild() {}, addEventListener() {} };
const window = {
  addEventListener() {}, location: { search: '', hash: '', protocol: 'https:' }, navigator: {},
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
  document: { documentElement: el, body: el, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], createElement: () => el },
  console, setTimeout, clearTimeout, URLSearchParams, Intl
};
window.window = window; window.self = window;
vm.createContext(window);
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
for (const [, src] of html.matchAll(/<script src="(js\/[^"]+)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, src), 'utf8'), window, { filename: src });
  if (src === 'js/views/search.js') break;
}

const TC = window.TC;
const HIGH_FIRST = ['dpf', 'cuentas-ahorro'];
const errors = [];
let checked = 0;

function check(cat, list, currency, term) {
  for (const sort of ['best', 'rate']) {
    const q = Object.assign(TC.search.defaults(cat), { currency, sort });
    if (term) q.term = term;
    const rates = TC.search.results(cat, q, list).filter((x) => x.r.eligible).map((x) => x.r.rate);
    const dir = HIGH_FIRST.includes(cat.id) ? -1 : 1;
    const bad = rates.some((r, i) => i && r != null && (rates[i - 1] == null || dir * (r - rates[i - 1]) < 0));
    checked++;
    if (bad) errors.push([cat.id, currency, term || '', sort, rates.join(', ')].join(' '));
  }
}

for (const cat of TC.data.categories) {
  if (cat.calc === 'info') continue;
  const list = TC.data.products.filter((p) => p.cat === cat.id);
  if (!list.length) errors.push(cat.id + ': sin productos');
  for (const currency of cat.currencies) {
    for (const term of cat.term ? cat.term.options : [null]) {
      check(cat, list, currency, term);
      check(cat, list.slice().reverse(), currency, term); // el orden de entrada no debe influir
    }
  }
}
if (errors.length) { console.error('Orden incorrecto:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('Orden correcto en ' + checked + ' búsquedas');
