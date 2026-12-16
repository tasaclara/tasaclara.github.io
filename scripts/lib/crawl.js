/* Detección de productos en la web oficial de una entidad.
 * Lee los enlaces (<a>) de la página, se queda con los del mismo sitio y los clasifica
 * por palabras clave en las categorías de la app. Ajusta KEYWORDS si un banco usa otros
 * nombres. Para sitios que cargan el menú con JavaScript, agrega en entities.js
 * productPages: ['https://.../personas/creditos', ...] con las páginas de listado. */
'use strict';

const KEYWORDS = [
  ['soat', /\bsoat\b/i],
  ['seguros-vehiculares', /seguro[s]?[\s-]*(automotor|vehicular|de[\s-]*auto)|automotor/i],
  ['seguros-salud', /seguro[s]?[\s-]*(de[\s-]*)?(salud|m[eé]dico)|salud/i],
  ['seguros-vida', /seguro[s]?[\s-]*(de[\s-]*)?vida|desgravamen/i],
  ['seguros-viaje', /seguro[s]?[\s-]*(de[\s-]*)?viaje|asistencia[\s-]*(al[\s-]*)?viajero|travel/i],
  ['tarjetas-credito', /tarjeta[s]?[\s-]*(de[\s-]*)?(cr[eé]dito|d[eé]bito|prepag)|visa|mastercard|amex/i],
  ['dpf', /plazo[\s-]*fijo|\bdpf\b/i],
  ['cuentas-ahorro', /caja[\s-]*de[\s-]*ahorro|cuenta[s]?[\s-]*(de[\s-]*)?ahorro|ahorro/i],
  ['creditos-hipotecarios', /hipotecari|vivienda|casa[\s-]*propia|mi[\s-]*casa/i],
  ['creditos-vehiculares', /veh[ií]cul|autom[oó]vil|cr[eé]dito[\s-]*auto|\bauto\b|moto/i],
  ['prestamos-personales', /consumo|pr[eé]stamo[s]?[\s-]*personal|cr[eé]dito[s]?[\s-]*personal|libre[\s-]*disponibilidad|asalariad/i],
  ['pensiones', /pensi[oó]n|jubilaci|aporte[s]?[\s-]*voluntari|largo[\s-]*plazo/i],
  ['otros', /microcr[eé]dito|pyme|productiv|leasing|boleta[s]?[\s-]*de[\s-]*garant|fondo[s]?[\s-]*de[\s-]*inversi/i]
];
const SKIP = /login|ingresar|banca[\s-]*(por[\s-]*)?internet|facebook|twitter|instagram|linkedin|youtube|whatsapp|tiktok|mailto:|tel:|javascript:|#$|\.pdf$|\.jpg$|\.png$|noticia|blog|trabaja|empleo|reclamo|punto[\s-]*de[\s-]*reclamo|sucursal|agencia|cajero|tarifario|transparencia|memoria|accionista|inversionista|bolsa/i;

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();

function classifyLinks(html, pageUrl, entity) {
  const base = new URL(pageUrl);
  const out = [];
  for (const m of html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let url;
    try { url = new URL(m[1].trim(), base); } catch (e) { continue; }
    if (!/^https?:$/.test(url.protocol)) continue;
    const host = url.hostname.replace(/^www\./, ''), own = base.hostname.replace(/^www\./, '');
    if (host !== own && !host.endsWith('.' + own)) continue; // solo enlaces del sitio oficial
    url.hash = '';
    const text = strip(m[2]) || (m[0].match(/(?:title|aria-label)\s*=\s*["']([^"']+)/i) || [])[1] || '';
    const hay = text + ' ' + decodeURIComponent(url.pathname).replace(/[-_/]/g, ' ');
    if (!text || text.length > 80 || SKIP.test(hay) || url.pathname === '/' ) continue;
    const hit = KEYWORDS.find(([, re]) => re.test(hay));
    if (!hit) continue;
    url.protocol = 'https:';
    out.push({ cat: hit[0], name: text.charAt(0).toUpperCase() + text.slice(1), url: url.href });
  }
  return out;
}

module.exports = { classifyLinks, KEYWORDS };
