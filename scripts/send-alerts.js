#!/usr/bin/env node
/* Envía por correo las novedades nuevas (cambios de tasa y productos nuevos) a quienes
 * siguen cada categoría, usando MailerLite (plan gratis). Node 20+, sin dependencias.
 *
 * Lo ejecuta GitHub Actions después de guardar una actualización:
 *   node scripts/send-alerts.js --prev /ruta/anterior.json
 *   node scripts/send-alerts.js --prev ... --draft   (crea las campañas sin enviarlas, para revisar)
 *   node scripts/send-alerts.js --test               (crea una campaña de prueba en borrador)
 *
 * Necesita la variable MAILERLITE_API_KEY (secreto del repositorio). Sin ella no hace nada.
 * Los grupos por categoría están en js/config.js (mailerlite.groups). Por cada categoría con
 * novedades crea UNA campaña dirigida solo a su grupo. Nunca escribe la clave en los registros. */
'use strict';
const fs = require('fs');
const path = require('path');
const { boDate } = require('./lib/dates');

const ROOT = path.resolve(__dirname, '..');
const API = 'https://connect.mailerlite.com/api';
const SITE = (process.env.SITE_URL || 'https://tasaclara.github.io/tasaclara/').replace(/\/?$/, '/');
const LANG_ES_LATAM = 9;       // "Español (Latinoamérica)" para el texto de baja
const MAX_CAMPAIGNS = 13;      // como máximo una por categoría en cada ejecución
const MAX_ITEMS = 12;          // novedades por correo
const args = process.argv.slice(2);
const argVal = (k) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : null; };
const log = (...a) => console.log('[alertas]', ...a);

async function ml(method, url, body) {
  const r = await fetch(API + url, {
    method,
    headers: { Authorization: 'Bearer ' + process.env.MAILERLITE_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text();
  let j = null; try { j = text ? JSON.parse(text) : null; } catch { /* no es JSON */ }
  if (!r.ok) {
    const det = j && j.errors ? ' ' + JSON.stringify(j.errors).slice(0, 300) : '';
    throw new Error(method + ' ' + url.replace(/\d{6,}/g, '…') + ' → HTTP ' + r.status + ' ' + ((j && j.message) || text.slice(0, 200)) + det);
  }
  return j;
}

const txt = (t, marks) => (marks ? { type: 'text', text: t, marks } : { type: 'text', text: t });
const item = (nodes) => ({ type: 'listItem', content: [{ type: 'nodeParagraph', content: nodes }] });

async function buildCampaign({ name, subject, groupId, heading, intro, items, buttonUrl, buttonText, footer, send }) {
  const from = process.env.MAILERLITE_FROM || 'itaticreator@gmail.com';
  const fromName = process.env.MAILERLITE_FROM_NAME || 'TasaClara Bolivia';
  const c = await ml('POST', '/campaigns', {
    name, type: 'regular', language_id: LANG_ES_LATAM,
    emails: [{ subject, from_name: fromName, from, reply_to: from, editor: 'simple' }],
    groups: [String(groupId)]
  });
  const campaign = c.data, emailId = campaign.emails[0].id;
  let etag = (await ml('GET', '/emails/' + emailId)).etag;
  const add = async (block) => { const r = await ml('POST', '/emails/' + emailId + '/blocks', Object.assign({ etag }, block)); etag = r.etag; };
  await add({ type: 'heading', editor_content: { attrs: { level: 2 }, content: [txt(heading)] } });
  await add({ type: 'paragraph', editor_content: { content: [txt(intro)] } });
  await add({ type: 'bulleted_list', editor_content: { attrs: {}, content: items } });
  await add({ type: 'button', editor_content: { attrs: { url: buttonUrl }, content: [txt(buttonText)] } });
  await add({ type: 'paragraph', editor_content: { content: [txt(footer, [{ type: 'italic' }])] } });
  if (send) await ml('POST', '/campaigns/' + campaign.id + '/schedule', { delivery: 'instant' });
  return campaign;
}

function loadGroups() {
  const src = fs.readFileSync(path.join(ROOT, 'js/config.js'), 'utf8');
  const root = { location: { search: '' } };
  new Function('window', 'globalThis', src)(root, root); // config.js solo define TC.config
  return (root.TC.config.mailerlite || {}).groups || {};
}

async function main() {
  if (!process.env.MAILERLITE_API_KEY) { log('Sin MAILERLITE_API_KEY: no se envían correos.'); return; }
  const groups = loadGroups();
  const { categories } = require(path.join(ROOT, 'js/data/categories.js'));
  const catName = (id) => (categories.find((c) => c.id === id) || {}).name || id;
  const footer = 'Tasas efectivas promedio ponderadas publicadas por el Banco Central de Bolivia: no son ofertas personalizadas. Confirma siempre con la entidad antes de contratar. TasaClara Bolivia es un repositorio libre e independiente de información financiera boliviana. Contacto: itaticreator@gmail.com';

  if (args.includes('--test')) {
    const [cat, gid] = Object.entries(groups)[0] || [];
    if (!gid) throw new Error('No hay grupos en js/config.js (mailerlite.groups).');
    const c = await buildCampaign({ name: 'TasaClara · PRUEBA ' + boDate(), subject: 'Prueba de alertas de TasaClara', groupId: gid,
      heading: 'Así se verán tus alertas', intro: 'Este es un correo de prueba en borrador: no se envió a nadie.',
      items: [item([txt('Ejemplo: ', [{ type: 'bold' }]), txt('bajó la tasa de DPF a 360 días en un banco: 5,20 % → 4,90 %.')])],
      buttonUrl: SITE + '#cat-' + cat, buttonText: 'Ver en TasaClara', footer, send: false });
    log('Campaña de prueba creada en borrador (' + c.id + '). Revísala en MailerLite → Campaigns → Drafts.');
    return;
  }

  const live = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/live-data.json'), 'utf8'));
  const prevFile = argVal('--prev');
  let prev = null; try { prev = prevFile ? JSON.parse(fs.readFileSync(prevFile, 'utf8')) : null; } catch { prev = null; }
  if (!prev) { log('Sin datos anteriores: no se puede saber qué es nuevo. No se envía nada.'); return; }
  const seen = new Set((prev.changes || []).map((c) => c.id));
  const fresh = (live.changes || []).filter((c) => !seen.has(c.id));
  if (!fresh.length) { log('Sin novedades nuevas.'); return; }

  const byCat = {};
  fresh.forEach((c) => { (byCat[c.cat] = byCat[c.cat] || []).push(c); });
  const send = !args.includes('--draft');
  let n = 0;
  for (const cat of Object.keys(byCat)) {
    if (n >= MAX_CAMPAIGNS) break;
    const gid = groups[cat];
    if (!gid) { log('Sin grupo de MailerLite para "' + cat + '": se omite.'); continue; }
    const list = byCat[cat].slice(0, MAX_ITEMS);
    const items = list.map((c) => item(c.url && /^https?:\/\//.test(c.url)
      ? [txt(c.title + ': ', [{ type: 'bold' }]), txt(c.text + ' '), txt('Ver en la web oficial', [{ type: 'link', attrs: { href: c.url } }])]
      : [txt(c.title + ': ', [{ type: 'bold' }]), txt(c.text)]));
    const name = catName(cat);
    try {
      const c = await buildCampaign({
        name: 'TasaClara · ' + name + ' · ' + boDate(),
        subject: list.length === 1 ? list[0].title : list.length + ' novedades en ' + name,
        groupId: gid, heading: 'Novedades en ' + name,
        intro: 'Hola. Estas son las novedades de ' + name + ' que detectamos hoy en la publicación del Banco Central de Bolivia y en las webs oficiales de las entidades:',
        items, buttonUrl: SITE + '#cat-' + cat, buttonText: 'Comparar en TasaClara', footer, send
      });
      n++;
      log((send ? 'Enviada' : 'Borrador:') + ' campaña de ' + name + ' (' + list.length + ' novedades, id ' + c.id + ').');
    } catch (e) { console.error('[alertas] No se pudo crear la campaña de ' + name + ': ' + e.message); process.exitCode = 1; }
  }
}

main().catch((e) => { console.error('[alertas] Error:', e.message); process.exit(1); });
