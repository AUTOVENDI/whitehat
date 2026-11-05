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
// Spam protection without a captcha. A filled honeypot field is the one sure
// sign of a bot: it gets the normal success response and is dropped. A send
// within 2.5 s of the page opening, or more than three links, may still be a
// real brief (a prefilled form, a brief full of datasheet links), so it is
// delivered, marked "Possible spam". More than five forms from one address in
// ten minutes get a 429 that says to wait or email. Addresses are held in
// memory only, and forgotten after ten minutes.

import { LIMITS, clean, oneLine, validate } from './validate.mjs';

export { validate };
const SENT = { brief: '/contact/sent/', capability: '/capability-statement/sent/' };
const WINDOW = 10 * 60 * 1000;
const recent = new Map();

async function readFields(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) {
    const body = await request.json();
    return { get: (k) => body[k], all: (k) => (Array.isArray(body[k]) ? body[k] : body[k] ? [body[k]] : []) };
  }
  const form = await request.formData();
  return { get: (k) => form.get(k), all: (k) => form.getAll(k) };
}

function isBot(f) {
  return Boolean(clean(f.get('hp_field'), 200));
}

/** Why a message might be automated, or null. It is delivered either way. */
function suspicion(f, values, now) {
  const t = Number(f.get('t'));
  if (Number.isFinite(t) && t > 0 && now - t < 2500) return 'sent within 2.5 s of the page opening';
  const links = (values.brief.match(/https?:\/\//gi) || []).length + (values.purpose.match(/https?:\/\//gi) || []).length;
  if (links > 3) return `${links} links`;
  return null;
}

/** True when this address has already sent five forms in ten minutes. */
function overLimit(ip, now) {
  for (const [key, times] of recent) {
    const kept = times.filter((x) => now - x < WINDOW);
    if (kept.length) recent.set(key, kept);
    else recent.delete(key);
  }
  if (!ip) return false;
  const times = recent.get(ip) || [];
  if (times.length >= 5) return true;
  times.push(now);
  recent.set(ip, times);
  return false;
}

function message(values, flag) {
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
  if (flag) {
    lines.unshift(`Marked as possible spam: ${flag}. It may still be a real brief, so read it before deleting it.`, '');
    return { subject: `Possible spam: ${subject}`, text: lines.join('\n') };
  }
  return { subject, text: lines.join('\n') };
}

async function deliver(values, env, flag) {
  const { subject, text } = message(values, flag);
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
    const file = path.join(env.BRIEF_OUTBOX, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${values.kind}.json`);
    fs.writeFileSync(file, JSON.stringify({ subject, text, values }, null, 2));
    return 'outbox';
  }
  return 'unconfigured';
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const INPUT_NAMES = { A: 'Hardware', B: 'Software', C: 'AI', D: 'Growth' };

/** One form field for the fallback page, holding what was sent. */
function field(name, label, value, { type = 'text', rows = 0, required = false, max = 0, auto = '' } = {}) {
  const attrs = `id="f-${name}" name="${name}"${required ? ' required' : ''}${max ? ` maxlength="${max}"` : ''}${auto ? ` autocomplete="${auto}"` : ''}`;
  const control = rows
    ? `<textarea ${attrs} rows="${rows}">${esc(value)}</textarea>`
    : `<input ${attrs} type="${type}" value="${esc(value)}">`;
  return `<p class="field"><label for="f-${name}">${esc(label)}</label>${control}</p>`;
}

/** The page someone without JavaScript sees when the server cannot accept
 *  what they sent. It is the form again, filled in with what they typed, so
 *  they fix one thing and send it without typing anything twice. */
function errorPage(kind, title, items, values, contact) {
  const fields =
    kind === 'brief'
      ? [
          field('brief', 'What has to work?', values.brief, { rows: 6, required: true, max: LIMITS.brief }),
          field('email', 'Work email', values.email, { type: 'email', required: true, max: LIMITS.email, auto: 'email' }),
          field('name', 'Your name (optional)', values.name, { max: LIMITS.name, auto: 'name' }),
          `<fieldset><legend>Which inputs are involved? (optional)</legend>${Object.entries(INPUT_NAMES)
            .map(([k, n]) => `<label class="check"><input type="checkbox" name="inputs" value="${k}"${values.inputs.includes(k) ? ' checked' : ''}> ${n}</label>`)
            .join('')}</fieldset>`,
          field('company', 'Company (optional)', values.company, { max: LIMITS.company, auto: 'organization' }),
          field('phone', 'Phone (optional)', values.phone, { type: 'tel', max: LIMITS.phone, auto: 'tel' }),
        ]
      : [
          field('company', 'Organisation', values.company, { required: true, max: LIMITS.company, auto: 'organization' }),
          field('email', 'Work email', values.email, { type: 'email', required: true, max: LIMITS.email, auto: 'email' }),
          field('name', 'Your name', values.name, { required: true, max: LIMITS.name, auto: 'name' }),
          field('role', 'Role (optional)', values.role, { max: LIMITS.role, auto: 'organization-title' }),
          field('country', 'Country (optional)', values.country, { max: LIMITS.country, auto: 'country-name' }),
          field('purpose', 'What is it for? (optional)', values.purpose, { rows: 3, max: LIMITS.purpose }),
          field('phone', 'Phone (optional)', values.phone, { type: 'tel', max: LIMITS.phone, auto: 'tel' }),
        ];
  const action = kind === 'brief' ? 'Send your brief' : 'Request the capability statement';
  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(title)} | WhiteHat Design Studio</title>
<link rel="stylesheet" href="/form-fallback.css"></head>
<body><main>
<p class="legend">WhiteHat Design Studio. Hardware, software, AI and growth.</p>
<h1>${esc(title)}</h1>
<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
<p>Everything you typed is still here.</p>
<form method="post" action="/api/brief">
<input type="hidden" name="form" value="${kind}">
${fields.join('\n')}
<p><button type="submit">${action}</button></p>
</form>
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

  // A bot fills the field people never see: answer as if sent, and drop it.
  if (!isBot(f)) {
    if (overLimit(ip, now)) {
      const msg = `Several forms came from your connection in the last few minutes, so this one was not sent. Please wait ten minutes and send it again, or email ${contact}.`;
      if (json) return new Response(JSON.stringify({ ok: false, error: msg, email: contact }), { status: 429, headers: { 'Content-Type': 'application/json', 'Retry-After': '600' } });
      return new Response(errorPage(kind, 'Not sent yet', [msg], values, contact), {
        status: 429,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '600' },
      });
    }
    let result;
    try {
      result = await deliver(values, env, suspicion(f, values, now));
    } catch {
      result = 'failed';
    }
    if (result === 'unconfigured' || result === 'failed') {
      const msg = `The form could not send this just now. Please email ${contact} instead.`;
      if (json) return new Response(JSON.stringify({ ok: false, error: msg, email: contact }), { status: 503, headers: { 'Content-Type': 'application/json' } });
      return new Response(errorPage(kind, kind === 'brief' ? 'Your brief was not sent' : 'Your request was not sent', [msg], values, contact), {
        status: 503,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
  }

  if (json) return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  return new Response(null, { status: 303, headers: { Location: SENT[kind] } });
}
