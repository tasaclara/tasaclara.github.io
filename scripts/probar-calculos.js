#!/usr/bin/env node
/* Prueba de los cálculos de ganancia y cuota (sin dependencias).
 * Los pares tasa nominal / TEP son del tarifario público del Banco Económico (vigente 29/06/2026):
 * con la TEP se debe ganar lo mismo que con la tasa nominal por los días del plazo.
 * Uso:  node scripts/probar-calculos.js */
'use strict';
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
global.window = globalThis;
['js/config.js', 'js/utils.js', 'js/calc.js'].forEach((f) => require(path.join(ROOT, f)));
const C = globalThis.TC.calc;

const errors = [];
let checked = 0;
function near(name, got, want, tol) {
  checked++;
  if (!(Math.abs(got - want) <= tol)) errors.push(name + ': salió ' + got + ', se esperaba ' + want);
}

// [días, tasa nominal %, TEP %]
[[60, 0.20, 0.2002], [90, 1.20, 1.2054], [180, 1.50, 1.5056], [360, 1.50, 1.5], [540, 2.00, 1.9901], [720, 4.00, 3.9230], [1080, 4.06, 3.9055], [1440, 2.85, 2.7357]]
  .forEach(([d, nominal, tep]) => near('DPF a ' + d + ' días', C.effectiveGain(50000, tep, d), 50000 * nominal / 100 * d / 360, 0.3));

const dpf = (rate, term) => C.compute({ calc: 'deposit', term: { unit: 'dias' } }, { currencies: ['BOB'], rateTable: { BOB: { [term]: rate } } }, { currency: 'BOB', amount: 50000, term });
near('DPF en la web, 360 días', dpf(10, 360).primary.value, 5000, 0.001);
near('DPF en la web, 720 días', dpf(10, 720).primary.value, 10500, 0.001);
near('DPF en la web, total 720 días', dpf(10, 720).metrics.find((m) => m.key === 'total').value, 60500, 0.001);

const ahorro = C.compute({ calc: 'savings' }, { currencies: ['BOB'], rate: { BOB: 3 } }, { currency: 'BOB', amount: 10000 });
near('Ahorro a 12 meses', ahorro.primary.value, 300, 0.001);

// Préstamo: las cuotas, descontadas a la tasa efectiva, deben devolver el capital
const s = C.loanSchedule(30000, 15, 36, 0);
let pv = 0;
for (let k = 1; k <= 36; k++) pv += s.cuota / Math.pow(1.15, k / 12);
near('Préstamo a 36 meses', pv, 30000, 0.01);
near('Préstamo con tasa cero', C.loanSchedule(1200, 0, 12, 0).cuota, 100, 0.001);

if (errors.length) { console.error('Cálculo incorrecto:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log('Cálculos correctos en ' + checked + ' comprobaciones');
