/* Motor de cálculo: elegibilidad y métricas comparables por tipo de producto.
 * Todas las cifras son ESTIMACIONES referenciales. */
(function (TC) {
  var u = TC.u;

  function m(key, label, value, display, better) { return { key: key, label: label, value: value, display: display, better: better || null }; }

  /* Tabla de amortización (sistema francés, cuota fija) */
  function loanSchedule(P, annualPct, n, desgPct) {
    var i = Math.pow(1 + annualPct / 100, 1 / 12) - 1;
    var cuota = i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n));
    var bal = P, intTot = 0, desgTot = 0, firstDesg = P * (desgPct || 0) / 100;
    for (var k = 0; k < n; k++) {
      var it = bal * i; intTot += it; desgTot += bal * (desgPct || 0) / 100; bal -= (cuota - it);
    }
    return { i: i, cuota: cuota, cuotaTotal: cuota + firstDesg, intereses: intTot, desgravamen: desgTot, total: cuota * n + desgTot };
  }

  /* Interés ganado en `days` días con una tasa EFECTIVA anual (base 360), como las que publica
   * el BCB en sus tasas pasivas. A 360 días coincide con monto x tasa. */
  function effectiveGain(A, annualPct, days) { return A * (Math.pow(1 + annualPct / 100, days / 360) - 1); }

  function rateFor(p, cur) { return p.rate ? p.rate[cur] : null; }

  /* Devuelve { eligible, reasons[], rate, primary, metrics[] } */
  TC.calc = {
    loanSchedule: loanSchedule,
    effectiveGain: effectiveGain,
    compute: function (cat, p, q) {
      var cur = q.currency || 'BOB', reasons = [], metrics = [], primary = null, rate = null;
      var A = q.amount;
      if (p.currencies.indexOf(cur) < 0) reasons.push('No disponible en ' + TC.CUR[cur].sym);
      if (p.min != null && A != null && cat.amount && cat.amount.isMoney !== false && A < u.fromBs(p.min, cur) - 0.01)
        reasons.push('Monto mínimo ' + u.money(u.fromBs(p.min, cur), cur, 0));
      if (p.max != null && A != null && cat.amount && cat.amount.isMoney !== false && A > u.fromBs(p.max, cur) + 0.01)
        reasons.push('Monto máximo ' + u.money(u.fromBs(p.max, cur), cur, 0));
      if (q.term && p.termMin && (q.term < p.termMin || q.term > p.termMax))
        reasons.push('Plazo permitido: ' + u.termLabel(p.termMin, cat.term.unit) + ' a ' + u.termLabel(p.termMax, cat.term.unit));
      var income = cat.calc === 'card' ? A : q.income;
      if (p.minIncome && income && u.toBs(income, cur) < p.minIncome)
        reasons.push('Ingreso mínimo ' + u.money(u.fromBs(p.minIncome, cur), cur, 0));

      if (q.green === 'eco' && cat.greenFilter && !p.green) reasons.push('No es un crédito para autos eléctricos o híbridos');

      if (cat.calc === 'cards' && p.card) {
        if (q.kind && q.kind !== 'all' && p.kind !== q.kind) reasons.push('Es una tarjeta de ' + p.kindLabel.toLowerCase());
        if (q.network && q.network !== 'all' && p.network !== q.network) reasons.push(p.network ? 'Marca ' + p.network : 'La web no indica la marca');
        rate = p.rate && p.rate.BOB != null ? p.rate.BOB : null;
        var mt = p.maint;
        if (rate != null) primary = m('rate', 'Tasa de interés anual', rate, u.pct(rate), 'low');
        else if (mt != null) primary = m('maint', 'Mantenimiento mensual', mt, mt ? u.money(mt, 'BOB', 0) : 'Sin costo', 'low');
        else primary = m('none', 'Tasa y costos', null, 'En la web oficial');
        metrics.push(m('kind', 'Tipo', null, p.kindLabel), m('net', 'Marca', null, p.network || 'No indicada'));
        if (primary.key !== 'rate') metrics.push(m('rate', 'Tasa de interés anual', rate, rate != null ? u.pct(rate) : 'No publicada', 'low'));
        metrics.splice(0, 0, primary);
        if (primary.key !== 'maint') metrics.push(m('maint', 'Mantenimiento mensual', mt, mt == null ? 'No publicado' : mt ? u.money(mt, 'BOB', 0) : 'Sin costo', 'low'));
        metrics.push(m('inc', 'Ingreso mínimo', p.minIncome, p.minIncome ? u.money(p.minIncome, 'BOB', 0) : 'No publicado', 'low'));
        if (p.limitMin || p.limitMax) metrics.push(m('lim', 'Límite de crédito', p.limitMax || p.limitMin, (p.limitMin ? u.money(p.limitMin, 'BOB', 0) : '—') + (p.limitMax ? ' a ' + u.money(p.limitMax, 'BOB', 0) : ' o más'), 'high'));
        var sk = rate != null ? rate : mt != null ? 1000 + mt : 1e6;
        return { eligible: !reasons.length, reasons: reasons, rate: rate, primary: primary, metrics: metrics, sortKey: sk };
      }
      if (p.info) {
        primary = m('info', 'Tasa / precio', null, 'Consultar en la web oficial');
        metrics.push(primary, m('type', 'Tipo de entidad', null, (TC.ui.entity(p.entity).type || '—')));
        return { eligible: true, reasons: [], rate: null, primary: primary, metrics: metrics, info: true };
      }
      switch (cat.calc) {
        case 'loan': {
          rate = rateFor(p, cur);
          if (rate == null) break;
          var s = loanSchedule(A, rate, q.term, p.desgravamen || 0);
          primary = m('cuota', 'Cuota mensual estimada', s.cuotaTotal, u.money(s.cuotaTotal, cur), 'low');
          metrics.push(m('rate', 'Tasa (' + p.rateKind + ')', rate, u.pct(rate), 'low'), primary,
            m('int', 'Total intereses', s.intereses, u.money(s.intereses, cur, 0), 'low'),
            m('total', 'Total a pagar', s.total, u.money(s.total, cur, 0), 'low'));
          if (q.income) {
            var ratio = s.cuotaTotal / q.income * 100;
            metrics.push(m('ratio', 'Cuota / ingreso', ratio, u.pct(ratio), 'low'));
            if (ratio > 40) reasons.push('La cuota supera el 40 % de tu ingreso');
          }
          if (p.downPayment != null) metrics.push(m('down', 'Cuota inicial exigida', p.downPayment, p.downPayment + ' %', 'low'));
          break;
        }
        case 'card': {
          rate = rateFor(p, cur);
          if (rate == null) break;
          if (q.brand && q.brand !== 'Todas' && p.brand !== q.brand) reasons.push('Marca ' + p.brand);
          if (q.benefit && q.benefit !== 'Todos' && (p.tags || []).indexOf(q.benefit) < 0) reasons.push('Sin beneficio "' + q.benefit + '"');
          var line = Math.min(A * p.lineFactor, u.fromBs(p.maxLine, cur));
          var fee = u.fromBs(p.annualFee, cur);
          var base = cur === 'USD' ? 150 : 1000;
          var cost = fee + base * rate / 100;
          primary = m('cost', 'Costo anual estimado*', cost, u.money(cost, cur, 0), 'low');
          metrics.push(m('rate', 'Tasa (TEA)', rate, u.pct(rate), 'low'), primary,
            m('line', 'Línea estimada', line, u.money(line, cur, 0), 'high'),
            m('fee', 'Membresía anual', fee, fee ? u.money(fee, cur, 0) : 'Sin costo', 'low'),
            m('brand', 'Marca', null, p.brand));
          break;
        }
        case 'deposit': {
          var tbl = p.rateTable[cur];
          if (!tbl) break;
          rate = tbl[q.term];
          if (!rate) {
            var avail = Object.keys(tbl).map(function (k) { return u.termLabel(+k, 'dias'); });
            reasons.push('Sin operaciones a ' + u.termLabel(q.term, 'dias') + ' esta semana' + (avail.length ? ' (sí a: ' + avail.join(', ') + ')' : ''));
            rate = null; break;
          }
          var gain = effectiveGain(A, rate, q.term);
          primary = m('gain', 'Ganancia estimada', gain, u.money(gain, cur), 'high');
          metrics.push(m('rate', 'Tasa anual (' + u.termLabel(q.term, 'dias') + ')', rate, u.pct(rate), 'high'), primary,
            m('total', 'Total al vencimiento', A + gain, u.money(A + gain, cur, 0), 'high'));
          break;
        }
        case 'savings': {
          rate = rateFor(p, cur);
          if (rate == null) break;
          var it = effectiveGain(A, rate, 360); // 12 meses con tasa efectiva anual
          primary = m('int', 'Intereses estimados 12 meses', it, u.money(it, cur), 'high');
          metrics.push(m('rate', 'Tasa efectiva prom.', rate, u.pct(rate), 'high'), primary,
            m('total', 'Saldo al año', A + it, u.money(A + it, cur, 0), 'high'));
          break;
        }
        case 'soat': {
          var prem = (p.tariff[q.vehicleType] || {})[q.use];
          if (prem == null) break;
          primary = m('prem', 'Prima anual', prem, u.money(prem, 'BOB'), 'low');
          metrics.push(primary, m('cov', 'Coberturas', null, p.coverage.join(' · ')));
          break;
        }
        case 'insuranceRate': {
          var pr = Math.max(A * p.ratePct / 100, u.fromBs(p.minPremium, cur));
          primary = m('prem', 'Prima anual estimada', pr, u.money(pr, cur, 0), 'low');
          metrics.push(m('rate', 'Tasa sobre el valor', p.ratePct, u.pct(p.ratePct), 'low'), primary,
            m('month', 'Equivalente mensual', pr / 12, u.money(pr / 12, cur), 'low'),
            m('ded', 'Deducible', null, p.deductible));
          break;
        }
        case 'health': {
          var age = A, f = age < 30 ? 0.85 : age < 40 ? 1 : age < 50 ? 1.35 : age < 60 ? 1.9 : 2.8;
          var mon = u.fromBs(p.baseMonthly * f * (1 + 0.75 * (q.dependents || 0)), cur);
          primary = m('prem', 'Prima mensual estimada', mon, u.money(mon, cur), 'low');
          metrics.push(primary, m('year', 'Prima anual', mon * 12, u.money(mon * 12, cur, 0), 'low'),
            m('limit', 'Límite anual de cobertura', u.fromBs(p.coverLimit, cur), u.money(u.fromBs(p.coverLimit, cur), cur, 0), 'high'),
            m('copay', 'Copago', null, p.copay));
          break;
        }
        case 'life': {
          var ag = q.age || 35, fac = Math.max(0.6, Math.pow(1.07, ag - 35));
          var py = Math.max(A / 1000 * p.perMil * fac, u.fromBs(p.minPremium, cur));
          primary = m('prem', 'Prima anual estimada', py, u.money(py, cur, 0), 'low');
          metrics.push(primary, m('month', 'Equivalente mensual', py / 12, u.money(py / 12, cur), 'low'),
            m('cov', 'Coberturas', null, p.coverage.join(' · ')));
          break;
        }
        case 'travel': {
          var d = (p.daily || {})[q.destination];
          if (d == null) break;
          var tot = Math.max(d * A, p.minPremium);
          var tc = u.fromUsd(tot, cur);
          primary = m('prem', 'Prima total del viaje', tc, u.money(tc, cur), 'low');
          metrics.push(primary, m('day', 'Costo por día', u.fromUsd(d, cur), u.money(u.fromUsd(d, cur), cur), 'low'),
            m('med', 'Cobertura médica', null, p.coverMedical));
          break;
        }
        case 'pension': {
          rate = p.expReturn;
          var n = q.term * 12, c = A * (1 - p.feePct / 100), r = rate / 100 / 12;
          var fv = c * (Math.pow(1 + r, n) - 1) / r, paid = A * n;
          primary = m('fv', 'Saldo proyectado', fv, u.money(fv, cur, 0), 'high');
          metrics.push(m('rate', 'Rentabilidad esperada', rate, u.pct(rate), 'high'), primary,
            m('paid', 'Total aportado', paid, u.money(paid, cur, 0)),
            m('gain', 'Ganancia proyectada', fv - paid, u.money(fv - paid, cur, 0), 'high'),
            m('fee', 'Comisión s/aporte', p.feePct, u.pct(p.feePct), 'low'));
          if (q.term < p.termMin) reasons.push('Plazo mínimo ' + p.termMin + ' años');
          break;
        }
        default: {
          rate = rateFor(p, cur);
          if (rate == null) break;
          var yr = A * rate / 100;
          var isGain = /Rentab/.test(p.rateKind);
          primary = m('year', isGain ? 'Rendimiento anual estimado' : 'Costo anual estimado', yr, u.money(yr, cur, 0), isGain ? 'high' : 'low');
          metrics.push(m('type', 'Tipo', null, p.subtype), m('rate', p.rateKind, rate, u.pct(rate)), primary);
        }
      }
      if (!primary && !reasons.length) reasons.push('Sin datos para los filtros elegidos');
      return { eligible: reasons.length === 0, reasons: reasons, rate: rate, primary: primary, metrics: metrics };
    }
  };
})(window.TC);
