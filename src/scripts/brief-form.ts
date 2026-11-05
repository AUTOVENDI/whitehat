// The brief and capability statement forms, enhanced. Without this script
// the forms still post and the endpoint answers with a page.
// Plain JavaScript module shared with the endpoint.
import { validate } from '../../server/validate.mjs';
import { track } from './track';

const FALLBACK_EMAIL = 'services@whitehatdesignstudio.com';

for (const form of document.querySelectorAll<HTMLFormElement>('[data-brief-form]')) {
  const kind = form.dataset.kind === 'capability' ? 'capability' : 'brief';
  form.noValidate = true;
  const time = form.querySelector<HTMLInputElement>('[data-time]');
  if (time) time.value = String(Date.now());
  const summary = form.querySelector<HTMLElement>('[data-error-summary]')!;
  const list = form.querySelector<HTMLUListElement>('[data-error-list]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;

  // Prefill from the gate, a service page or the weak input check.
  const params = new URLSearchParams(location.search);
  const inputs = (params.get('inputs') || '').toUpperCase();
  for (const box of form.querySelectorAll<HTMLInputElement>('[data-input-box]')) {
    if (inputs.includes(box.value)) box.checked = true;
  }
  const brief = params.get('brief');
  const briefField = form.querySelector<HTMLTextAreaElement>('[name="brief"]');
  if (brief && briefField && !briefField.value) briefField.value = brief.slice(0, 1000);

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

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const { errors } = validate(kind, { get: (k: string) => data.get(k), all: (k: string) => data.getAll(k) });
    if (Object.keys(errors).length) {
      showErrors(errors as unknown as Record<string, string>);
      return;
    }
    clearErrors();
    submit.disabled = true;
    status.textContent = 'Sending your brief.';
    try {
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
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
      if (res.status === 422 && body.errors) {
        status.textContent = '';
        showErrors(body.errors);
      } else {
        const email = body.email || FALLBACK_EMAIL;
        status.innerHTML = '';
        status.append(
          document.createTextNode(
            res.status === 429
              ? 'This was not sent: several forms came from your connection in the last few minutes. Your text is still in the form. Try again in ten minutes, or email '
              : 'The form could not send this just now. Your text is still in the form. Please try again, or email ',
          ),
          Object.assign(document.createElement('a'), { href: `mailto:${email}`, textContent: email }),
          document.createTextNode('.'),
        );
      }
    } catch {
      status.innerHTML = '';
      status.append(
        document.createTextNode('No connection. Your text is still in the form. Try again when you are back online, or email '),
        Object.assign(document.createElement('a'), { href: `mailto:${FALLBACK_EMAIL}`, textContent: FALLBACK_EMAIL }),
        document.createTextNode('.'),
      );
    } finally {
      submit.disabled = false;
    }
  });
}
