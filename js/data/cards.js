/* Tarjetas de crédito y débito de cada banco, tomadas de sus PÁGINAS WEB OFICIALES.
 * Revisadas el 07/12/2026. Solo se cargan los datos que la entidad publica; un campo
 * null significa que la web no lo muestra (no se inventa).
 *  kind    : 'credito' | 'debito' | 'prepago'
 *  network : marca que la web nombra (Visa, Mastercard) o null si no la indica
 *  rate    : tasa de interés anual publicada (%)
 *  maint   : mantenimiento mensual en Bs.
 *  minIncome, limitMin, limitMax : en Bs.
 *  url     : página oficial donde está el dato (el botón Solicitar lleva aquí)
 * Para actualizar: revisa cada url y cambia el valor y CHECKED. El actualizador
 * (scripts/update-data.js) avisa si un banco publica una página de tarjeta nueva. */
(function (root) {
  var CHECKED = '07/12/2026';
  var BCP = 'https://www.bcp.com.bo/Personas/TarjetaDeCredito';
  var BISA = 'https://www.bisa.com/personas/tarjetas/tarjetas-de-credito';
  var BMSC = 'https://www.bmsc.com.bo/client/CreditCard';
  var BG = 'https://www.bg.com.bo/personas/tarjetas/';
  var BANECO = 'https://www.baneco.com.bo/assets/content/docs/footers/tarifario/Tarifario%20Comisiones%20Productos%20y%20Servicios-0298.pdf';
  var UNION = 'https://www.bancounion.com.bo/Personas/TarjetaDeCredito';
  var TB = 'Tarifario oficial (vigente desde 08/05/2026)';

  /* Notas que son avisos y no ventajas: al comparar salen en "En contra" */
  var WARN = [
    'LifeMiles termina el 31/12/2026; desde el 23/12/2026 acumula puntos BMSC',
    'LifeMiles termina el 31/12/2026',
    'Figura en el menú Personas de su web; condiciones en el tarifario',
    'Reposición por robo o extravío: Bs. 50 en kioscos',
    'Mantenimiento de Bs. 25 a Bs. 50 según tu límite',
    'Tarjeta metálica: emisión Bs. 2.440 cada 36 meses',
    'Reposición Bs. 50',
    'Retiro máximo en cajero: Bs. 4.550'
  ];

  function c(entity, name, kind, o) {
    o = o || {};
    return { entity: entity, name: name, kind: kind, network: o.network || null, rate: o.rate == null ? null : o.rate,
      maint: o.maint == null ? null : o.maint, minIncome: o.minIncome || null, limitMin: o.limitMin || null, limitMax: o.limitMax || null,
      notes: o.notes || [], warnings: (o.notes || []).filter(function (t) { return WARN.indexOf(t) > -1; }), url: o.url, source: o.source || 'Web oficial', checked: CHECKED };
  }

  var cards = [
    /* Banco de Crédito de Bolivia: tabla publicada en su web */
    c('bcp', 'Visa Clásica', 'credito', { network: 'Visa', rate: 30, maint: 40, minIncome: 3500, url: BCP,
      notes: ['Tasa promocional de 9,99 % los primeros 6 meses', 'Financiamiento hasta 60 meses, garantía a sola firma', 'Disposición de efectivo sin comisión'] }),
    c('bcp', 'Visa Oro', 'credito', { network: 'Visa', rate: 24, maint: 80, minIncome: 5600, url: BCP,
      notes: ['Tasa promocional de 9,99 % los primeros 6 meses', 'Programa Travel: acumula millas', 'Garantía extendida y protección de precio'] }),
    c('bcp', 'Visa Signature', 'credito', { network: 'Visa', rate: 24, maint: 140, minIncome: 17400, url: BCP,
      notes: ['6 meses sin costo de mantenimiento', 'Priority Pass: más de 1.300 salas VIP', 'Servicios médicos de emergencia internacional'] }),

    /* Banco BISA */
    c('bisa', 'Tarjeta de Crédito Internacional', 'credito', { rate: 28, limitMin: 3500, limitMax: 49000, url: BISA, notes: ['Pagos sin contacto', 'Cuotas sin interés en comercios afiliados'] }),
    c('bisa', 'Tarjeta de Crédito Propia', 'credito', { rate: 28, limitMin: 3500, limitMax: 70000, url: BISA, notes: ['Acumulación de puntos'] }),
    c('bisa', 'Tarjeta de Crédito Oro', 'credito', { rate: 26, limitMin: 21001, limitMax: 70000, url: BISA, notes: ['Descuentos en comercios afiliados'] }),
    c('bisa', 'Tarjeta de Crédito Signature', 'credito', { rate: 26, limitMin: 42000, limitMax: 91100, url: BISA, notes: ['Compras por internet hasta USD 1.000 al mes habilitadas'] }),
    c('bisa', 'Tarjeta de Crédito Infinite', 'credito', { rate: 22, limitMin: 68600, limitMax: 175000, url: BISA, notes: ['La tasa más baja de BISA', 'Compras por internet hasta USD 2.000 al mes habilitadas'] }),
    c('bisa', 'Tarjeta de Débito Bisa', 'debito', { url: 'https://www.bisa.com/personas/tarjetas/tarjeta-de-debito/bisa-efectiva',
      notes: ['Operaciones sin costo en más de 300 cajeros Telebanco', 'Depósitos en cajeros DepoBISA', 'Cash back en comercios hasta Bs. 300', 'Compras en el exterior hasta USD 500 al mes (cuentas en Bs.)'] }),

    /* Banco Mercantil Santa Cruz */
    c('bmsc', 'VISA Internacional', 'credito', { network: 'Visa', url: BMSC, notes: ['Plan Cuotas: 3, 6, 9 o 12 cuotas sin interés en comercios afiliados'] }),
    c('bmsc', 'VISA Oro', 'credito', { network: 'Visa', url: BMSC, notes: ['Club de Puntos BMSC'] }),
    c('bmsc', 'VISA Oro LifeMiles', 'credito', { network: 'Visa', url: BMSC, notes: ['LifeMiles termina el 31/12/2026; desde el 23/12/2026 acumula puntos BMSC'] }),
    c('bmsc', 'VISA Signature', 'credito', { network: 'Visa', url: BMSC, notes: ['Aceptación mundial y beneficios de primer nivel'] }),
    c('bmsc', 'VISA Signature LifeMiles', 'credito', { network: 'Visa', url: BMSC, notes: ['LifeMiles termina el 31/12/2026'] }),
    c('bmsc', 'VISA Infinite', 'credito', { network: 'Visa', url: BMSC, notes: ['Privilegios exclusivos'] }),
    c('bmsc', 'VISA Infinite LifeMiles', 'credito', { network: 'Visa', url: BMSC, notes: ['LifeMiles termina el 31/12/2026'] }),
    c('bmsc', 'Mastercard Clásica', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Seguro de vida y contra uso fraudulento'] }),
    c('bmsc', 'Mastercard Gold', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Club de Puntos BMSC'] }),
    c('bmsc', 'Mastercard Gold LATAM', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Acumula millas LATAM Pass'] }),
    c('bmsc', 'Mastercard Platinum', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Club de Puntos BMSC'] }),
    c('bmsc', 'Mastercard Platinum LATAM', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Acumula millas LATAM Pass'] }),
    c('bmsc', 'Mastercard Black', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Beneficios exclusivos'] }),
    c('bmsc', 'Mastercard Black LATAM', 'credito', { network: 'Mastercard', url: BMSC, notes: ['Acumula millas LATAM Pass'] }),
    c('bmsc', 'Tarjeta de Débito', 'debito', { url: 'https://www.bmsc.com.bo/', notes: ['Figura en el menú Personas de su web; condiciones en el tarifario'] }),

    /* Banco Ganadero: cada tarjeta tiene su página */
    c('ganadero', 'Visa Internacional', 'credito', { network: 'Visa', limitMin: 2100, minIncome: 3300, url: BG + 'credito/visa-internacional/', notes: ['Financiamiento hasta 60 meses', 'Renovación sin costo y a domicilio'] }),
    c('ganadero', 'Visa Futuro', 'credito', { network: 'Visa', limitMin: 2100, minIncome: 3300, url: BG + 'credito/visa-futuro/', notes: ['Financiamiento hasta 60 meses'] }),
    c('ganadero', 'Visa Farmacorp', 'credito', { network: 'Visa', limitMin: 2100, url: BG + 'credito/visa-farmacorp/', notes: ['Cuotas sin interés por temporada en Farmacorp'] }),
    c('ganadero', 'Visa Oro', 'credito', { network: 'Visa', limitMin: 14000, minIncome: 7000, url: BG + 'credito/visa-oro/', notes: ['Financiamiento hasta 60 meses'] }),
    c('ganadero', 'Visa Mujer VIP', 'credito', { network: 'Visa', limitMin: 14000, minIncome: 7000, url: BG + 'credito/visa-mujer-vip/', notes: ['Pensada para mujeres'] }),
    c('ganadero', 'Visa Diamond', 'credito', { network: 'Visa', limitMin: 35000, minIncome: 21000, url: BG + 'credito/visa-diamond/', notes: ['Financiamiento hasta 60 meses'] }),
    c('ganadero', 'Visa Infinite', 'credito', { network: 'Visa', limitMin: 70000, minIncome: 35000, url: BG + 'credito/visa-infinite/', notes: ['Financiamiento hasta 60 meses'] }),
    c('ganadero', 'Visa Débito', 'debito', { network: 'Visa', url: BG + 'debito/visa-debito/', notes: ['Reposición por robo o extravío: Bs. 50 en kioscos'] }),
    c('ganadero', 'Visa Prepago', 'prepago', { network: 'Visa', url: BG + 'debito/visa-prepago/', notes: ['Tarjeta prepagada recargable'] }),

    /* Banco Económico: tarifario oficial vigente desde 08/05/2026 */
    c('baneco', 'Visa Internacional', 'credito', { network: 'Visa', maint: 25, url: BANECO, source: TB, notes: ['Mantenimiento de Bs. 25 a Bs. 50 según tu límite'] }),
    c('baneco', 'Visa Vive y Mujer', 'credito', { network: 'Visa', maint: 60, url: BANECO, source: TB }),
    c('baneco', 'Visa Oro', 'credito', { network: 'Visa', maint: 100, url: BANECO, source: TB }),
    c('baneco', 'Visa Platinum', 'credito', { network: 'Visa', maint: 130, url: BANECO, source: TB }),
    c('baneco', 'Visa Titanium (Signature)', 'credito', { network: 'Visa', maint: 160, url: BANECO, source: TB }),
    c('baneco', 'Visa Titanium Blue (Infinite)', 'credito', { network: 'Visa', maint: 180, url: BANECO, source: TB }),
    c('baneco', 'Visa Titanium Plus', 'credito', { network: 'Visa', maint: 200, url: BANECO, source: TB, notes: ['Tarjeta metálica: emisión Bs. 2.440 cada 36 meses'] }),
    c('baneco', 'Tarjeta de Débito', 'debito', { maint: 0, url: BANECO, source: TB, notes: ['Emisión sin costo con cada cuenta nueva', 'Reposición Bs. 50'] }),

    /* Banco Unión */
    c('union', 'Tarjeta de Crédito Visa', 'credito', { network: 'Visa', url: UNION, notes: ['1 milla por cada dólar consumido, canjeable por pasajes', 'Visa Signature con acceso a Priority Pass', 'Reemplazo de emergencia en 72 horas'] }),
    c('union', 'Tarjeta de Débito', 'debito', { network: 'Visa', url: 'https://www.bancounion.com.bo/Personas/TarjetaDebito', notes: ['Cajeros UniRed, RedBank, Red Enlace y Visa Plus', 'Retiro máximo en cajero: Bs. 4.550'] }),
    c('union', 'Tarjeta Digital', 'debito', { url: 'https://www.bancounion.com.bo/TarjetaDigital', notes: ['Paga con tu celular Android (Movilink)', 'Hasta Bs. 200 sin PIN'] }),

    /* Banco Fortaleza, BancoSol y Banco FIE */
    c('fortaleza', 'Tarjeta de Crédito Internacional', 'credito', { url: 'https://www.bancofortaleza.com.bo/tarjeta-de-credito-internacional', notes: ['Solicitud en línea desde su web'] }),
    c('bancosol', 'Tarjeta de Débito', 'debito', { url: 'https://www.bancosol.com.bo/servicios', notes: ['Cajeros en Bolivia y el extranjero', 'Compras en POS y en línea', 'Entrega a domicilio con la cuenta digital'] }),
    c('fie', 'Tarjeta de Débito', 'debito', { url: 'https://www.bancofie.com.bo/productos/servicios/Tarjeta-de-D-bito', notes: ['Retiros y depósitos sin costo en cajeros FIE', 'Pagos sin contacto'] })
  ];

  /* Bancos cuya web no se pudo leer automáticamente: se muestran con enlace */
  var unread = [{ entity: 'bnb', note: 'Su web no permite la lectura automática: revisa allí sus tarjetas de crédito y débito.' }];

  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.cards = cards;
  root.TC.data.cardsUnread = unread;
  root.TC.data.cardsChecked = CHECKED;
  if (typeof module !== 'undefined' && module.exports) module.exports = { cards: cards, unread: unread, checked: CHECKED };
})(typeof window !== 'undefined' ? window : globalThis);
