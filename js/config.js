/* Configuración global de TasaClara Bolivia.
 * Cambia apiBaseUrl para leer productos desde tu backend real (ver README). */
(function (root) {
  var TC = (root.TC = root.TC || {});
  TC.data = TC.data || {};
  TC.config = {
    appName: 'TasaClara Bolivia',
    // Vacío = usa los datos incluidos en js/data/ (tasas BCB en live-data.js).
    // Ej.: 'http://localhost:8080/api' para usar server/server.js
    apiBaseUrl: '',
    // Tipo de cambio Bs./USD. Se reemplaza automáticamente por el oficial del BCB
    // que trae js/data/live-data.js (scripts/update-data.js lo actualiza).
    exchangeRate: 12.07,
    locale: 'es-BO',
    storagePrefix: 'tc_',
    minCompare: 2,
    maxCompare: 4,
    sampleDataNotice: 'Tasas oficiales del BCB: promedios ponderados reportados por cada entidad.',
    // 'produccion' = solo funciones reales. 'demo' = muestra además el simulador de cambios de tasa
    // y la vista previa de correos. También se activa la demo agregando ?demo=1 a la dirección.
    mode: 'produccion',
    // Correos a suscriptores con MailerLite (plan gratis). Copia estos datos del formulario
    // incrustado que crees en MailerLite (ver README, sección "Alertas por correo").
    // Mientras estén vacíos, las alertas se muestran solo dentro de la web.
    mailerlite: {
      accountId: '',          // número de cuenta, aparece en la dirección del formulario
      formId: '',             // número del formulario incrustado
      groups: {}              // id de categoría -> id del grupo de MailerLite. Ej.: { dpf: '123456' }
    },
    // Días después del fin de la semana publicada por el BCB en que las tasas se consideran viejas
    staleRatesDays: 21
  };
  TC.isDemo = function () {
    try { if (/[?&]demo=1\b/.test(root.location.search)) return true; } catch (e) { /* sin navegador */ }
    return TC.config.mode === 'demo';
  };
})(typeof window !== 'undefined' ? window : globalThis);
