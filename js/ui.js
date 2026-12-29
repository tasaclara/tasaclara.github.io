/* Componentes de interfaz reutilizables: iconos, modales, avisos,
 * cuadro numérico de monto, recuadro de Educación Financiera, tarjetas. */
(function (TC) {
  var u = TC.u, esc = u.esc;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  TC.ui = {
    $: $, $$: $$,
    icon: function (name, cls) {
      return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + (TC.data.icons[name] || '') + '</svg>';
    },
    cat: function (id) { return TC.data.categories.filter(function (c) { return c.id === id; })[0]; },
    entity: function (id) { return (TC.entitiesById || {})[id] || { name: id, color: '#555' }; },

    /* ---------- Avisos breves ---------- */
    toast: function (msg, action) {
      var box = $('#toasts'), el = document.createElement('div');
      el.className = 'toast'; el.setAttribute('role', 'status');
      el.innerHTML = '<span>' + esc(msg) + '</span>' + (action ? '<button class="link">' + esc(action.label) + '</button>' : '');
      if (action) el.querySelector('button').onclick = function () { action.fn(); el.remove(); };
      box.appendChild(el); setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 300); }, 4200);
    },

    /* ---------- Modal accesible ---------- */
    modal: function (html, opts) {
      opts = opts || {};
      var wrap = document.createElement('div');
      wrap.className = 'modal-wrap';
      wrap.innerHTML = '<div class="modal ' + (opts.wide ? 'wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.label || 'Diálogo') + '">' +
        '<button class="modal-x" aria-label="Cerrar">×</button>' + html + '</div>';
      var last = document.activeElement;
      function close() { wrap.remove(); document.removeEventListener('keydown', onKey); if (last && last.focus) last.focus(); if (opts.onClose) opts.onClose(); }
      function onKey(e) { if (e.key === 'Escape') close(); }
      wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
      wrap.querySelector('.modal-x').onclick = close;
      document.addEventListener('keydown', onKey);
      document.body.appendChild(wrap);
      var f = wrap.querySelector('input,button:not(.modal-x),a'); if (f) f.focus();
      return { el: wrap, close: close };
    },

    /* ---------- Cuadro numérico (sin slider) ---------- */
    numField: function (o) {
      var cur = o.isMoney === false ? '' : '<span class="num-cur">' + esc(TC.CUR[o.cur || 'BOB'].sym) + '</span>';
      var unit = o.unit ? '<span class="num-unit">' + esc(o.unit) + '</span>' : '';
      var presets = (o.presets || []).map(function (p) {
        return '<button type="button" class="chip sm" data-preset="' + p + '">' + u.num(p) + '</button>';
      }).join('');
      return '<div class="field num-field" data-num="' + o.id + '" data-min="' + o.min + '" data-max="' + o.max + '" data-step="' + o.step + '">' +
        '<label for="' + o.id + '">' + esc(o.label) + (o.optional ? ' <small>(opcional)</small>' : '') + '</label>' +
        '<div class="num">' +
          '<button type="button" class="num-btn" data-d="-1" aria-label="Disminuir">−</button>' + cur +
          '<input id="' + o.id + '" type="text" inputmode="decimal" autocomplete="off" value="' + (o.value == null || o.value === '' ? '' : u.num(o.value)) + '"' +
            (o.placeholder ? ' placeholder="' + esc(o.placeholder) + '"' : '') + ' aria-describedby="' + o.id + '-msg">' + unit +
          '<button type="button" class="num-btn" data-d="1" aria-label="Aumentar">+</button>' +
        '</div>' +
        '<div class="num-msg" id="' + o.id + '-msg">' + (o.hint ? esc(o.hint) : 'Entre ' + u.num(o.min) + ' y ' + u.num(o.max)) + '</div>' +
        (presets ? '<div class="presets">' + presets + '</div>' : '') + '</div>';
    },
    /* Conecta un numField. onChange(valor|null) se llama al escribir (sin bloquear) y al ajustar. */
    bindNum: function (root, id, onChange, optional) {
      var f = $('[data-num="' + id + '"]', root); if (!f) return;
      var inp = $('input', f), msg = $('.num-msg', f), base = msg.textContent;
      var min = +f.dataset.min, max = +f.dataset.max, step = +f.dataset.step;
      var timer;
      function state(v, final) {
        f.classList.remove('warn');
        if (isNaN(v)) { if (optional && !inp.value.trim()) { msg.textContent = base; onChange(null); return null; } f.classList.add('warn'); msg.textContent = 'Escribe solo números'; return null; }
        if (v < min || v > max) {
          var lim = v < min ? min : max;
          if (final) { msg.textContent = 'Ajustamos al ' + (v < min ? 'mínimo' : 'máximo') + ' permitido: ' + u.num(lim); inp.value = u.num(lim); onChange(lim); return lim; }
          f.classList.add('warn'); msg.textContent = (v < min ? 'Mínimo ' : 'Máximo ') + u.num(lim); return null;
        }
        msg.textContent = base; onChange(v); return v;
      }
      inp.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { state(u.parseNum(inp.value)); }, 280); });
      inp.addEventListener('focus', function () { var v = u.parseNum(inp.value); if (!isNaN(v)) inp.value = String(v); inp.select(); });
      inp.addEventListener('blur', function () { clearTimeout(timer); var v = u.parseNum(inp.value); var r = state(v, true); if (r != null) inp.value = u.num(r); });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); nudge(e.key === 'ArrowUp' ? 1 : -1); }
        if (e.key === 'Enter') inp.blur();
      });
      function nudge(d) {
        var v = u.parseNum(inp.value); if (isNaN(v)) v = min;
        v = u.clamp(Math.round((v + d * step) / step) * step, min, max);
        inp.value = u.num(v); state(v, true);
      }
      $$('.num-btn', f).forEach(function (b) { b.onclick = function () { nudge(+b.dataset.d); }; });
      $$('[data-preset]', f).forEach(function (b) { b.onclick = function () { var v = +b.dataset.preset; inp.value = u.num(v); state(v, true); }; });
    },

    /* ---------- Recuadro de Educación Financiera (dinámico por categoría) ---------- */
    eduBox: function (catId, compact) {
      var e = TC.data.education[catId]; if (!e) return '';
      var c = TC.ui.cat(catId);
      return '<section class="edu" aria-labelledby="edu-t">' +
        '<div class="edu-head"><span class="edu-ico">' + TC.ui.icon('book') + '</span><h3 id="edu-t">' + esc(e.title) + '</h3></div>' +
        '<p>' + esc(e.summary) + '</p>' +
        '<h4>¿Cuándo conviene?</h4><ul class="ticks">' + e.when.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
        '<h4>Glosario en palabras simples</h4><dl class="gloss">' +
        e.glossary.slice(0, compact ? 5 : 99).map(function (g) { return '<div><dt>' + esc(g.term) + '</dt><dd>' + esc(g.def) + '</dd></div>'; }).join('') + '</dl>' +
        (compact ? '<a class="link" href="#edu-' + catId + '">Ver todo sobre ' + esc(c.name) + ' →</a>' : '') + '</section>';
    },

    /* Logo oficial de la entidad (solo identifica) o, si no hay, sus iniciales. El nombre siempre va escrito al lado. */
    entityBadge: function (ent) {
      if (ent.logo) {
        return '<span class="badge logo-ent"' + (ent.logoBg ? ' style="--c:' + esc(ent.logoBg) + '"' : '') + ' aria-hidden="true"><img src="img/entidades/' + esc(ent.logo) + '" alt="" loading="lazy" decoding="async"></span>';
      }
      var m = ent.name.match(/\(([A-ZÁÉÍÓÚÑ]{2,4})\)/);
      var base = ent.name.replace(/\(.*\)/, '').replace(/^(Banco PYME|Banco|Seguros|Aseguradora|Cooperativa|IFD|EFV|Gestora Pública de la)\s+/i, '').replace(/\b(de|la|del|los)\b/gi, '').trim();
      var words = base.split(/\s+/).filter(Boolean);
      var ini = m ? m[1] : (words.length > 1 ? words[0][0] + words[1][0] : base.slice(0, 3)).toUpperCase();
      return '<span class="badge" style="--c:' + esc(ent.color) + '" aria-hidden="true">' + esc(ini) + '</span>';
    },

    /* Botón "Solicitar": lleva a la web oficial (página del producto si el actualizador la encontró) */
    applyBtn: function (p, big) {
      if (p.applyUrl && /^https:\/\//.test(p.applyUrl)) {
        return '<a class="btn cta ' + (big ? '' : 'sm') + '" href="' + esc(p.applyUrl) + '" target="_blank" rel="noopener" title="Abre la web oficial de la entidad">' + esc(TC.t('apply')) + ' ↗</a>';
      }
      return '<a class="btn soft ' + (big ? '' : 'sm') + '" href="https://www.asfi.gob.bo" target="_blank" rel="noopener" title="Web oficial aún no verificada: consulta el registro de ASFI">Buscar en ASFI ↗</a>';
    },

    /* ---------- Detalle de producto ---------- */
    detail: function (p, cat, res, cur) {
      var ent = TC.ui.entity(p.entity);
      function list(t, a) { return a && a.length ? '<h4>' + t + '</h4><ul class="ticks">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
      var range = p.min != null && cat.amount && cat.amount.isMoney !== false ? u.money(u.fromBs(p.min, cur), cur, 0) + ' a ' + (p.max > 9e7 ? 'sin tope' : u.money(u.fromBs(p.max, cur), cur, 0)) : null;
      var term = p.termMin && cat.term ? u.termLabel(p.termMin, cat.term.unit) + ' a ' + u.termLabel(p.termMax, cat.term.unit) : null;
      var html = '<div class="det-head">' + TC.ui.entityBadge(ent) + '<div><h2>' + esc(p.name) + '</h2><p class="muted">' + esc(ent.name) + ' · ' + esc(ent.type) + ' · Regulador: ' + esc(ent.regulator) + '</p></div></div>' +
        '<div class="det-metrics">' + res.metrics.map(function (m) { return '<div><small>' + esc(m.label) + '</small><b>' + esc(m.display) + '</b></div>'; }).join('') + '</div>' +
        (res.eligible ? '' : '<p class="warnbox">No cumple tu búsqueda: ' + esc(res.reasons.join(' · ')) + '</p>') +
        '<div class="det-grid"><div>' +
        '<h4>Resumen de condiciones</h4><p>' + esc(p.conditions || '') + '</p>' +
        '<h4>Comisiones y gastos</h4><p>' + esc(p.fees || '—') + '</p>' +
        (range ? '<h4>Monto</h4><p>' + esc(range) + '</p>' : '') + (term ? '<h4>Plazo</h4><p>' + esc(term) + '</p>' : '') +
        '<h4>Monedas</h4><p>' + p.currencies.map(function (c) { return TC.CUR[c].sym; }).join(' y ') + '</p>' +
        '</div><div>' + list('Requisitos básicos', p.requirements) + list('Beneficios destacados', p.benefits) + list('Coberturas', p.coverage) +
        list('A favor', p.pros) + list('En contra', p.cons) + '</div></div>' +
        '<div class="det-apply">' + TC.ui.applyBtn(p, true) + (p.applyUrl ? '<span class="muted">Te llevamos a ' + esc(p.applyUrl.replace(/^https:\/\//, '')) + ', la web oficial de ' + esc(ent.name) + '. La solicitud se hace allí.</span>' : '<span class="muted">Aún no verificamos la web oficial de esta entidad.</span>') + '</div>' +
        (p.card ? '<p class="fine">Revisado el ' + esc(p.updated) + '. Fuente: <a href="' + esc(p.sourceUrl) + '" target="_blank" rel="noopener">' + esc(p.sourceLabel || 'web oficial') + ' de ' + esc(ent.name) + '</a>.</p>' :
        '<p class="fine">Dato: ' + esc(p.updated) + '. Fuente: <a href="' + esc(p.sourceUrl) + '" target="_blank" rel="noopener">' + (p.info ? 'web oficial' : 'Banco Central de Bolivia') + '</a>. ' + esc(TC.config.sampleDataNotice) + '</p>');
      return TC.ui.modal(html, { wide: true, label: p.name });
    }
  };
})(window.TC);
