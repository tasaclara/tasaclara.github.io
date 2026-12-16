/* Idiomas de la interfaz: Español, Aymara, Quechua y Guaraní.
 * IMPORTANTE: las traducciones al aymara, quechua y guaraní son un BORRADOR que
 * debe revisar un hablante nativo o traductor certificado antes de publicarse.
 * La app lo avisa en pantalla. Las claves que falten caen al español.
 * Los datos de productos, tasas y fuentes oficiales se muestran en español. */
(function (TC) {
  var LANGS = [
    { id: 'es', name: 'Español', short: 'ES', html: 'es-BO' },
    { id: 'ay', name: 'Aymar aru', short: 'AY', html: 'ay', draft: true },
    { id: 'qu', name: 'Runa simi', short: 'QU', html: 'qu', draft: true },
    { id: 'gn', name: 'Avañe’ẽ', short: 'GN', html: 'gn', draft: true }
  ];
  var D = {
    es: {
      lang: 'Idioma', home: 'Inicio', compare: 'Comparar', alerts: 'Alertas', edu: 'Educación financiera', learn: 'Aprende',
      bonds: 'Bonos', invest: 'Invertir en Bolsa', investLong: 'Invertir en la Bolsa Boliviana de Valores', account: 'Crear cuenta',
      heroTitle: 'Compara préstamos, tarjetas, ahorros y seguros en Bolivia',
      heroLead: 'Elige un producto, escribe tu monto en bolivianos y mira lado a lado cuánto pagas o ganas en cada entidad. Descarga el resultado en PDF.',
      step1: 'Escribe tu monto', step1d: 'En Bs. o USD, directo en el cuadro numérico. Sin barras deslizantes.',
      step2: 'Compara lado a lado', step2d: 'Marca de 2 a 4 productos y mira tasa, cuota o rendimiento, comisiones, pros y contras.',
      step3: 'Descarga tu PDF', step3d: 'Cada búsqueda y comparación se descarga al instante, sin volver a pedir tu correo.',
      compareBtn: 'Compara', pdf: 'Descargar PDF', apply: 'Solicitar', detail: 'Ver detalle', pick: 'Comparar',
      draft: 'Traducción en borrador: falta la revisión de un hablante nativo. Los datos de los bancos y los textos largos siguen en español; con el botón Escuchar puedes oírlos.',
      prodTitle: 'Créditos productivos del Estado', bondsTitle: 'Bonos', investTitle: 'Invierte en la Bolsa Boliviana de Valores',
      web: 'Página web oficial', fb: 'Facebook oficial'
    },
    ay: {
      lang: 'Aru', home: 'Qalltawi', compare: 'Chikachaña', alerts: 'Yatiyawinaka', edu: 'Qullqi yatichawi', learn: 'Yatiqaña',
      bonds: 'Bononaka', invest: 'Bolsan qullqi uchaña', investLong: 'Bolivia Bolsa de Valoresan qullqi uchaña', account: 'Cuenta lurt’aña',
      heroTitle: 'Bolivia markan manunaka, tarjetanaka, qullqi imañanaka, seguronaka chikachaña',
      heroLead: 'Mä yänak ajlliña, qawqha qullqi munasa uk qillqt’aña, ukatx sapa bancon qawqha payllañasa jan ukax qawqha jikxatañasa uñjaña.',
      step1: 'Qullqi qillqt’aña', step2: 'Chikachaña', step3: 'PDF apaqaña',
      compareBtn: 'Chikacham', pdf: 'PDF apaqaña', apply: 'Mayiña', detail: 'Juk’amp uñjaña', pick: 'Chikachaña',
      draft: 'Aymara arun qillqatax janïraw uñakipatäkiti (borrador). Productonakan datonakapax kastill arunkiwa.',
      prodTitle: 'Estadon achuyir manunakapa', bondsTitle: 'Bononaka', investTitle: 'Bolivia Bolsa de Valoresan qullqi uchaña',
      web: 'Oficial web laphi', fb: 'Oficial Facebook'
    },
    qu: {
      lang: 'Simi', home: 'Qallariy', compare: 'Tupachiy', alerts: 'Willakuykuna', edu: 'Qullqimanta yachay', learn: 'Yachay',
      bonds: 'Bonokuna', invest: 'Bolsapi qullqita churay', investLong: 'Bolivia Bolsa de Valorespi qullqita churay', account: 'Cuentata kichay',
      heroTitle: 'Bolivia suyupi manukunata, tarjetakunata, waqaychakunata, segurokunatapas tupachiy',
      heroLead: 'Huk ruranata akllay, hayk’a qullqita munasqaykita qillqay, sapa bancopi hayk’ata paganaykita utaq tarinaykita qhaway.',
      step1: 'Qullqiykita qillqay', step2: 'Tupachiy', step3: 'PDF uraqachiy',
      compareBtn: 'Tupachiy', pdf: 'PDF uraqachiy', apply: 'Mañakuy', detail: 'Astawan qhaway', pick: 'Tupachiy',
      draft: 'Runa simipi t’ikrayqa manaraq qhawarisqachu (borrador). Productokunap willakuyninqa castellano simipi.',
      prodTitle: 'Estadop ruraq manunkuna', bondsTitle: 'Bonokuna', investTitle: 'Bolivia Bolsa de Valorespi qullqita churay',
      web: 'Oficial web p’anqa', fb: 'Oficial Facebook'
    },
    gn: {
      lang: 'Ñe’ẽ', home: 'Ñepyrũ', compare: 'Ñembojoja', alerts: 'Marandu', edu: 'Pirapire rehegua mbo’epy', learn: 'Ñemoarandu',
      bonds: 'Bono-kuéra', invest: 'Emoĩ pirapire Bolsa-pe', investLong: 'Emoĩ pirapire Bolsa Boliviana de Valores-pe', account: 'Ejapo ne cuenta',
      heroTitle: 'Embojoja préstamo, tarjeta, ahorro ha seguro Bolíviape',
      heroLead: 'Eiporavo peteĩ producto, ehai mboy pirapire, ha ehecha mboy rehepyme térã rehupytýta peteĩteĩ entidad-pe.',
      step1: 'Ehai mboy pirapire', step2: 'Embojoja', step3: 'Emboguejy PDF',
      compareBtn: 'Embojoja', pdf: 'Emboguejy PDF', apply: 'Ejerure', detail: 'Ehecha hetave', pick: 'Embojoja',
      draft: 'Ko ñe’ẽasa ndojehechajeýi gueteri (borrador). Producto rehegua marandu oĩ castellano-pe.',
      prodTitle: 'Estado préstamo tembiapo rehegua', bondsTitle: 'Bono-kuéra', investTitle: 'Emoĩ pirapire Bolsa Boliviana de Valores-pe',
      web: 'Ñanduti rogue oficial', fb: 'Facebook oficial'
    }
  };
  var KEY = ((TC.config && TC.config.storagePrefix) || 'tc_') + 'lang';
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  var lang = read() || 'es';
  if (!D[lang]) lang = 'es';
  var subs = [];

  TC.i18n = {
    langs: LANGS,
    get: function () { return lang; },
    info: function () { return LANGS.filter(function (l) { return l.id === lang; })[0]; },
    set: function (id) {
      if (!D[id] || id === lang) return;
      lang = id; try { localStorage.setItem(KEY, id); } catch (e) { /* modo privado */ }
      TC.i18n.apply(); subs.forEach(function (f) { f(id); });
    },
    on: function (f) { subs.push(f); },
    /* Texto en español que corresponde a un texto mostrado con TC.t (para el audio) */
    toEs: function (text) {
      var d = D[lang]; if (!d || lang === 'es') return text;
      for (var k in d) if (d[k] === text && D.es[k]) return D.es[k];
      return text;
    },
    dict: D,
    /* Traduce los textos fijos marcados con data-i18n */
    apply: function (root) {
      document.documentElement.lang = TC.i18n.info().html;
      Array.prototype.forEach.call((root || document).querySelectorAll('[data-i18n]'), function (el) { el.textContent = TC.t(el.dataset.i18n); });
    }
  };
  TC.t = function (k) { return (D[lang] && D[lang][k]) || D.es[k] || k; };
})(window.TC);
