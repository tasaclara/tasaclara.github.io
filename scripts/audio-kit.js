#!/usr/bin/env node
/* Kit de grabación para hablantes nativos.
 *   node scripts/audio-kit.js
 * 1) Escribe audio/frases.csv: una fila por frase, con su id y el texto en los 4 idiomas.
 *    El hablante graba cada frase y guarda el archivo como audio/<idioma>/<id>.mp3
 *    (idioma: es, ay, qu o gn). También sirve .m4a, .ogg o .wav con el mismo nombre.
 * 2) Escribe audio/manifest.json con las grabaciones que ya existen. La app usa la grabación
 *    cuando la hay y, si no, la voz del navegador.
 * Vuelve a correr el script cada vez que agregues grabaciones. */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const UI = require(path.join(ROOT, 'js/i18n-ui.js'));

/* Diccionario fijo de js/i18n.js (claves data-i18n) */
global.window = { TC: { config: {} } };
global.localStorage = { getItem: () => null, setItem: () => {} };
global.document = { documentElement: {}, querySelectorAll: () => [] };
require(path.join(ROOT, 'js/i18n.js'));
const D = global.window.TC.i18n.dict;

/* Mismo id que js/audio.js */
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 4).join('-') || 'x';
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
const id = (es) => { es = norm(es); return slug(es) + '-' + hash(es); };

const rows = new Map();
Object.keys(D.es).forEach((k) => rows.set(D.es[k], { ay: D.ay[k] || '', qu: D.qu[k] || '', gn: D.gn[k] || '' }));
Object.keys(UI.rows).forEach((es) => { if (!rows.has(es)) rows.set(es, UI.rows[es]); });

const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
const LANGS = ['es', 'ay', 'qu', 'gn'];
const EXT = ['.mp3', '.m4a', '.ogg', '.wav'];
const manifest = { es: {}, ay: {}, qu: {}, gn: {} };
let csv = 'id,español,aymara,quechua,guaraní,archivo_es,archivo_ay,archivo_qu,archivo_gn\n';
let have = 0;
for (const [es, t] of rows) {
  const i = id(es);
  csv += [i, es, t.ay, t.qu, t.gn].map(q).join(',') + ',' + LANGS.map((l) => q('audio/' + l + '/' + i + '.mp3')).join(',') + '\n';
  for (const l of LANGS) {
    for (const e of EXT) {
      const f = path.join(ROOT, 'audio', l, i + e);
      if (fs.existsSync(f)) { manifest[l][i] = 'audio/' + l + '/' + i + e; have++; break; }
    }
  }
}
fs.mkdirSync(path.join(ROOT, 'audio'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'audio/frases.csv'), '﻿' + csv);
fs.writeFileSync(path.join(ROOT, 'audio/manifest.json'), JSON.stringify(manifest, null, 1));
console.log(rows.size + ' frases en audio/frases.csv · ' + have + ' grabaciones en audio/manifest.json');
