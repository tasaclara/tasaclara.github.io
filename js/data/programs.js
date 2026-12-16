/* Créditos productivos del Estado, bonos e inversión en bolsa.
 * Fuentes: páginas oficiales de los bancos, de la Bolsa Boliviana de Valores (BBV)
 * y de ASFI, revisadas el 07/12/2026. Cada dato lleva su enlace de origen. */
(function (root) {
  var CHECKED = '07/12/2026';
  var U = 'https://www.bancounion.com.bo';

  /* ---------- Créditos productivos (Préstamos) ---------- */
  var productive = {
    checked: CHECKED,
    programs: [
      { id: 'impulso', name: 'Fideicomiso Impulso Productivo', entity: 'union', state: true, highlight: true,
        rates: [['Capital de operación', 'hasta 6 % anual'], ['Capital de inversión', 'hasta 6,5 % anual']],
        amounts: [['Microcrédito', 'Bs. 1.000 a Bs. 250.000'], ['MyPE', 'Bs. 250.001 a Bs. 2.700.000'], ['PyME', 'Bs. 2.700.001 a Bs. 15.000.000']],
        terms: 'Hasta 12 meses para operación y hasta 96 meses (8 años) para inversión.',
        who: 'Personas naturales y jurídicas con actividades de producción o vinculadas a la cadena productiva y su logística.',
        conditions: ['Contar con capacidad de pago', 'No destinarlo a compra de cartera', 'No tener deudas vencidas, en ejecución o castigadas'],
        origin: 'Creado por el Decreto Supremo 5720 (22/09/2026) con Bs. 800 millones del Ministerio de Producción Sostenible; Banco Unión es el fiduciario.',
        url: U + '/FideicomisoImpulsoProductivo/index',
        sources: [['Banco Unión, página del fideicomiso', U + '/FideicomisoImpulsoProductivo/index'], ['Plazos y decreto (eju.tv, 26/11/2026)', 'https://eju.tv/2026/11/impulso-productivo-el-gobierno-lanza-creditos-de-hasta-bs-15-millones-con-intereses-del-65-para-capital-de-inversion/']] },
      { id: 'firedin', name: 'FIREDIN: industria nacional que sustituye importaciones', entity: 'union', state: true,
        rates: [['Operación o inversión', '0,5 % anual']],
        who: 'Personas naturales o jurídicas con NIT activo (Régimen Simplificado o General) que elaboran materias primas, insumos y manufacturas que sustituyen importaciones.',
        url: U + '/BancaEstatal/Fideicomisos', sources: [['Banco Unión, Fideicomisos', U + '/BancaEstatal/Fideicomisos']] },
      { id: 'focrea', name: 'FOCREA: crédito para jóvenes de 18 a 28 años', entity: 'union', state: true,
        rates: [['Tasa anual', '6 %']],
        amounts: [['Microempresa', 'hasta Bs. 140.000'], ['MyPE', 'hasta Bs. 1,4 millones'], ['Estudios', 'hasta Bs. 70.000 a 10 años']],
        terms: 'Hasta 3 años para operación y 5 años para inversión.',
        who: 'Jóvenes de 18 a 28 años con un emprendimiento productivo, de comercio o servicios, o que necesitan pagar sus estudios.',
        url: U + '/FondosCredito', sources: [['Banco Unión, Fondos de crédito', U + '/FondosCredito'], ['Banco Unión, nota de prensa', U + '/Noticias/Index?noticia=972']] },
      { id: 'focremi', name: 'FOCREMI: apoyo a microempresas afectadas', entity: 'union', state: true,
        who: 'Microempresas productivas, de comercio o servicios afectadas por factores climáticos o conflictos sociales. Financia capital de operación o inversión.',
        url: U + '/FondosCredito', sources: [['Banco Unión, Fondos de crédito', U + '/FondosCredito']] },
      { id: 'fogacp', name: 'FOGACP: garantía para créditos productivos', entity: 'fie', state: true,
        rates: [['Cobertura', 'hasta 50 % del crédito']],
        who: 'Microcréditos y créditos PYME productivos para capital de operación o inversión (incluye turismo y producción intelectual). Te ayuda si no tienes garantía suficiente.',
        url: 'https://www.bancofie.com.bo/fogavisp', sources: [['Banco FIE, Fondos de garantía', 'https://www.bancofie.com.bo/fogavisp']] },
      { id: 'solprod', name: 'Crédito Sol Productivo', entity: 'bancosol', state: false,
        amounts: [['Monto', 'hasta USD 250.000']],
        terms: 'Hasta 36 meses para operación y 120 meses para inversión.',
        who: 'Microempresas y pequeñas y medianas empresas del sector productivo.',
        url: 'https://www.bancosol.com.bo/creditos/credito-sol-productivo', sources: [['BancoSol, Crédito Sol Productivo', 'https://www.bancosol.com.bo/creditos/credito-sol-productivo']] },
      { id: 'unionagro', name: 'Microcrédito para el Sector Productivo y Agropecuario', entity: 'union', state: false,
        who: 'Microempresas productivas y agropecuarias.',
        url: U + '/Microcreditos/MicrocreditoProductivoAgro', sources: [['Banco Unión, Microcréditos', U + '/Microcreditos/MicrocreditoProductivoAgro']] },
      { id: 'bmscagro', name: 'Crédito Agropecuario PYME', entity: 'bmsc', state: false,
        who: 'Productores agrícolas o pecuarios: financia materias primas, insumos y maquinaria.',
        url: 'https://www.bmsc.com.bo/Pyme/Loans', sources: [['BMSC, Préstamos PYME', 'https://www.bmsc.com.bo/Pyme/Loans']] }
    ],
    /* Tasas máximas del crédito productivo (Decreto Supremo 5776, noviembre de 2026) */
    caps: {
      title: 'Tasas máximas del crédito productivo (Decreto Supremo 5776)',
      date: 'Noviembre de 2026',
      rows: [['Microempresa', 11.5, 17], ['Pequeña empresa', 7, 12], ['Mediana empresa', 8, 11.5], ['Gran empresa', 10, 11]],
      notes: ['Son topes: el banco puede cobrarte menos, nunca más.', 'Rigen para créditos nuevos; los créditos ya otorgados mantienen su tasa.', 'El banco no puede usar comisiones para superar el tope.'],
      sources: [['Ministerio de Economía y Finanzas Públicas', 'https://www.economiayfinanzas.gob.bo/node/24154'], ['El Día, 17/11/2026', 'https://www.eldia.com.bo/2026-11-17/economia/gobierno-eleva-los-techos-de-las-tasas-de-interes-del-credito-productivo-y-afirma-que-busca-corregir-distorsiones.html']]
    }
  };

  /* ---------- Crédito preferencial para autos eléctricos e híbridos ---------- */
  var green = {
    checked: CHECKED,
    loans: [
      { entity: 'baneco', name: 'Crédito Ecológico para tu Vehículo', rate: 10, rateNote: '10 % fijo el primer año (TEA 10,84 %); desde el mes 13: 9 % + TRe',
        normal: 11.49, normalNote: 'Su crédito vehicular común, primer año', down: 20, termMax: 84, minIncome: 3500,
        vehicles: 'Eléctricos o híbridos 0 km (AIQAR, BYD, Suzuki, Toyota Lexus, entre otras marcas)',
        notes: ['Financia hasta el 80 % del vehículo', 'Plazo hasta 7 años', 'Sueldo líquido mínimo Bs. 3.500, contrato indefinido y 1 año de antigüedad'],
        url: 'https://www.baneco.com.bo/credito-ecologico-vehiculo',
        sources: [['Banco Económico, Crédito Ecológico', 'https://www.baneco.com.bo/credito-ecologico-vehiculo'], ['Tarifario de tasas (vigente desde 29/06/2026)', 'https://www.baneco.com.bo/assets/content/docs/footers/tarifario/Tarifario%20Tasas%20Activas%20y%20Pasivas-0188.pdf']] },
      { entity: 'bisa', name: 'Bisa Auto híbrido o eléctrico', rate: 11.5, rateNote: 'Tasa anual desde; para auto nuevo de uso particular',
        normal: 12.69, normalNote: 'Bisa Auto común, tasa anual desde', down: 20, termMax: 84,
        vehicles: 'Híbridos o eléctricos 0 km de uso particular, de casa importadora legal',
        notes: ['Aporte propio desde 20 %', 'Plazo hasta 7 años', 'Tasa para asalariados y jubilados o rentistas'],
        url: 'https://www.bisa.com/calculadora/credito-vehicular-bisa-auto',
        sources: [['Banco BISA, Simulador Bisa Auto', 'https://www.bisa.com/calculadora/credito-vehicular-bisa-auto']] }
    ],
    /* Líneas que existen pero cuya tasa no está publicada en la web del banco: datos de redes sociales oficiales o del concesionario */
    reported: [
      { entity: 'union', name: 'UNIAuto Verde', rateText: '3,5 %', rateLabel: 'Tasa promocionada',
        rateNote: 'Anunciada en el TikTok oficial de Banco Unión hace un año.',
        normal: 8, normalNote: 'UNIAuto común, fija el primer año (web oficial)',
        vehicles: 'Eléctricos o híbridos 0 km con bajas emisiones',
        notes: ['El concesionario Quantum menciona tasas desde 6,19 %, hasta 10 años y 90 % de financiamiento', 'Banco Unión confirma el producto en su web (nota del 14/01/2026), pero no publica su tasa', 'Pide la tasa vigente por escrito antes de firmar'],
        url: 'https://www.bancounion.com.bo/Noticias/Index?noticia=995',
        sources: [['Banco Unión, nota de prensa 14/01/2026', 'https://www.bancounion.com.bo/Noticias/Index?noticia=995'], ['Banco Unión, UNIAuto (tasa común)', 'https://www.bancounion.com.bo/Personas/UniAuto'], ['Quantum, lista de créditos verdes', 'https://tuquantum.com/']] },
      { entity: 'bnb', name: 'Súper Crédito Verde', rateText: '7,99 %', rateLabel: 'Tasa promocionada',
        rateNote: 'Fija el primer año, según publicaciones de BYD Bolivia de inicios de 2026, en convenio con su distribuidor Crown.',
        vehicles: 'BYD eléctricos e híbridos (Dolphin Mini, Yuan Pro, Song Pro, entre otros)',
        notes: ['Cuota inicial desde 10 %', 'Plazo hasta 10 años', 'Anunciado con 3 meses de gracia', 'La web del BNB no se pudo leer: confirma tasa y vigencia en el banco'],
        url: 'https://www.bnb.com.bo/PortalBNB/Creditos/Index',
        sources: [['BYD Bolivia Oficial en Facebook', 'https://www.facebook.com/BydBoliviaOficial/photos/el-momento-de-estrenar-tu-byd-dolphin-100-el%C3%A9ctrico-es-ahora-aprovecha-el-s%C3%BAper/1287512140065230/']] },
      { entity: 'comunidad', name: 'Bio Crédito', rateText: '11,5 %', rateLabel: 'Tasa del simulador',
        rateNote: 'Tasa anual fija que usa el simulador del concesionario Quantum para Bancomunidad.',
        vehicles: 'Vehículos eléctricos Quantum: auto E4, motos, trimotos y bicicletas',
        notes: ['Financia hasta el 100 % del vehículo, sin cuota inicial', 'Plazos de 12, 24 o 36 meses', 'La web de Bancomunidad no se pudo leer: confirma las condiciones en el banco'],
        url: 'https://tuquantum.com/bio-credito-bancomunidad/',
        sources: [['Quantum, Bio Crédito Bancomunidad', 'https://tuquantum.com/bio-credito-bancomunidad/']] }
    ],
    none: 'En las webs de BCP, BMSC, Ganadero, BancoSol y Fortaleza no encontramos hoy una línea especial para autos eléctricos o híbridos: allí se financian con su crédito vehicular común.'
  };

  /* ---------- Bonos ---------- */
  var OI = 'https://www.bbv.com.bo/wp-content/uploads/2026/12/OI-4.pdf';
  var bonds = {
    checked: CHECKED,
    /* Emisiones de bancos en colocación en la BBV (Reporte de Oportunidades de Inversión al 04/12/2026) */
    market: { asOf: '04/12/2026', source: 'Bolsa Boliviana de Valores, Reporte de Oportunidades de Inversión', url: OI,
      page: 'https://www.bbv.com.bo/servicios-y-productos/inversion/oportunidades-de-inversion/',
      items: [
        { entity: 'bmsc', name: 'Bonos Subordinados BMSC II, Emisión 4', key: 'BME-5-N1U-26', rate: 11.2, currency: 'BOB', nominal: 10000,
          issued: '23/09/2026', maturity: '24/02/2032', days: 1980, rating: 'AA1', rater: 'AESA Ratings', left: 8840, status: 'En proceso de colocación' },
        { entity: 'bancosol', name: 'Bonos Subordinados BancoSol IV', key: 'BSO-N1U-26', rate: 9, currency: 'BOB', nominal: 10000,
          issued: '10/08/2026', maturity: '04/07/2033', days: 2520, rating: 'AA2', rater: 'AESA Ratings', left: 8500, status: 'En proceso de colocación' }
      ] },
    /* Programas de bonos de bancos con prospecto publicado por ASFI */
    prospectus: [
      { entity: 'union', name: 'Bonos Banco Unión, Emisión 1', url: 'https://www.asfi.gob.bo/sites/default/files/2025-08/Bonos%20Banco%20Uni%C3%B3n%20-%20Emisi%C3%B3n%201.pdf' },
      { entity: 'union', name: 'Bonos Subordinados Banco Unión', url: 'https://www.asfi.gob.bo/sites/default/files/2025-08/Bonos%20Subordinados%20Banco%20Uni%C3%B3n.pdf' },
      { entity: 'ganadero', name: 'Bonos Subordinados Banco Ganadero VII', url: 'https://www.asfi.gob.bo/sites/default/files/2025-08/BONOS%20SUBORDINADOS%20BANCO%20GANADERO%20VII.pdf' },
      { entity: 'bancosol', name: 'Bonos Subordinados BancoSol III, Emisión 2', url: 'https://www.asfi.gob.bo/sites/default/files/2025-08/Bonos%20Subordinados%20Banco%20Sol%20III%20-%20Emisi%C3%B3n%202.pdf' },
      { entity: 'baneco', name: 'Bonos Subordinados BEC III, Emisión 3', url: 'https://www.asfi.gob.bo/sites/default/files/2025-08/Bonos%20Subordinados%20BEC%20III%20%E2%80%93%20Emisi%C3%B3n%203.pdf' }
    ],
    prospectusPage: 'https://www.asfi.gob.bo/pb/prospectos',
    /* Bonos sociales del Estado que se cobran en bancos */
    social: [
      { entity: 'union', name: 'Bono Juancito Pinto', amount: 'Bs. 300', how: 'Cóbralo en tu celular con la billetera Yasta (gratis y sin comisiones) o en efectivo en más de 600 cajeros de Banco Unión.', url: U + '/BonoJuancitoPinto' },
      { entity: 'union', name: 'Pago de bonos y beneficios del Estado', how: 'Banco Unión paga bonos y beneficios por cuenta de entidades públicas para sectores vulnerables (escolares, madres gestantes y otros).', url: U + '/BancaEstatal/PagoBonos' }
    ]
  };

  /* ---------- Invertir en la Bolsa Boliviana de Valores ---------- */
  var bbv = {
    web: 'https://www.bbv.com.bo/',
    facebook: 'https://www.facebook.com/BolsaBBV/',
    opportunities: 'https://www.bbv.com.bo/servicios-y-productos/inversion/oportunidades-de-inversion/',
    learn: 'https://www.bbv.com.bo/acerca-de-la-bolsa/cartilla-informativa-bbv/',
    snapshot: { date: '07/12/2026', rows: [['Tasa máxima en compraventa (Bs.)', '14,90 %'], ['Tasa mínima en compraventa (Bs.)', '2,09 %'], ['Tasa máxima en reporto (Bs.)', '10,00 %'], ['Tasa mínima en reporto (Bs.)', '0,98 %']] }
  };

  root.TC = root.TC || {};
  root.TC.data = root.TC.data || {};
  root.TC.data.productive = productive;
  root.TC.data.bonds = bonds;
  root.TC.data.bbv = bbv;
  root.TC.data.green = green;
  if (typeof module !== 'undefined' && module.exports) module.exports = { productive: productive, bonds: bonds, bbv: bbv, green: green };
})(typeof window !== 'undefined' ? window : globalThis);
