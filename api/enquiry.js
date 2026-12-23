// Vercel serverless function: receives the website's forms and delivers each enquiry.
// Set ONE of these in Vercel > Project > Settings > Environment Variables, then redeploy:
//   RESEND_API_KEY + ENQUIRY_TO (+ optional ENQUIRY_FROM)   -> emails each enquiry (resend.com)
//   ENQUIRY_WEBHOOK_URL (+ ENQUIRY_WEBHOOK_SECRET)           -> POSTs JSON to the Google Sheet's Apps Script web app (or Zapier, Make, Slack)
// Nothing is stored here; the function only passes the message on.

const MAX = { name: 120, phone: 40, business: 160, message: 3000, page: 200, kind: 60 };

function clean(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n); }
function esc(s) { return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'method' }); }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  if (body.website) return res.status(200).json({ ok: true });            // spam trap field: quietly accept and drop
  const e = {};
  for (const k of Object.keys(MAX)) e[k] = clean(body[k], MAX[k]);
  if (!e.name || (!e.phone && !e.message)) return res.status(400).json({ ok: false, error: 'missing' });
  if (e.phone && !/^[+\d][\d\s()-]{6,}$/.test(e.phone)) return res.status(400).json({ ok: false, error: 'phone' });
  e.kind = e.kind || 'Enquiry';
  e.received = new Date().toISOString();

  const lines = [['Type', e.kind], ['Name', e.name], ['Phone / WhatsApp', e.phone], ['Business', e.business], ['Message', e.message], ['Page', e.page], ['Received', e.received]]
    .filter(([, v]) => v);
  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM || 'Shooting Stars website <onboarding@resend.dev>',
          to: process.env.ENQUIRY_TO.split(',').map(s => s.trim()),
          subject: `${e.kind}: ${e.name}`,
          text: lines.map(([k, v]) => `${k}: ${v}`).join('\n'),
          html: '<table>' + lines.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('') + '</table>',
        }),
      });
      if (!r.ok) throw new Error('email ' + r.status);
    } else if (process.env.ENQUIRY_WEBHOOK_URL) {
      // Google Apps Script answers a POST with a redirect to its result; fetch follows it and we read {ok}
      const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...e, secret: process.env.ENQUIRY_WEBHOOK_SECRET || undefined }), redirect: 'follow' });
      if (!r.ok) throw new Error('webhook ' + r.status);
      const j = await r.json().catch(() => null);
      if (j && j.ok === false) throw new Error('webhook said ' + (j.error || 'no'));
    } else {
      return res.status(503).json({ ok: false, error: 'not-configured' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('enquiry delivery failed', err.message);
    return res.status(502).json({ ok: false, error: 'delivery' });
  }
};
