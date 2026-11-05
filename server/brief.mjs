// The form endpoint for "Talk to an engineer" and "Request the capability
// statement". One function on web-standard Request and Response, so the same
// code runs on Netlify, Vercel and Cloudflare (see the thin adapters in
// netlify/functions, api and functions/api) and in tools/serve.mjs locally.
//
// Environment (secrets live in the host's environment settings, never in git):
//   BRIEF_TO         where briefs go, comma separated
//   BRIEF_FROM       the sender, on a domain the email provider has verified
//   RESEND_API_KEY   send through Resend, or
//   POSTMARK_TOKEN   send through Postmark
//   SEND_EMAIL       or a Cloudflare send_email binding to a verified address
//   BRIEF_OUTBOX     local folder to write briefs to instead (preview and tests)
//
// Spam protection without a captcha: a honeypot field, a time trap (forms
// sent within 2.5 s of loading), a link count and a per-address rate limit.
// Suspected spam gets the same success response and is dropped.

const LIMITS = { brief: 5000, name: 120, company: 160, email: 254, phone: 40, role: 120, country: 80, purpose: 2000 };
const SENT = { brief: '/contact/sent/', capability: '/capability-statement/sent/' };
const BACK = { brief: '/contact/', capability: '/capability-statement/' };
const recent = new Map();

function clean(value, max) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max + 1);
}

function oneLine(value) {
  return value.replace(/\s+/g, ' ').trim();
}

async function readFields(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) {
    const body = await request.json();
    return { get: (k) => body[k], all: (k) => (Array.isArray(body[k]) ? body[k] : body[k] ? [body[k]] : []) };
  }
  const form = await request.formData();
  return { get: (k) => form.get(k), all: (k) => form.getAll(k) };
}

export function validate(kind, f) {
  const errors = {};
  const v = {
    kind,
    brief: clean(f.get('brief'), LIMITS.brief),
    name: oneLine(clean(f.get('name'), LIMITS.name)),
    company: oneLine(clean(f.get('company'), LIMITS.company)),
    email: oneLine(clean(f.get('email'), LIMITS.email)),
    phone: oneLine(clean(f.get('phone'), LIMITS.phone)),
    role: oneLine(clean(f.get('role'), LIMITS.role)),
    country: oneLine(clean(f.get('country'), LIMITS.country)),
    purpose: clean(f.get('purpose'), LIMITS.purpose),
    inputs: [...new Set(f.all('inputs').map(String))].filter((x) => ['A', 'B', 'C', 'D'].includes(x)),
  };

  if (kind === 'brief') {
    if (!v.brief) errors.brief = 'Tell us what has to work. One sentence is enough.';
    else if (v.brief.length > LIMITS.brief) errors.brief = 'Keep it under 5,000 characters. You can send the rest when an engineer replies.';
  } else {
    if (!v.company) errors.company = 'Enter the organisation the statement is for.';
    if (!v.name) errors.name = 'Enter your name, so we know who to send it to.';
    if (v.purpose.length > LIMITS.purpose) errors.purpose = 'Keep this under 2,000 characters.';
  }
  if (!v.email) errors.email = 'Enter your work email, so an engineer can reply.';
  else if (v.email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) {
    errors.email = 'Enter an email address in the form name@company.com.';
  }
  if (v.name.length > LIMITS.name) errors.name = 'Keep your name under 120 characters.';
  if (v.company.length > LIMITS.company) errors.company = 'Keep the organisation name under 160 characters.';
  if (v.phone && !/^[+()\d\s.-]{6,40}$/.test(v.phone)) errors.phone = 'Use digits, spaces and a leading + only, or leave the phone number empty.';
  return { values: v, errors };
}

function looksLikeSpam(f, values, ip, now) {
  if (clean(f.get('hp_field'), 200)) return 'honeypot';
  const t = Number(f.get('t'));
  if (Number.isFinite(t) && t > 0 && now - t < 2500) return 'too fast';
  const links = (values.brief.match(/https?:\/\//gi) || []).length + (values.purpose.match(/https?:\/\//gi) || []).length;
  if (links > 3) return 'links';
  if (ip) {
    const times = (recent.get(ip) || []).filter((x) => now - x < 10 * 60 * 1000);
    times.push(now);
    recent.set(ip, times);
    if (times.length > 5) return 'rate';
  }
  return null;
}

function message(values) {
  const lines =
    values.kind === 'brief'
      ? [
          'A brief from whitehatdesignstudio.com',
          '',
          'What has to work:',
          values.brief,
          '',
          `Inputs: ${values.inputs.length ? values.inputs.join(', ') : 'not given'}`,
        ]
      : ['A capability statement request from whitehatdesignstudio.com', '', `Organisation: ${values.company}`, `Role: ${values.role || 'not given'}`, `Country: ${values.country || 'not given'}`, '', 'What it is for:', values.purpose || 'not given'];
  lines.push('', `Name: ${values.name || 'not given'}`, `Email: ${values.email}`, `Company: ${values.company || 'not given'}`, `Phone: ${values.phone || 'not given'}`);
  const subject =
    values.kind === 'brief'
      ? `Brief: ${oneLine(values.brief).slice(0, 70)}`
      : `Capability statement request: ${values.company}`.slice(0, 120);
  return { subject, text: lines.join('\n') };
}

async function deliver(values, env) {
  const { subject, text } = message(values);
  const to = String(env.BRIEF_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const from = env.BRIEF_FROM;
  if (env.RESEND_API_KEY && to.length && from) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: values.email, subject, text }),
    });
    if (!r.ok) throw new Error(`Resend answered ${r.status}`);
    return 'sent';
  }
  if (env.POSTMARK_TOKEN && to.length && from) {
    const r = await fetch('https://api.postmarkapp.com/email', {
      method: 'POST',
      headers: { 'X-Postmark-Server-Token': env.POSTMARK_TOKEN, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ From: from, To: to.join(','), ReplyTo: values.email, Subject: subject, TextBody: text, MessageStream: 'outbound' }),
    });
    if (!r.ok) throw new Error(`Postmark answered ${r.status}`);
    return 'sent';
  }
  if (env.SEND_EMAIL && to.length && from) {
    // Cloudflare Email Routing binding. Plain text MIME, UTF-8.
    const { EmailMessage } = await import(/* @vite-ignore */ "cloudflare:email");
    const raw = [
      `From: ${from}`,
      `To: ${to[0]}`,
      `Reply-To: ${values.email}`,
      `Subject: =?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(subject)))}?=`,
      `Message-ID: <${Date.now()}.${Math.random().toString(36).slice(2)}@whitehatdesignstudio.com>`,
      `Date: ${new Date().toUTCString()}`,
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      text.replace(/\n/g, '\r\n'),
    ].join('\r\n');
    await env.SEND_EMAIL.send(new EmailMessage(from, to[0], raw));
    return 'sent';
  }
  if (env.BRIEF_OUTBOX) {
    const fs = await import('node:fs');
    const path = await import('node:path');
    fs.mkdirSync(env.BRIEF_OUTBOX, { recursive: true });
    const file = path.join(env.BRIEF_OUTBOX, `${Date.now()}-${values.kind}.json`);
    fs.writeFileSync(file, JSON.stringify({ subject, text, values }, null, 2));
    return 'outbox';
  }
  return 'unconfigured';
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** The page someone without JavaScript sees when the server cannot accept
 *  what they sent. It keeps what they typed so nothing is lost. */
function errorPage(kind, title, items, values, contact) {
  const typed = kind === 'brief' ? values.brief : values.purpose;
  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(title)} | WhiteHat Design Studio</title>
<link rel="stylesheet" href="/form-fallback.css"></head>
<body><main>
<p class="legend">WhiteHat Design Studio</p>
<h1>${esc(title)}</h1>
<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
${typed ? `<label for="typed">What you typed, so you can copy it</label><textarea id="typed" rows="6" readonly>${esc(typed)}</textarea>` : ''}
<p><a href="${BACK[kind]}">Go back to the form</a></p>
<p>Or email an engineer: <a href="mailto:${esc(contact)}">${esc(contact)}</a></p>
</main></body></html>`;
}

export async function handleBrief(request, env = {}) {
  const contact = env.BRIEF_FALLBACK_EMAIL || 'services@whitehatdesignstudio.com';
  if (request.method !== 'POST') {
    return new Response('Use POST.', { status: 405, headers: { Allow: 'POST', 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const json = (request.headers.get('accept') || '').includes('application/json');
  // Same-origin only. Browsers send Origin with every form POST; a mismatch
  // means the form was posted from another site.
  const origin = request.headers.get('origin');
  if (origin && origin !== 'null' && new URL(origin).host !== new URL(request.url).host) {
    return new Response('Forms on this site only accept posts from this site.', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  let f;
  try {
    f = await readFields(request);
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Could not read the form.' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }
  const kind = String(f.get('form') || 'brief') === 'capability' ? 'capability' : 'brief';
  const { values, errors } = validate(kind, f);
  const now = Date.now();
  const ip = request.headers.get('cf-connecting-ip') || (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || '';

  if (Object.keys(errors).length) {
    if (json) return new Response(JSON.stringify({ ok: false, errors }), { status: 422, headers: { 'Content-Type': 'application/json' } });
    return new Response(errorPage(kind, 'Some details need fixing', Object.values(errors), values, contact), {
      status: 422,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  const spam = looksLikeSpam(f, values, ip, now);
  if (!spam) {
    let result;
    try {
      result = await deliver(values, env);
    } catch {
      result = 'failed';
    }
    if (result === 'unconfigured' || result === 'failed') {
      const msg = `The form could not send this just now. Please email ${contact} instead.`;
      if (json) return new Response(JSON.stringify({ ok: false, error: msg, email: contact }), { status: 503, headers: { 'Content-Type': 'application/json' } });
      return new Response(errorPage(kind, 'Your brief was not sent', [msg], values, contact), {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
  }

  if (json) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  return new Response(null, { status: 303, headers: { Location: SENT[kind] } });
}
