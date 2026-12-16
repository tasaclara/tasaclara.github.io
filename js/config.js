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
      accountId: '2872413',            // cuenta de MailerLite (dato público del formulario)
      formId: '207013029825480519',    // formulario incrustado "TasaClara · Alertas de tasas"
      // id de categoría -> grupo de MailerLite. Cada correo de novedades va solo a su grupo.
      groups: {
        'prestamos-personales': '207013018480936225',
        'tarjetas-credito': '207013019202356837',
        'dpf': '207013019909096507',
        'cuentas-ahorro': '207013020694479954',
        'creditos-vehiculares': '207013021506078298',
        'creditos-hipotecarios': '207013022278879049',
        'soat': '207013023013930881',
        'seguros-vehiculares': '207013023750031148',
        'seguros-salud': '207013024424264931',
        'seguros-vida': '207013025157220152',
        'seguros-viaje': '207013025968817411',
        'pensiones': '207013026715404192',
        'otros': '207013027426338434'
      }
    },
    // Días después del fin de la semana publicada por el BCB en que las tasas se consideran viejas
    staleRatesDays: 21
  };
  TC.isDemo = function () {
    try { if (/[?&]demo=1\b/.test(root.location.search)) return true; } catch (e) { /* sin navegador */ }
    return TC.config.mode === 'demo';
  };
})(typeof window !== 'undefined' ? window : globalThis);
