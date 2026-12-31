/* Estado global con persistencia en localStorage (con respaldo en memoria
 * si el navegador lo bloquea). Suscríbete con TC.store.on(fn). */
(function (TC) {
  var KEY = TC.config.storagePrefix + 'state_v1';
  var mem = null;
  var defaults = function () {
    return {
      user: null,            // { email, createdAt, acceptedPrivacy, acceptedTerms, acceptedAt, alerts, frequency }
      users: {},             // registro local de correos (simula backend)
      interests: [],         // ids de categorías seguidas
      history: [],           // búsquedas y comparaciones recientes
      lastParams: {},        // últimos filtros por categoría
      compare: { cat: null, ids: [] },
      notifications: [],     // alertas generadas
      outbox: [],            // correos simulados que se "enviarían"
      rateOverrides: {},     // tasas modificadas por la simulación de alertas
      snapshot: {},          // última tasa vista por producto (para detectar cambios)
      authPromptSeen: false,
      firstVisitAt: null     // primera vez que se abrió la web en este dispositivo
    };
  };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); return Object.assign(defaults(), s || {}); }
    catch (e) { return mem || defaults(); }
  }
  var state = load(), subs = [];
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { mem = state; }
    subs.forEach(function (f) { f(state); });
  }

  TC.store = {
    get: function () { return state; },
    set: function (patch) { Object.assign(state, patch); save(); },
    update: function (fn) { fn(state); save(); },
    on: function (f) { subs.push(f); },
    reset: function () { state = defaults(); save(); },
    addHistory: function (entry) {
      entry.id = TC.u.uid(); entry.at = new Date().toISOString();
      var h = state.history.filter(function (x) { return x.key !== entry.key; });
      h.unshift(entry); state.history = h.slice(0, 30); save();
    }
  };
})(window.TC);
