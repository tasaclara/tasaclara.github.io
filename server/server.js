/* Servidor local SIN dependencias (Node 18+). La web publicada usa GitHub Pages;
 * este servidor es para desarrollo o para alojar tu propia API.
 *  - Sirve SOLO los archivos públicos de la webapp (index.html, css, js, vendor, data, audio).
 *  - Expone una API REST con los mismos datos de js/data/.
 *
 *  Uso:  node server/server.js                 (http://127.0.0.1:8080)
 *        PORT=3000 HOST=0.0.0.0 node server/server.js   (para exponerlo en la red)
 *        UPDATE_EVERY_HOURS=24 node server/server.js    (ejecuta el actualizador cada 24 h)
 *        ALLOWED_ORIGINS=https://tasaclara.github.io    (orígenes que pueden llamar a la API)
 *  Para que la app use esta API: en js/config.js pon apiBaseUrl: '/api'
 *
 *  Seguridad: lista blanca de archivos, sin acceso a .git/scripts/server, límite de tamaño
 *  y de frecuencia en la API, validación de entradas, baja de suscripción con token,
 *  cabeceras de seguridad (CSP, nosniff, frame-ancestors) y errores sin detalles internos. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || '127.0.0.1';
const SUBS_FILE = path.join(__dirname, 'subscriptions.json');
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const PUBLIC_FILES = new Set(['/index.html', '/terminos.html', '/manifest.webmanifest', '/favicon.ico', '/robots.txt', '/sitemap.xml']);
const PUBLIC_DIRS = ['/css/', '/js/', '/vendor/', '/data/', '/audio/', '/img/'];
const MAX_BODY = 10 * 1024;

const { categories } = require('../js/data/categories.js');
const { entities } = require('../js/data/entities.js');
const { build } = require('../js/data/products.js');
const LIVE = path.join(ROOT, 'js/data/live-data.js');
const loadLive = () => { delete require.cache[require.resolve(LIVE)]; return require(LIVE); };
const CAT_IDS = new Set(categories.map((c) => c.id));
const FREQS = new Set(['inmediata', 'semanal', 'mensual']);

const loadProducts = async (category) => { const all = build(entities, loadLive()); return category ? all.filter((p) => p.cat === category) : all; };

/* ---------- Suscripciones (archivo local; en producción usa MailerLite o tu base de datos) ---------- */
function readSubs() { try { return JSON.parse(fs.readFileSync(SUBS_FILE, 'utf8')); } catch { return {}; } }
function writeSubs(s) { // escritura atómica: nunca deja el archivo a medias
  const tmp = SUBS_FILE + '.' + process.pid + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(s, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, SUBS_FILE);
}
const hashToken = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');
const safeEqual = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const validEmail = (e) => typeof e === 'string' && e.length <= 254 && /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/.test(e);

/* ---------- Límite de frecuencia por IP (en memoria) ---------- */
const hits = new Map();
function rateLimited(ip, limit = 20, windowMs = 60e3) {
  const now = Date.now(), h = hits.get(ip) || { n: 0, t: now };
  if (now - h.t > windowMs) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v.t > windowMs) hits.delete(k);
  return h.n > limit;
}

/* ---------- Respuestas ---------- */
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self'; connect-src 'self' https://assets.mailerlite.com https://connect.mailerlite.com; form-action 'self' https://assets.mailerlite.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'"
};
function cors(req) {
  const o = req.headers.origin;
  if (!o || !ALLOWED_ORIGINS.includes(o)) return {};
  return { 'Access-Control-Allow-Origin': o, Vary: 'Origin', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS', 'Access-Control-Max-Age': '600' };
}
function json(req, res, code, data) {
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, SECURITY_HEADERS, cors(req)));
  res.end(code === 204 ? undefined : JSON.stringify(data));
}
function readBody(req) {
  return new Promise((ok, ko) => {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return ko(Object.assign(new Error('Se espera JSON'), { status: 415 }));
    let b = '', size = 0, done = false;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY && !done) { done = true; ko(Object.assign(new Error('Solicitud demasiado grande'), { status: 413 })); req.resume(); return; }
      if (!done) b += c;
    });
    req.on('end', () => { if (done) return; done = true; try { const v = JSON.parse(b || '{}'); if (!v || typeof v !== 'object' || Array.isArray(v)) throw 0; ok(v); } catch { ko(Object.assign(new Error('JSON inválido'), { status: 400 })); } });
    req.on('error', () => { if (!done) { done = true; ko(Object.assign(new Error('Error de lectura'), { status: 400 })); } });
  });
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

function notFound(res) { res.writeHead(404, SECURITY_HEADERS); res.end('No encontrado'); }
function serveStatic(req, res, pathname) {
  let rel;
  try { rel = decodeURIComponent(pathname === '/' ? '/index.html' : pathname); } catch { res.writeHead(400, SECURITY_HEADERS); return res.end('Solicitud inválida'); }
  if (rel.includes('\0') || rel.includes('\\')) { res.writeHead(400, SECURITY_HEADERS); return res.end('Solicitud inválida'); }
  rel = path.posix.normalize(rel);
  const allowed = PUBLIC_FILES.has(rel) || PUBLIC_DIRS.some((d) => rel.startsWith(d));
  if (!allowed || rel.split('/').some((seg) => seg.startsWith('.')) || !TYPES[path.extname(rel)]) return notFound(res);
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep)) return notFound(res);
  fs.realpath(file, (e1, real) => { // evita salir de la carpeta mediante enlaces simbólicos
    if (e1 || !real.startsWith(ROOT + path.sep)) return notFound(res);
    fs.stat(real, (e2, st) => {
      if (e2 || !st.isFile()) return notFound(res);
      res.writeHead(200, Object.assign({ 'Content-Type': TYPES[path.extname(rel)], 'Content-Length': st.size, 'Cache-Control': rel.startsWith('/data/') ? 'no-cache' : 'public, max-age=300' }, SECURITY_HEADERS));
      if (req.method === 'HEAD') return res.end();
      fs.createReadStream(real).on('error', () => res.destroy()).pipe(res);
    });
  });
}

async function handleApi(req, res, url) {
  const p = url.pathname, m = req.method;
  const ip = req.socket.remoteAddress || '?';
  if (m === 'OPTIONS') return json(req, res, 204);
  if (m === 'GET' || m === 'HEAD') {
    if (p === '/api/categories') return json(req, res, 200, categories);
    if (p === '/api/entities') return json(req, res, 200, entities);
    if (p === '/api/live') return json(req, res, 200, loadLive());
    if (p === '/api/products') {
      const c = url.searchParams.get('category');
      if (c && !CAT_IDS.has(c)) return json(req, res, 400, { ok: false, error: 'Categoría desconocida' });
      return json(req, res, 200, await loadProducts(c));
    }
  }
  if (p === '/api/subscriptions' && m === 'POST') {
    if (rateLimited(ip, 10)) return json(req, res, 429, { ok: false, error: 'Demasiadas solicitudes. Intenta en un minuto.' });
    const b = await readBody(req);
    const email = typeof b.email === 'string' ? b.email.trim().toLowerCase() : '';
    if (!validEmail(email)) return json(req, res, 400, { ok: false, error: 'Correo inválido' });
    if (b.acceptedPrivacy !== true || b.acceptedTerms !== true) return json(req, res, 400, { ok: false, error: 'Debe aceptar ambas políticas' });
    const interests = Array.isArray(b.interests) ? [...new Set(b.interests.filter((x) => typeof x === 'string' && CAT_IDS.has(x)))] : [];
    const frequency = FREQS.has(b.frequency) ? b.frequency : 'semanal';
    const subs = readSubs(), old = subs[email], now = new Date().toISOString();
    // Un tercero no puede cambiar la suscripción de otra persona: si ya existe, exige su token.
    if (old && !(typeof b.token === 'string' && safeEqual(hashToken(b.token), old.tokenHash))) return json(req, res, 200, { ok: true, pending: true });
    const token = old ? b.token : crypto.randomBytes(24).toString('base64url');
    subs[email] = { email, interests, frequency, acceptedPrivacy: true, acceptedTerms: true, acceptedAt: (old && old.acceptedAt) || now, updatedAt: now, tokenHash: hashToken(token) };
    writeSubs(subs);
    return json(req, res, 200, { ok: true, token }); // el token se guarda en el navegador para gestionar o borrar la suscripción
  }
  if (p.startsWith('/api/subscriptions/') && m === 'DELETE') {
    if (rateLimited(ip, 10)) return json(req, res, 429, { ok: false, error: 'Demasiadas solicitudes.' });
    let email;
    try { email = decodeURIComponent(p.slice('/api/subscriptions/'.length)).trim().toLowerCase(); } catch { return json(req, res, 400, { ok: false, error: 'Correo inválido' }); }
    const token = url.searchParams.get('token') || '';
    const subs = readSubs();
    if (subs[email] && safeEqual(hashToken(token), subs[email].tokenHash)) { delete subs[email]; writeSubs(subs); }
    return json(req, res, 200, { ok: true }); // misma respuesta exista o no: no revela qué correos están suscritos
  }
  return json(req, res, 404, { error: 'No encontrado' });
}

const server = http.createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://localhost'); } catch { res.writeHead(400); return res.end(); }
  try {
    if (url.pathname.startsWith('/api/')) return await handleApi(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, Object.assign({ Allow: 'GET, HEAD' }, SECURITY_HEADERS)); return res.end(); }
    serveStatic(req, res, url.pathname);
  } catch (e) {
    if (e && e.status) return json(req, res, e.status, { ok: false, error: e.message });
    console.error('[servidor]', e);
    json(req, res, 500, { ok: false, error: 'Error interno' }); // sin detalles internos
  }
});
server.headersTimeout = 15e3;
server.requestTimeout = 30e3;
server.listen(PORT, HOST, () => console.log(`TasaClara Bolivia en http://${HOST}:${PORT}  (API en /api)`));

/* Actualización automática programada (opcional). Corre en un proceso aparte y luego valida. */
const EVERY = Number(process.env.UPDATE_EVERY_HOURS || 0);
if (EVERY > 0) {
  const { execFile } = require('child_process');
  const run = () => execFile(process.execPath, [path.join(ROOT, 'scripts/update-data.js')], { cwd: ROOT, timeout: 15 * 60e3 }, (err, out, errOut) => {
    if (err && err.code !== 2) return console.error('[actualizador] falló:', String(errOut || err.message).trim());
    execFile(process.execPath, [path.join(ROOT, 'scripts/validate-data.js')], { cwd: ROOT }, (e2, o2) => console.log('[validador]', String(o2 || '').trim()));
  });
  run();
  setInterval(run, EVERY * 3600 * 1000);
}
