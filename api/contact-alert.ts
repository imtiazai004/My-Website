// Emails the owner when a visitor sends a message: POST /api/contact-alert
// Called after the message is already saved, so a failed email never loses one.
//
// Vercel environment variables:
//   RESEND_API_KEY  key of the Resend account. Without it no email is sent.
//   ALERT_EMAIL     who gets the alert (default below). While mail goes out from Resend's
//                   shared address, this must be the address the Resend account was made with.
//   ALERT_FROM      optional sender, once the domain is verified at Resend.
const DEFAULT_ALERT_EMAIL = 'info@aisofttechsolution.com';
const DEFAULT_FROM = 'AI Soft Tech Solution website <onboarding@resend.dev>';
const ADMIN_URL = 'https://aisofttechsolution.com/sts-x9k2m7p4-console';
const ALLOWED_ORIGIN = /^https:\/\/(www\.)?aisofttechsolution\.com$/;

// Best effort per server instance, like api/chat.ts. Extra messages are still in the admin panel.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_VISITOR = 3;
const MAX_TOTAL = 15;
let sent: { ip: string; at: number }[] = [];

function allowed(ip: string): boolean {
  const now = Date.now();
  sent = sent.filter((s) => now - s.at < WINDOW_MS);
  if (sent.length >= MAX_TOTAL || sent.filter((s) => s.ip === ip).length >= MAX_PER_VISITOR) return false;
  sent.push({ ip, at: now });
  return true;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!ALLOWED_ORIGIN.test(String(req.headers.origin || ''))) return res.status(403).json({ error: 'Not allowed' });

  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > 200 || !message) {
    return res.status(400).json({ error: 'Invalid message' });
  }

  // The page the visitor wrote from. Only a plain path is accepted.
  const page = typeof req.body?.page === 'string' && /^\/[\w\-/]{0,150}$/.test(req.body.page) ? req.body.page : 'unknown';

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('contact-alert: RESEND_API_KEY is not set');
    return res.status(200).json({ sent: false, reason: 'no key' });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (!allowed(ip)) return res.status(429).json({ sent: false });

  try {
    const mail = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from: process.env.ALERT_FROM || DEFAULT_FROM,
        to: [process.env.ALERT_EMAIL || DEFAULT_ALERT_EMAIL],
        reply_to: email,
        subject: `New website message from ${email}`,
        text: `From: ${email}\nPage: ${page}\n\n${message.slice(0, 5000)}\n\nReply to this email to answer them.\nAll messages: ${ADMIN_URL}`,
      }),
    });
    if (!mail.ok) console.error('contact-alert: Resend answered', mail.status, (await mail.text()).slice(0, 200));
    return res.status(200).json(mail.ok ? { sent: true } : { sent: false, reason: `mail service ${mail.status}` });
  } catch (e) {
    console.error('contact-alert failed', e);
    return res.status(200).json({ sent: false });
  }
}
