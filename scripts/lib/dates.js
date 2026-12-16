/* Fechas en hora de Bolivia (America/La_Paz, UTC-4 todo el año, sin horario de verano)
 * y lectura de las fechas en texto que publica el BCB. Sin dependencias. */
'use strict';
const OFFSET_H = -4;
const MESES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
const pad = (n) => String(n).padStart(2, '0');

/* Fecha y hora de Bolivia de un instante, como "2026-12-16T07:00:00-04:00" */
function boISO(d = new Date()) {
  const t = new Date(d.getTime() + OFFSET_H * 3600e3);
  return t.toISOString().slice(0, 19) + '-04:00';
}
/* Solo la fecha de Bolivia: "2026-12-16" */
const boDate = (d = new Date()) => boISO(d).slice(0, 10);
const iso = (y, m, d) => (y && m && d && m <= 12 && d <= 31 ? y + '-' + pad(m) + '-' + pad(d) : null);

/* "Semana del 16 al 22 de noviembre de 2026"
 * "Semana del 30 de noviembre al 6 de diciembre de 2026"
 * "Semana del 28 de diciembre de 2026 al 3 de enero de 2027"
 * -> { validFrom: '2026-11-16', validTo: '2026-11-22' } o null si no se entiende. */
function parseWeek(txt) {
  const s = String(txt || '').toLowerCase().replace(/\s+/g, ' ');
  const m = s.match(/del (\d{1,2})(?: de ([a-z]+))?(?: de (\d{4}))? al (\d{1,2}) de ([a-z]+) de (\d{4})/);
  if (!m || !MESES[m[5]] || (m[2] && !MESES[m[2]])) return null;
  const m2 = MESES[m[5]], y2 = +m[6];
  const m1 = m[2] ? MESES[m[2]] : m2;
  const y1 = m[3] ? +m[3] : (m1 > m2 ? y2 - 1 : y2);
  const validFrom = iso(y1, m1, +m[1]), validTo = iso(y2, m2, +m[4]);
  if (!validFrom || !validTo || validFrom > validTo) return null;
  return { validFrom, validTo };
}

/* "04/12/2026", "jueves, 4 de diciembre de 2026" -> "2026-12-04" (o null) */
function parseDayMonthYear(txt) {
  const s = String(txt || '').toLowerCase();
  let m = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return iso(+m[3], +m[2], +m[1]);
  m = s.match(/(\d{1,2}) de ([a-z]+) de (\d{4})/);
  if (m && MESES[m[2]]) return iso(+m[3], MESES[m[2]], +m[1]);
  return null;
}

/* Días completos entre dos fechas "AAAA-MM-DD" (b - a) */
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

module.exports = { boISO, boDate, parseWeek, parseDayMonthYear, daysBetween };
