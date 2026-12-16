/* Lector mínimo (sin dependencias) del Excel semanal de tasas del BCB:
 * "PUBLICACION AAAA MM DD TASAS ACT Y PAS.xlsx" con hojas ACT y PAS.
 * Funciona en Node (zlib) y en el navegador (DecompressionStream). */
'use strict';

/* Descomprime un .xlsx (zip). inflateRaw(Uint8Array) -> Promise<Uint8Array|string> */
async function unzip(buf, inflateRaw) {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  let e = u8.length - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('No es un archivo .xlsx válido');
  const n = dv.getUint16(e + 10, true);
  let o = dv.getUint32(e + 16, true);
  const out = {}, dec = new TextDecoder();
  for (let i = 0; i < n; i++) {
    const method = dv.getUint16(o + 10, true), size = dv.getUint32(o + 20, true);
    const fl = dv.getUint16(o + 28, true), xl = dv.getUint16(o + 30, true), cl = dv.getUint16(o + 32, true), lo = dv.getUint32(o + 42, true);
    const name = dec.decode(u8.subarray(o + 46, o + 46 + fl));
    if (/\.xml$/.test(name)) {
      const lfl = dv.getUint16(lo + 26, true), lxl = dv.getUint16(lo + 28, true);
      const data = u8.subarray(lo + 30 + lfl + lxl, lo + 30 + lfl + lxl + size);
      const raw = method === 0 ? data : await inflateRaw(data);
      out[name] = typeof raw === 'string' ? raw : dec.decode(raw);
    }
    o += 46 + fl + xl + cl;
  }
  return out;
}

const unescapeXml = (s) => s.replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

function sharedStrings(xml) {
  if (!xml) return [];
  return (xml.match(/<si>[\s\S]*?<\/si>/g) || []).map((si) => unescapeXml((si.match(/<t[^>]*>([\s\S]*?)<\/t>/g) || []).map((t) => t.replace(/<[^>]+>/g, '')).join('')));
}

/* Devuelve filas como { A: 'texto', B: 10.5, ... } */
function rows(xml, ss) {
  return (xml.match(/<row[\s\S]*?<\/row>/g) || []).map((r) => {
    const row = {};
    (r.match(/<c [^>]*?(?:\/>|>[\s\S]*?<\/c>)/g) || []).forEach((c) => {
      const ref = (c.match(/ r="([A-Z]+)\d+"/) || [])[1];
      if (ref && / t="inlineStr"/.test(c)) { row[ref] = unescapeXml((c.match(/<t[^>]*>([\s\S]*?)<\/t>/g) || []).map((t) => t.replace(/<[^>]+>/g, '')).join('')); return; }
      const v = (c.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
      if (!ref || v == null) return;
      row[ref] = / t="s"/.test(c) ? ss[+v] : (isNaN(+v) ? unescapeXml(v) : +v);
    });
    return row;
  });
}

const COLS_ACT = ['B', 'C', 'D', 'E', 'F'], COLS_ACT_ME = ['G', 'H', 'I', 'J', 'K'];
const COLS_PAS = ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], COLS_PAS_ME = ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S'];
const norm = (s) => String(s || '').trim().replace(/\s+/g, ' ');
const num = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : 0);

/* Parsea el libro y devuelve { week, reference, byKey } */
async function parseWorkbook(buf, inflateRaw) {
  const z = await unzip(buf, inflateRaw);
  const ss = sharedStrings(z['xl/sharedStrings.xml']);
  const sheets = Object.keys(z).filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort();
  const parsed = sheets.map((k) => rows(z[k], ss));
  const isPas = (rs) => rs.some((r) => /PASIVAS/i.test(norm(r.A)));
  const act = parsed.find((rs) => !isPas(rs) && rs.some((r) => /ACTIVAS/i.test(norm(r.A))));
  const pas = parsed.find(isPas);
  if (!act || !pas) throw new Error('No se encontraron las hojas ACT y PAS');

  const byKey = {};
  let week = '', reference = null;
  const take = (rs, kind) => {
    rs.forEach((r) => {
      const a = norm(r.A);
      if (!week && /^Semana del/i.test(a)) week = a.replace(/\s*\(.*$/, '');
      if (kind === 'act' && /^\d{2}\/\d{2}\/\d{4} al \d{2}\/\d{2}\/\d{4}$/.test(a)) reference = { treMN: num(r.B), treME: num(r.E), vigencia: a };
      const values = Object.keys(r).filter((k) => k !== 'A' && typeof r[k] === 'number');
      if (!a || values.length < 5 || /^\d{2}\//.test(a)) return;
      byKey[a] = byKey[a] || {};
      if (byKey[a][kind]) return; // nombre repetido en otro grupo: se conserva el primero
      byKey[a][kind] = kind === 'act'
        ? { BOB: COLS_ACT.map((c) => num(r[c])), USD: COLS_ACT_ME.map((c) => num(r[c])) }
        : { BOB: COLS_PAS.map((c) => num(r[c])), USD: COLS_PAS_ME.map((c) => num(r[c])) };
    });
  };
  take(act, 'act'); take(pas, 'pas');
  Object.keys(byKey).forEach((k) => {
    byKey[k].act = byKey[k].act || { BOB: [0, 0, 0, 0, 0], USD: [0, 0, 0, 0, 0] };
    byKey[k].pas = byKey[k].pas || { BOB: Array(9).fill(0), USD: Array(9).fill(0) };
  });
  return { week, reference, byKey };
}

if (typeof module !== 'undefined' && module.exports) module.exports = { unzip, parseWorkbook };
if (typeof window !== 'undefined') window.BCBXLSX = { unzip, parseWorkbook };
