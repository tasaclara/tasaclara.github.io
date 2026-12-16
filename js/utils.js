/* Utilidades: formato de montos en Bs./USD, escape HTML, fechas. */
(function (TC) {
  var L = TC.config.locale;
  var nf2 = new Intl.NumberFormat(L, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var nf0 = new Intl.NumberFormat(L, { maximumFractionDigits: 0 });
  var nfp = new Intl.NumberFormat(L, { minimumFractionDigits: 1, maximumFractionDigits: 2 });

  TC.CUR = { BOB: { code: 'BOB', sym: 'Bs.', name: 'Bolivianos' }, USD: { code: 'USD', sym: 'USD', name: 'Dólares' } };

  TC.u = {
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    num: function (v) { return nf0.format(Math.round(v)); },
    money: function (v, cur, dec) {
      if (v == null || isNaN(v)) return '—';
      var f = dec === 0 ? nf0 : nf2;
      return TC.CUR[cur || 'BOB'].sym + '\u00a0' + f.format(v);
    },
    pct: function (v) { return v == null || isNaN(v) ? '—' : nfp.format(v) + ' %'; },
    /* Convierte un monto en Bs. a la moneda pedida */
    fromBs: function (v, cur) { return cur === 'USD' ? v / TC.config.exchangeRate : v; },
    toBs: function (v, cur) { return cur === 'USD' ? v * TC.config.exchangeRate : v; },
    fromUsd: function (v, cur) { return cur === 'USD' ? v : v * TC.config.exchangeRate; },
    /* Lee un número escrito por la persona: "50.000", "50000", "1.250,50" */
    parseNum: function (s) {
      s = String(s || '').trim().replace(/\s/g, '');
      if (!s) return NaN;
      if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
      else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
      return parseFloat(s.replace(/[^\d.-]/g, ''));
    },
    termLabel: function (n, unit) {
      if (unit === 'dias') return n + ' días';
      if (unit === 'anios') return n + (n === 1 ? ' año' : ' años');
      if (n >= 24 && n % 12 === 0) return n + ' meses (' + n / 12 + ' años)';
      return n + ' meses';
    },
    /* Fecha sin hora ("2026-11-16"): se muestra tal cual, sin desfase de zona horaria */
    date: function (d) {
      var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
      return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
    },
    dateTime: function (d) {
      if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)) return TC.u.date(d);
      d = d ? new Date(d) : new Date();
      // Siempre en hora de Bolivia, aunque el navegador esté en otra zona horaria
      return d.toLocaleDateString(L, { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'America/La_Paz' }) + ' ' +
        d.toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/La_Paz' });
    },
    today: function () { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
    uid: function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); },
    validEmail: function (e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || '').trim()); },
    clamp: function (v, a, b) { return Math.min(b, Math.max(a, v)); }
  };
})(window.TC);

/* Estado de frescura de los datos: evita presentar como recientes datos que no se renovaron.
 * Devuelve { level: 'ok' | 'aviso' | 'viejo', text, checkedAt, rates: {...} } */
(function (TC) {
  TC.freshness = function () {
    var L = (TC.data && TC.data.live) || {}, R = L.rates || {}, S = (L.status && L.status.sources) || {}, u = TC.u;
    var today = u.today(), level = 'ok', notes = [];
    var days = function (a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); };
    if (R.validTo) {
      var age = days(R.validTo, today);
      if (age > TC.config.staleRatesDays) { level = 'viejo'; notes.push('Las tasas son de hace ' + age + ' días: el BCB no ha publicado una semana nueva o no pudimos obtenerla.'); }
    }
    ['rates', 'exchange', 'catalog'].forEach(function (k) {
      var s = S[k];
      if (s && s.status === 'error') {
        if (level === 'ok') level = 'aviso';
        notes.push({ rates: 'La última revisión de tasas del BCB falló', exchange: 'La última revisión del dólar oficial falló', catalog: 'Las webs de las entidades no respondieron' }[k] +
          (s.lastSuccessAt ? ' (último dato correcto: ' + u.dateTime(s.lastSuccessAt) + ')' : '') + '. Se muestran los datos anteriores.');
      }
    });
    var vig = R.validFrom && R.validTo ? 'vigentes del ' + u.date(R.validFrom) + ' al ' + u.date(R.validTo) : (R.week || '');
    var checked = (L.status && L.status.checkedAt) || L.generatedAt;
    var updated = (S.rates && S.rates.updatedAt) || L.generatedAt;
    return { level: level, notes: notes, vigencia: vig, checkedAt: checked, updatedAt: updated,
      text: 'Tasas BCB ' + vig + '. Obtenidas el ' + u.dateTime(updated) + '. Última revisión: ' + u.dateTime(checked) + '.' };
  };
})(window.TC);
