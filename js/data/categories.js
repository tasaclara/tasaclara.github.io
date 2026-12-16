/* Categorías de productos financieros y parámetros del buscador.
 * calc: tipo de cálculo usado en js/calc.js
 * amount: configuración del cuadro numérico (montos en Bs.; en USD se dividen por el tipo de cambio)
 * term: opciones de plazo (unit: 'meses' | 'dias' | 'anios') */
(function (root) {
  var categories = [
    { id: 'prestamos-personales', name: 'Préstamos Personales', short: 'préstamo personal', icon: 'cash', calc: 'loan',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Monto del préstamo', min: 1000, max: 350000, step: 1000, def: 20000, presets: [10000, 20000, 50000, 100000] },
      term: { label: 'Plazo', unit: 'meses', options: [12, 24, 36, 48, 60], def: 36 },
      income: true },
    { id: 'tarjetas-credito', name: 'Tarjetas de Crédito y Débito', short: 'tarjeta', icon: 'card', calc: 'cards',
      currencies: ['BOB'], cardFilters: true, income: true },
    { id: 'dpf', name: 'Depósitos a Plazo Fijo (DPF)', short: 'DPF', icon: 'coin', calc: 'deposit',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Monto a depositar', min: 1000, max: 5000000, step: 1000, def: 50000, presets: [10000, 50000, 100000, 500000] },
      term: { label: 'Plazo', unit: 'dias', options: [30, 60, 90, 180, 360, 720, 1080, 1440], def: 360 } },
    { id: 'cuentas-ahorro', name: 'Cuentas de Ahorro', short: 'cuenta de ahorro', icon: 'piggy', calc: 'savings',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Saldo promedio', min: 0, max: 2000000, step: 500, def: 10000, presets: [1000, 5000, 10000, 50000] } },
    { id: 'creditos-vehiculares', name: 'Créditos Vehiculares', short: 'crédito vehicular', icon: 'carkey', calc: 'loan',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Monto a financiar', min: 20000, max: 700000, step: 1000, def: 140000, presets: [70000, 140000, 210000, 350000] },
      term: { label: 'Plazo', unit: 'meses', options: [24, 36, 48, 60, 72, 84], def: 60 },
      income: true, greenFilter: true },
    { id: 'creditos-hipotecarios', name: 'Créditos Hipotecarios', short: 'crédito hipotecario', icon: 'housekey', calc: 'loan',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Monto a financiar', min: 70000, max: 3500000, step: 5000, def: 490000, presets: [350000, 490000, 700000, 1400000] },
      term: { label: 'Plazo', unit: 'meses', options: [120, 180, 240, 300, 360], def: 240 },
      income: true },
    { id: 'soat', name: 'SOAT', short: 'SOAT', icon: 'car', calc: 'info',
      currencies: ['BOB'] },
    { id: 'seguros-vehiculares', name: 'Seguros Vehiculares', short: 'seguro vehicular', icon: 'carshield', calc: 'info',
      currencies: ['BOB'] },
    { id: 'seguros-salud', name: 'Seguros de Salud', short: 'seguro de salud', icon: 'heart', calc: 'info',
      currencies: ['BOB'] },
    { id: 'seguros-vida', name: 'Seguros de Vida', short: 'seguro de vida', icon: 'shieldheart', calc: 'info',
      currencies: ['BOB'] },
    { id: 'seguros-viaje', name: 'Seguros de Viaje', short: 'seguro de viaje', icon: 'plane', calc: 'info',
      currencies: ['BOB'] },
    { id: 'pensiones', name: 'Pensiones / Largo Plazo', short: 'ahorro de largo plazo', icon: 'chair', calc: 'info',
      currencies: ['BOB'] },
    { id: 'otros', name: 'Otros Productos', short: 'producto', icon: 'plus', calc: 'loan',
      currencies: ['BOB', 'USD'],
      amount: { label: 'Monto del crédito', min: 1000, max: 3500000, step: 1000, def: 35000, presets: [10000, 35000, 70000, 140000] },
      term: { label: 'Plazo', unit: 'meses', options: [12, 24, 36, 48, 60, 84], def: 36 } }
  ];

  /* Iconos de línea propios (viewBox 48x48, trazo con currentColor) */
  var icons = {
    sprout: '<path d="M24 42V24"/><path d="M24 26c0-7 5-12 13-12 0 8-5 12-13 12z"/><path d="M24 22c0-6-4-10-11-10 0 7 4 10 11 10z"/><path d="M12 42h24"/>',
    bond: '<path d="M13 6h16l8 8v28H13z"/><path d="M29 6v8h8"/><path d="M19 22h12M19 28h12M19 34h7"/><circle cx="36" cy="36" r="6"/><path d="M34 38l4-4"/>',
    chart: '<path d="M6 40h36"/><path d="M8 32l9-9 7 6 14-15"/><path d="M31 14h7v7"/>',
    cash: '<rect x="5" y="13" width="38" height="22" rx="3"/><path d="M5 19c4 0 6-2 6-6M43 19c-4 0-6-2-6-6M5 29c4 0 6 2 6 6M43 29c-4 0-6 2-6 6"/><path d="M27 19.5c-.7-1-1.9-1.6-3.2-1.6-1.9 0-3.3 1-3.3 2.6 0 3.6 6.8 1.8 6.8 5.6 0 1.6-1.5 2.7-3.5 2.7-1.4 0-2.7-.6-3.4-1.7M24 16v2M24 28.8v2.2"/>',
    card: '<rect x="5" y="11" width="38" height="26" rx="3"/><path d="M5 18h38M5 23h38M11 31h9M25 31h5"/>',
    coin: '<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="11.5"/><path d="M27.5 19.5c-.8-1.1-2-1.7-3.4-1.7-2 0-3.5 1.1-3.5 2.7 0 3.8 7.2 1.9 7.2 5.9 0 1.7-1.6 2.9-3.7 2.9-1.5 0-2.8-.6-3.6-1.8M24 16v2M24 29.6V32"/>',
    piggy: '<path d="M9 25c0-6.6 6.3-12 14-12 3.3 0 6.4 1 8.8 2.6l5.2-2.6-1 6.3c1.3 1.5 2.2 3.3 2.6 5.2H41v6h-3c-1 2-2.6 3.7-4.6 4.9V40h-5v-2.2c-1.4.3-2.9.4-4.4.4s-3-.1-4.4-.4V40h-5v-4.4C11.2 33.4 9 29.4 9 25z"/><circle cx="31.5" cy="23" r="1"/><circle cx="23" cy="7.5" r="4"/><path d="M9 25c-2 0-3.5-1.4-3.5-3"/>',
    carkey: '<circle cx="13" cy="12" r="6"/><path d="M13 18v19l3 3 3-3-2-2 2-2-3-3"/><path d="M21 29l3-6c.5-1 1.5-1.6 2.6-1.6h8.8c1.1 0 2.1.6 2.6 1.6l3 6v6h-20z"/><circle cx="26" cy="35" r="2.6"/><circle cx="37" cy="35" r="2.6"/>',
    housekey: '<circle cx="13" cy="12" r="6"/><path d="M13 18v19l3 3 3-3-2-2 2-2-3-3"/><path d="M22 26l10-9 10 9M25 23v15h14V23"/><path d="M30 38v-7h4v7"/>',
    car: '<path d="M9 22l3.5-9c.6-1.6 2.1-2.6 3.8-2.6h15.4c1.7 0 3.2 1 3.8 2.6L39 22"/><rect x="6" y="22" width="36" height="12" rx="3"/><path d="M10 34v5h6v-5M32 34v5h6v-5M12 28h5M31 28h5"/><path d="M20 28h8"/>',
    carshield: '<path d="M4 32v-6l4-1 4-6c.8-1.2 2.1-2 3.6-2h11c1.6 0 3 .8 3.8 2.1L34 25l5 1c1.7.4 3 1.9 3 3.7V32"/><path d="M4 32h4M16 32h10M38 32h4"/><circle cx="12" cy="32" r="4"/><circle cx="34" cy="32" r="4"/><path d="M38 5l6 2.4v4.4c0 3.8-2.6 6.6-6 7.8-3.4-1.2-6-4-6-7.8V7.4z"/><path d="M35.6 11.6l1.7 1.7 3.2-3.4"/>',
    heart: '<path d="M24 40S7 30.5 7 18.5C7 13.3 11 9 16 9c3.4 0 6.2 1.9 8 4.7C25.8 10.9 28.6 9 32 9c5 0 9 4.3 9 9.5C41 30.5 24 40 24 40z"/><path d="M4 24h11l3-6 5 12 4-9 2 3h15"/>',
    shieldheart: '<path d="M24 5l16 6v11c0 10-7 17.5-16 21-9-3.5-16-11-16-21V11z"/><path d="M24 31s-7-4.2-7-9.2c0-2.3 1.7-4.1 3.9-4.1 1.4 0 2.5.8 3.1 1.9.6-1.1 1.7-1.9 3.1-1.9 2.2 0 3.9 1.8 3.9 4.1 0 5-7 9.2-7 9.2z"/>',
    plane: '<path d="M6 30l6-1 6 5h5l-3-7 9-2 5 4h4l-2-6 2-5h-4l-5 4-9-2 3-7h-5l-6 5-6-1"/><path d="M6 40h36"/><path d="M38 4l5 2v3.6c0 3-2.1 5.3-5 6.4-2.9-1.1-5-3.4-5-6.4V6z"/>',
    chair: '<path d="M14 6c4 5 5 14 4 22h16"/><path d="M18 28l-3 10M34 28l3 10M12 38c8 4 22 4 30-1"/><path d="M20 22h13c2 0 3-1 4-3M26 14l3-3 3 3"/>',
    plus: '<path d="M24 8v32M8 24h32"/>',
    download: '<path d="M24 6v24M14 20l10 10 10-10M8 40h32"/>',
    bell: '<path d="M12 33V21a12 12 0 0124 0v12l3 4H9z"/><path d="M20 40a4 4 0 008 0"/>',
    book: '<path d="M6 10c6-2 12-1 18 3 6-4 12-5 18-3v28c-6-2-12-1-18 3-6-4-12-5-18-3z"/><path d="M24 13v28"/>',
    compare: '<rect x="6" y="8" width="14" height="32" rx="2"/><rect x="28" y="8" width="14" height="32" rx="2"/><path d="M10 16h6M10 22h6M32 16h6M32 22h6"/>'
  };

  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.categories = categories;
  root.TC.data.icons = icons;
  /* Accesos directos de la cuadrícula de inicio que no son categorías del buscador */
  root.TC.data.homeShortcuts = [
    { after: 'creditos-vehiculares', href: '#productivos', name: 'Créditos Productivos', icon: 'sprout' },
    { href: '#bonos', name: 'Bonos', icon: 'bond' },
    { href: '#invertir', name: 'Bolsa de Valores', icon: 'chart', dark: true }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { categories: categories };
})(typeof window !== 'undefined' ? window : globalThis);
