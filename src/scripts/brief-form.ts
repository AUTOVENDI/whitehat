// The brief and capability statement forms, enhanced. Without this script
// the forms still post straight to Web3Forms, which redirects back to the
// thank-you page. With it, the checks run first and the form is sent without
// leaving the page, so a failure keeps what was typed.
import { validate } from '../lib/form-checks';
import { campaignTags, countingOff, track } from './track';

/** The page before this one: a path on this site, or only the name of the
 *  website that sent the visitor. Never a query, which could hold a brief. */
function previousPage() {
  try {
    const r = new URL(document.referrer);
    if (r.host !== location.host) return r.hostname;
    return r.pathname === location.pathname ? '' : r.pathname;
  } catch {
    return '';
  }
}

for (const form of document.querySelectorAll<HTMLFormElement>('[data-brief-form]')) {
  const kind = form.dataset.kind === 'capability' ? 'capability' : 'brief';
  const { email: contactEmail = '', phone = '', tel = '', whatsapp = '' } = form.dataset;
  form.noValidate = true;
  const summary = form.querySelector<HTMLElement>('[data-error-summary]')!;
  const list = form.querySelector<HTMLUListElement>('[data-error-list]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;

  // Prefill from the gate, a service page or the weak input check.
  const params = new URLSearchParams(location.search);
  const inputs = (params.get('inputs') || '').toUpperCase();
  const need = params.get('need');
  for (const box of form.querySelectorAll<HTMLInputElement>('[data-need]')) {
    if (box.dataset.need === need || (box.dataset.inputBox && inputs.includes(box.dataset.inputBox))) box.checked = true;
  }
  const brief = params.get('brief');
  const briefField = form.querySelector<HTMLTextAreaElement>('[data-field="brief"] textarea');
  if (brief && briefField && !briefField.value) briefField.value = brief.slice(0, 1000);
  // Counted once per page load, never what was typed.
  briefField?.addEventListener('input', () => track('Brief started'), { once: true });

  const fieldFor = (name: string) => form.querySelector<HTMLElement>(`[data-field="${name}"]`);

  function clearErrors() {
    summary.hidden = true;
    list.replaceChildren();
    for (const f of form.querySelectorAll<HTMLElement>('[data-field]')) {
      f.removeAttribute('data-invalid');
      const err = f.querySelector<HTMLElement>('[data-error]');
      if (err) {
        err.hidden = true;
        err.replaceChildren();
      }
      f.querySelector('input, textarea')?.removeAttribute('aria-invalid');
    }
  }

  function showErrors(errors: Record<string, string>) {
    clearErrors();
    const entries = Object.entries(errors);
    for (const [name, message] of entries) {
      const f = fieldFor(name);
      const control = f?.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
      if (f && control) {
        f.dataset.invalid = '';
        control.setAttribute('aria-invalid', 'true');
        const err = f.querySelector<HTMLElement>('[data-error]');
        if (err) {
          err.innerHTML =
            '<svg class="icon icon--s" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3L22 21H2Z"/><path d="M12 9.5V15M12 16.5V18.5"/></svg>';
          err.append(document.createTextNode(message));
          err.hidden = false;
        }
        // The details block hides optional fields; open it if one has an error.
        f.closest('details')?.setAttribute('open', '');
      }
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = control ? `#${control.id}` : '#';
      a.textContent = message;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        control?.focus();
      });
      li.append(a);
      list.append(li);
    }
    summary.hidden = false;
    summary.focus();
  }

  /** A failure message that keeps the reader moving: their text stays in the
   *  form, and every other way to reach an engineer is one press away. */
  function fail(reason: string) {
    const link = (href: string, text: string) => Object.assign(document.createElement('a'), { href, textContent: text });
    const chat = link(whatsapp, 'WhatsApp an engineer');
    chat.target = '_blank';
    chat.rel = 'noopener';
    chat.dataset.track = 'whatsapp';
    chat.dataset.trackPlace = 'form-failed';
    status.replaceChildren(
      document.createTextNode(`${reason} Or reach an engineer another way: email `),
      link(`mailto:${contactEmail}`, contactEmail),
      document.createTextNode(', '),
      chat,
      document.createTextNode(' or call '),
      link(tel, phone),
      document.createTextNode('.'),
    );
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const errors = validate(kind, (k) => data.get(k));
    if (Object.keys(errors).length) {
      showErrors(errors);
      return;
    }
    clearErrors();
    submit.disabled = true;
    status.textContent = kind === 'capability' ? 'Sending your request.' : 'Sending your brief.';
    data.delete('redirect'); // Only the plain form without JavaScript redirects.
    // Where the visitor came from, for the engineer who replies. Left out when
    // the browser asks not to be followed or counting is turned off.
    if (!countingOff()) {
      const previous = previousPage();
      const campaign = campaignTags();
      if (previous) data.set('Previous page', previous);
      if (campaign) data.set('Campaign', campaign);
    }
    try {
      // JSON gets a JSON answer. A form-encoded post gets an HTML page back.
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        const next = kind === 'capability' ? '/capability-statement/sent/' : '/contact/sent/';
        status.textContent = 'Sent.';
        let gone = false;
        const go = () => {
          if (!gone) {
            gone = true;
            location.assign(next);
          }
        };
        track(kind === 'capability' ? 'Capability statement requested' : 'Brief sent');
        setTimeout(go, 400);
        return;
      }
      fail(
        res.status === 429
          ? 'This was not sent: several forms came from your connection in the last few minutes. Your text is still in the form. Try again in a few minutes.'
          : 'The form could not send this just now. Your text is still in the form. Please try again.',
      );
    } catch {
      fail('No connection. Your text is still in the form. Try again when you are back online.');
    } finally {
      submit.disabled = false;
    }
  });
}
