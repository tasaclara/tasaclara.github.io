/* Cuenta por correo, políticas (privacidad y uso) y motor de alertas.
 * El correo se pide SOLO al ingresar o desde "Alertas / Mi cuenta":
 * nunca en búsquedas, filtros, comparaciones ni descargas. */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui, S = TC.store;

  var PRIVACY = '<h2>Política de Privacidad</h2><p class="muted">Texto de ejemplo. Revísalo con asesoría legal antes de publicar.</p>' +
    '<h4>1. Qué datos recopilamos</h4><p>Tu correo electrónico, las categorías y productos que sigues, tus búsquedas recientes y la fecha en que aceptaste esta política. No pedimos cédula, ingresos reales ni datos bancarios.</p>' +
    '<h4>2. Para qué los usamos</h4><p>Para crear tu cuenta, recordar tus preferencias y enviarte alertas sobre cambios de tasas o nuevos productos en las categorías que elegiste.</p>' +
    '<h4>3. Con quién los compartimos</h4><p>No vendemos ni cedemos tus datos a entidades financieras. Solo los usan proveedores técnicos (por ejemplo, el servicio de envío de correos) bajo acuerdos de confidencialidad.</p>' +
    '<h4>4. Cuánto tiempo los guardamos</h4><p>Mientras tu cuenta esté activa. Puedes eliminar tu cuenta y tus datos en cualquier momento desde "Mi cuenta".</p>' +
    '<h4>5. Tus derechos</h4><p>Puedes acceder, corregir, dejar de recibir alertas o borrar tus datos. Tus preferencias, búsquedas e historial se guardan solo en tu navegador. ' +
    (TC.api && TC.api.emailReady && TC.api.emailReady() ? 'Si activas las alertas por correo, tu correo y las categorías que elijas se guardan en nuestro servicio de envío de correos (MailerLite); puedes darte de baja con el enlace que trae cada correo.' : 'Por ahora no enviamos correos: las alertas se muestran solo dentro de la web.') + '</p>';
  var TERMS = '<h2>Política de Uso</h2><p class="muted">Texto de ejemplo. Revísalo con asesoría legal antes de publicar.</p>' +
    '<h4>1. Naturaleza del servicio</h4><p>' + esc(TC.config.appName) + ' es un comparador informativo independiente; no está afiliado a las entidades que muestra. Las tasas provienen de la publicación oficial del Banco Central de Bolivia y el botón "Solicitar" te lleva a la web oficial de cada entidad, donde se realiza la solicitud. No es una entidad financiera, no otorga créditos ni vende seguros, y no reemplaza la asesoría de las entidades reguladas por ASFI o APS.</p>' +
    '<h4>2. Información referencial</h4><p>Tasas, cuotas, primas y rendimientos son estimaciones. Las condiciones finales las define cada entidad tras evaluar tu caso. Confirma siempre antes de contratar.</p>' +
    '<h4>3. Uso permitido</h4><p>Puedes usar la plataforma y descargar reportes PDF para uso personal. No está permitido extraer datos de forma masiva ni usar la plataforma con fines fraudulentos.</p>' +
    '<h4>4. Alertas por correo</h4><p>Al activar alertas aceptas recibir correos sobre las categorías que sigues. Puedes desactivarlas cuando quieras.</p>' +
    '<h4>5. Cambios</h4><p>Podemos actualizar estas condiciones; te avisaremos por correo si tienes cuenta.</p>';

  function policy(which) { ui.modal(which === 'privacy' ? PRIVACY : TERMS, { label: which === 'privacy' ? 'Política de Privacidad' : 'Política de Uso' }); }

  function authModal(opts) {
    opts = opts || {};
    var html = '<div class="auth">' + ui.icon('bell', 'auth-ico') +
      '<div class="tabs" role="tablist"><button role="tab" class="tab on" data-t="new">Crear cuenta</button><button role="tab" class="tab" data-t="login">Ya tengo cuenta</button></div>' +
      '<form novalidate data-f="new"><h2>Recibe alertas de tasas en tu correo</h2>' +
      '<p class="muted">Te avisamos cuando cambien las tasas o aparezcan productos en las categorías que buscas. Solo te lo pedimos una vez: después compara y descarga PDF sin volver a escribirlo.</p>' +
      '<div class="field"><label for="au-email">Correo electrónico</label><input id="au-email" type="email" autocomplete="email" placeholder="tucorreo@ejemplo.com" required><div class="err" data-e="email"></div></div>' +
      '<label class="check"><input type="checkbox" id="au-priv" required><span>He leído y acepto la <button type="button" class="link" data-pol="privacy">Política de Privacidad</button></span></label><div class="err" data-e="priv"></div>' +
      '<label class="check"><input type="checkbox" id="au-terms" required><span>He leído y acepto la <button type="button" class="link" data-pol="terms">Política de Uso</button></span></label><div class="err" data-e="terms"></div>' +
      '<button class="btn cta wide" type="submit">Crear cuenta y activar alertas</button></form>' +
      '<form novalidate data-f="login" hidden><h2>Ingresa con tu correo</h2><p class="muted">Usa el mismo correo con el que creaste tu cuenta.</p>' +
      '<div class="field"><label for="au-email2">Correo electrónico</label><input id="au-email2" type="email" autocomplete="email" placeholder="tucorreo@ejemplo.com"><div class="err" data-e="email2"></div></div>' +
      '<button class="btn cta wide" type="submit">Ingresar</button></form>' +
      '<button class="link skip" type="button">Ahora no, solo quiero comparar</button></div>';
    var md = ui.modal(html, { label: 'Crear cuenta', onClose: function () { S.set({ authPromptSeen: true }); } });
    var el = md.el;
    ui.$$('.tab', el).forEach(function (t) {
      t.onclick = function () {
        ui.$$('.tab', el).forEach(function (x) { x.classList.toggle('on', x === t); });
        ui.$$('form', el).forEach(function (f) { f.hidden = f.dataset.f !== t.dataset.t; });
      };
    });
    ui.$$('[data-pol]', el).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); policy(b.dataset.pol); }; });
    ui.$('.skip', el).onclick = md.close;
    function err(k, m) { ui.$('[data-e="' + k + '"]', el).textContent = m || ''; }
    ui.$('[data-f="new"]', el).onsubmit = function (e) {
      e.preventDefault();
      var email = ui.$('#au-email', el).value.trim().toLowerCase(), pv = ui.$('#au-priv', el).checked, tm = ui.$('#au-terms', el).checked;
      err('email', u.validEmail(email) ? '' : 'Escribe un correo válido.');
      err('priv', pv ? '' : 'Debes aceptar la Política de Privacidad.');
      err('terms', tm ? '' : 'Debes aceptar la Política de Uso.');
      if (!u.validEmail(email) || !pv || !tm) return;
      var now = new Date().toISOString();
      var user = { email: email, createdAt: now, acceptedPrivacy: true, acceptedTerms: true, acceptedAt: now, alerts: true, frequency: 'semanal' };
      S.update(function (s) {
        s.user = user; s.users[email] = user;
        if (opts.cat && s.interests.indexOf(opts.cat) < 0) s.interests.push(opts.cat);
      });
      TC.alerts.snapshotAll();
      TC.alerts.email('Bienvenida a ' + TC.config.appName, 'Tu cuenta está lista. Te avisaremos de cambios en: ' + (TC.alerts.interestNames() || 'las categorías que sigas') + '.');
      md.close();
      if (!TC.api.emailReady()) { ui.toast('Listo. Verás las alertas en esta web; los avisos por correo se activarán pronto.'); return; }
      TC.api.subscribe({ email: email, interests: S.get().interests, frequency: user.frequency, acceptedPrivacy: true, acceptedTerms: true, acceptedAt: now })
        .then(function (r) { ui.toast(r && r.ok ? 'Te enviamos un correo a ' + email + ' para confirmar tu suscripción.' : 'No pudimos registrar tu correo ahora. Inténtalo más tarde desde Alertas.'); });
    };
    ui.$('[data-f="login"]', el).onsubmit = function (e) {
      e.preventDefault();
      var email = ui.$('#au-email2', el).value.trim().toLowerCase();
      if (!u.validEmail(email)) return err('email2', 'Escribe un correo válido.');
      var known = S.get().users[email];
      if (!known) { err('email2', 'No encontramos ese correo en este dispositivo. Crea tu cuenta.'); ui.$('[data-t="new"]', el).click(); ui.$('#au-email', el).value = email; return; }
      S.set({ user: known }); md.close(); ui.toast('Hola de nuevo, ' + email);
    };
  }

  /* ---------- Motor de alertas ---------- */
  TC.alerts = {
    interestNames: function () { return S.get().interests.map(function (id) { var c = ui.cat(id); return c ? c.name : id; }).join(', '); },
    keyRate: function (p) { if (p.rate) return p.rate.BOB != null ? p.rate.BOB : p.rate.USD; if (p.expReturn) return p.expReturn; return null; },
    snapshotAll: function () {
      return TC.api.products().then(function (list) {
        S.update(function (s) { list.forEach(function (p) { var r = TC.alerts.keyRate(p); if (r != null && s.snapshot[p.id] == null) s.snapshot[p.id] = r; }); });
      });
    },
    /* Vista previa de correos: SOLO en modo demostración. En producción los correos
     * los envía MailerLite a los grupos de cada categoría. */
    email: function (subject, body) {
      if (!TC.isDemo()) return;
      var s = S.get(); if (!s.user || !s.user.alerts) return;
      S.update(function (st) { st.outbox.unshift({ id: u.uid(), at: new Date().toISOString(), to: st.user.email, subject: subject, body: body }); st.outbox = st.outbox.slice(0, 20); });
    },
    /* Compara tasas actuales vs. la última vista y genera alertas */
    /* Novedades publicadas por el actualizador (productos nuevos en webs oficiales, cambios de tasa) */
    liveChanges: function () {
      var ch = (TC.data.live && TC.data.live.changes) || [], found = [];
      S.update(function (st) {
        st.seenChanges = st.seenChanges || [];
        ch.forEach(function (c) {
          if (st.seenChanges.indexOf(c.id) > -1) return;
          st.seenChanges.push(c.id);
          if (st.interests.length && st.interests.indexOf(c.cat) < 0) return;
          found.push({ id: u.uid(), at: c.date || new Date().toISOString(), cat: c.cat, read: false, title: c.title, text: c.text });
        });
        st.notifications = found.concat(st.notifications).slice(0, 40);
      });
      if (found.length) TC.alerts.email(found.length + ' novedad(es) en las webs oficiales', found.map(function (f) { return '• ' + f.title + ' — ' + f.text; }).join('\n'));
      return found.length;
    },
    check: function () {
      var nNew = TC.alerts.liveChanges();
      var s = S.get(); if (!s.interests.length) return Promise.resolve(nNew);
      return TC.api.products().then(function (list) {
        var found = [];
        S.update(function (st) {
          list.forEach(function (p) {
            if (st.interests.indexOf(p.cat) < 0) return;
            var r = TC.alerts.keyRate(p), old = st.snapshot[p.id];
            if (r == null) return;
            if (old != null && Math.abs(r - old) > 0.001) {
              var ent = ui.entity(p.entity), up = r > old;
              found.push({ id: u.uid(), at: new Date().toISOString(), cat: p.cat, productId: p.id, read: false,
                title: (up ? 'Subió' : 'Bajó') + ' la tasa de ' + p.name,
                text: ent.name + ': de ' + u.pct(old) + ' a ' + u.pct(r) + ' (' + ui.cat(p.cat).name + ').' });
            }
            st.snapshot[p.id] = r;
          });
          st.notifications = found.concat(st.notifications).slice(0, 40);
        });
        if (found.length) TC.alerts.email(found.length + ' cambio(s) en tus productos seguidos', found.map(function (f) { return '• ' + f.title + ' — ' + f.text; }).join('\n'));
        return found.length + nNew;
      });
    },
    /* Demostración: simula que el backend publica nuevas tasas */
    simulate: function () {
      if (!TC.isDemo()) return Promise.resolve(0);
      var s = S.get(), cats = s.interests.length ? s.interests : TC.data.categories.map(function (c) { return c.id; });
      return TC.api.products().then(function (list) {
        var pool = list.filter(function (p) { return cats.indexOf(p.cat) > -1 && p.rate && p.rate.BOB != null && !p.rateTable; });
        pool.sort(function () { return Math.random() - 0.5; });
        S.update(function (st) {
          pool.slice(0, 3).forEach(function (p) {
            var d = (Math.random() < 0.5 ? -1 : 1) * (0.1 + Math.round(Math.random() * 6) / 10);
            var o = st.rateOverrides[p.id] || {};
            Object.keys(p.rate).forEach(function (c) { if (p.rate[c] != null) o[c] = Math.max(0.1, +(p.rate[c] + d).toFixed(2)); });
            st.rateOverrides[p.id] = o;
          });
        });
        return TC.alerts.check();
      });
    },
    follow: function (catId) {
      var on;
      S.update(function (s) {
        var i = s.interests.indexOf(catId); on = i < 0;
        if (on) s.interests.push(catId); else s.interests.splice(i, 1);
      });
      if (on) TC.alerts.snapshotAll();
      var st = S.get();
      if (st.user && TC.api.emailReady()) TC.api.subscribe({ email: st.user.email, interests: st.interests, frequency: st.user.frequency, acceptedPrivacy: true, acceptedTerms: true, acceptedAt: st.user.acceptedAt });
      return on;
    }
  };

  TC.account = { open: authModal, policy: policy };
})(window.TC);
