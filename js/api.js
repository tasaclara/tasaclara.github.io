/* Capa de datos. Con TC.config.apiBaseUrl vacío usa js/data/ (tasas oficiales del BCB);
 * con una URL usa tu backend (ver server/server.js y README).
 * Contrato del backend:
 *   GET  {base}/categories                -> Category[]
 *   GET  {base}/entities                  -> Entity[]
 *   GET  {base}/products?category={id}    -> Product[]
 *   POST {base}/subscriptions             <- { email, interests, frequency, acceptedPrivacy, acceptedTerms, acceptedAt }
 *   DELETE {base}/subscriptions/{email} */
(function (TC) {
  var base = function () { return (TC.config.apiBaseUrl || '').replace(/\/$/, ''); };
  function get(path) {
    return fetch(base() + path, { headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
    });
  }
  /* Aplica las tasas simuladas por el módulo de alertas */
  function withOverrides(list) {
    if (!TC.isDemo()) return list; // en producción nunca se alteran las tasas oficiales
    var ov = TC.store.get().rateOverrides;
    return list.map(function (p) {
      var o = ov[p.id];
      if (!o) return p;
      var c = JSON.parse(JSON.stringify(p));
      Object.keys(o).forEach(function (cur) {
        if (c.rate && c.rate[cur] != null) c.rate[cur] = o[cur];
        if (c.rateTable && c.rateTable[cur]) {
          var d = o[cur] - p.rate[cur];
          Object.keys(c.rateTable[cur]).forEach(function (k) { c.rateTable[cur][k] = +(c.rateTable[cur][k] + d).toFixed(2); });
        }
      });
      return c;
    });
  }
  var cache = {};
  TC.productCache = {};
  TC.api = {
    usingSample: function () { return !base(); },
    categories: function () { return base() ? get('/categories') : Promise.resolve(TC.data.categories); },
    entities: function () {
      if (cache.entities) return Promise.resolve(cache.entities);
      var pr = base() ? get('/entities') : Promise.resolve(TC.data.entities);
      return pr.then(function (e) { cache.entities = e; return e; });
    },
    products: function (catId) {
      var pr = base() ? get('/products?category=' + encodeURIComponent(catId))
        : Promise.resolve(TC.data.products.filter(function (p) { return !catId || p.cat === catId; }));
      return pr.then(withOverrides).then(function (l) { l.forEach(function (p) { TC.productCache[p.id] = p; }); return l; });
    },
    /* ¿Hay un servicio real para enviar correos? */
    emailReady: function () { var m = TC.config.mailerlite || {}; return !!(m.accountId && m.formId) || !!base(); },
    /* Suscripción: MailerLite (formulario incrustado, con doble confirmación por correo),
     * o tu backend (server/server.js). Sin ninguno, las alertas quedan solo en la web. */
    subscribe: function (payload) {
      var m = TC.config.mailerlite || {};
      if (m.accountId && m.formId) {
        var fd = new FormData();
        fd.append('fields[email]', payload.email);
        (payload.interests || []).forEach(function (c) { if (m.groups && m.groups[c]) fd.append('groups[]', m.groups[c]); });
        fd.append('ml-submit', '1');
        fd.append('anticsrf', 'true');
        var url = 'https://assets.mailerlite.com/jsonp/' + encodeURIComponent(m.accountId) + '/forms/' + encodeURIComponent(m.formId) + '/subscribe';
        return fetch(url, { method: 'POST', body: fd }).then(function (r) { return r.json(); })
          .then(function (j) { return { ok: !!(j && j.success), provider: 'mailerlite' }; })
          .catch(function () { return { ok: false, provider: 'mailerlite' }; });
      }
      if (!base()) return Promise.resolve({ ok: false, local: true });
      var st = TC.store.get();
      var body = Object.assign({}, payload, st.user && st.user.token ? { token: st.user.token } : {});
      return fetch(base() + '/subscriptions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j && j.token) TC.store.update(function (s) { if (s.user) { s.user.token = j.token; s.users[s.user.email] = s.user; } }); return j; })
        .catch(function () { return { ok: false }; });
    },
    unsubscribe: function (email) {
      // MailerLite: la baja se hace con el enlace que trae cada correo (no se puede borrar desde la web).
      if (!base()) return Promise.resolve({ ok: true, local: true });
      var st = TC.store.get(), tok = st.user && st.user.token ? '?token=' + encodeURIComponent(st.user.token) : '';
      return fetch(base() + '/subscriptions/' + encodeURIComponent(email) + tok, { method: 'DELETE' }).then(function (r) { return r.json(); });
    }
  };
})(window.TC);
