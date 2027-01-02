/* Cuenta por correo, políticas (privacidad y uso) y motor de alertas.
 * El correo se pide SOLO una vez, desde el día siguiente a la primera visita, o desde "Alertas / Mi cuenta":
 * nunca en búsquedas, filtros, comparaciones ni descargas. */
(function (TC) {
  var u = TC.u, esc = u.esc, ui = TC.ui, S = TC.store;

  var MAIL = 'itaticreator@gmail.com', FULL = '<p><a class="link" href="terminos.html" target="_blank" rel="noopener">Leer la versión completa</a> · Contacto: <a class="link" href="mailto:' + MAIL + '">' + MAIL + '</a></p>';
  var INTRO = '<p class="muted">' + esc(TC.config.appName) + ' es un repositorio gratuito de información financiera boliviana, disponible libremente en internet. Vigente desde el 16/12/2026.</p>';
  var PRIVACY = '<h2>Política de Privacidad</h2>' + INTRO +
    '<h4>1. Sin registro obligatorio</h4><p>Puedes buscar, comparar y descargar reportes sin dar ningún dato. No pedimos cédula, ingresos reales, cuentas bancarias ni contraseñas.</p>' +
    '<h4>2. Lo que se guarda en tu navegador</h4><p>Tus categorías seguidas, búsquedas, comparaciones, idioma y, si lo escribes, tu correo. Quedan solo en tu dispositivo y puedes borrarlos desde "Alertas → Borrar mis datos de este dispositivo" o desde la configuración de tu navegador.</p>' +
    '<h4>3. Alertas por correo</h4><p>Solo si te suscribes: guardamos tu correo y las categorías que elijas en nuestro servicio de envío de correos (MailerLite), para avisarte de cambios de tasas o productos nuevos. No los vendemos ni los cedemos a entidades financieras. Puedes darte de baja con el enlace de cada correo o escribiéndonos. Borrar los datos de tu dispositivo no te da de baja.</p>' +
    '<h4>4. Datos técnicos</h4><p>El sitio se aloja en GitHub Pages y usa Google Fonts, que pueden registrar datos de conexión como tu IP. No usamos cookies publicitarias ni seguimiento.</p>' +
    '<h4>5. Tus derechos</h4><p>Puedes pedir acceder, corregir o eliminar tus datos escribiendo a ' + MAIL + '. Respetamos los artículos 21 y 130 de la Constitución Política del Estado.</p>' + FULL;
  var TERMS = '<h2>Política de Uso</h2>' + INTRO +
    '<h4>1. Qué es</h4><p>Un repositorio informativo e independiente. No somos un banco ni una entidad financiera, no damos créditos ni vendemos productos, y no estamos afiliados al BCB, la ASFI, la APS ni a las entidades que mostramos.</p>' +
    '<h4>2. Información pública con fuente</h4><p>Las tasas son promedios ponderados publicados por el Banco Central de Bolivia, no ofertas personalizadas. Cuotas y rendimientos son estimaciones. La fuente válida es siempre la entidad: confirma antes de contratar.</p>' +
    '<h4>3. No es asesoramiento financiero</h4><p>El contenido es informativo y educativo. Las decisiones que tomes son tu responsabilidad.</p>' +
    '<h4>4. Uso libre</h4><p>Puedes consultar, descargar, imprimir y compartir la información libremente. Si reutilizas los datos, cita la fuente original. No está permitido usar la plataforma con fines ilícitos o engañosos.</p>' +
    '<h4>5. Correcciones</h4><p>Si ves un dato equivocado o eres una entidad que quiere actualizar su información, escribe a ' + MAIL + '.</p>' + FULL;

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
        /* Primera visita: lo ya publicado queda en la lista como leído, sin aviso ni contador */
        var firstVisit = !st.seenChanges;
        st.seenChanges = st.seenChanges || [];
        ch.forEach(function (c) {
          if (st.seenChanges.indexOf(c.id) > -1) return;
          st.seenChanges.push(c.id);
          if (st.interests.length && st.interests.indexOf(c.cat) < 0) return;
          found.push({ id: u.uid(), at: c.date || new Date().toISOString(), cat: c.cat, read: firstVisit, title: c.title, text: c.text });
        });
        st.notifications = found.concat(st.notifications).slice(0, 40);
        if (firstVisit) found = [];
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
      // Solo al seguir: dejar de seguir no da de baja y volver a enviar el correo lo inscribiría de nuevo
      if (on && st.user && TC.api.emailReady()) TC.api.subscribe({ email: st.user.email, interests: st.interests, frequency: st.user.frequency, acceptedPrivacy: true, acceptedTerms: true, acceptedAt: st.user.acceptedAt });
      return on;
    }
  };

  TC.account = { open: authModal, policy: policy, mail: MAIL };
})(window.TC);
