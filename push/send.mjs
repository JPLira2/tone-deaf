// Tone Deaf: envía el recordatorio diario.
// Corre cada hora desde GitHub Actions y solo envía cuando la hora local coincide con la elegida en la app.
// TONE_DEAF_PUSH es el código que genera la app en Ajustes → Recordatorio diario.
import webpush from 'web-push';

const raw = process.env.TONE_DEAF_PUSH;
if (!raw) { console.log('Falta el secreto TONE_DEAF_PUSH: todavía no hay a quién avisar.'); process.exit(0); }

let cfg;
try { cfg = JSON.parse(Buffer.from(raw.trim(), 'base64').toString('utf8')); }
catch (e) { console.error('El secreto TONE_DEAF_PUSH no es un código válido de la app.'); process.exit(1); }
if (!cfg || cfg.v !== 1 || !cfg.sub || !cfg.sub.endpoint || !cfg.vapid) { console.error('Al código le faltan datos. Genera uno nuevo en la app.'); process.exit(1); }

const tz = cfg.tz || 'America/Santiago';
const hourNow = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: tz }).format(new Date()));
const force = process.env.FORCE === 'true';
if (!force && hourNow !== Number(cfg.hour)) { console.log(`Son las ${hourNow}:00 en ${tz}; el aviso es a las ${cfg.hour}:00. Nada que enviar.`); process.exit(0); }

const frases = [
  'La orquesta está afinando. Faltas tú.',
  'Tu butaca sigue vacía. Quince minutos y la llenas.',
  'El telón no se abre solo.',
  'Bach caminó 400 km. A ti te piden abrir una app.',
  'Hoy hay función. Tu racha lo agradece.',
  'Un ensayo corto también cuenta: tres minutos.',
  'Los intervalos te extrañan. Sobre todo el tritono.'
];
const payload = JSON.stringify({ title: 'Tone Deaf', body: frases[Math.floor(Math.random() * frases.length)] });
const subject = process.env.GITHUB_REPOSITORY ? `https://github.com/${process.env.GITHUB_REPOSITORY}` : 'https://github.com';

if (process.env.DRY === '1') { console.log('Prueba en seco: se enviaría', payload, 'a', new URL(cfg.sub.endpoint).host); process.exit(0); }
try {
  const r = await webpush.sendNotification(cfg.sub, payload, { vapidDetails: { subject, publicKey: cfg.vapid.pub, privateKey: cfg.vapid.priv }, TTL: 3600 });
  console.log('Recordatorio enviado. Respuesta del servicio:', r.statusCode);
} catch (e) {
  console.error('No se pudo enviar:', e.statusCode || '', e.body || e.message);
  if (e.statusCode === 404 || e.statusCode === 410) console.error('La suscripción ya no existe. Abre la app, activa de nuevo el recordatorio y pega el código nuevo.');
  process.exit(1);
}
