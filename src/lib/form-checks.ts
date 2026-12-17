// The checks a form makes in the browser before it goes to Web3Forms, in the
// words the reader sees. Without JavaScript the browser's own required and
// email checks run instead.

export const LIMITS = { brief: 5000, name: 120, company: 160, email: 254, phone: 40, purpose: 2000, link: 500, when: 120 };

type Get = (name: string) => FormDataEntryValue | null;

const clean = (value: FormDataEntryValue | null) =>
  String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .trim();
const oneLine = (value: FormDataEntryValue | null) => clean(value).replace(/\s+/g, ' ');

/** Field name to message; empty when the form can be sent. */
export function validate(kind: 'brief' | 'capability', get: Get): Record<string, string> {
  const errors: Record<string, string> = {};
  const message = clean(get('message'));
  const name = oneLine(get('name'));
  const company = oneLine(get('company'));
  const email = oneLine(get('email'));
  const phone = oneLine(get('phone'));

  if (kind === 'brief') {
    if (!message) errors.brief = 'Tell us what has to work. One sentence is enough.';
    else if (message.length > LIMITS.brief) errors.brief = 'Keep it under 5,000 characters. You can send the rest when an engineer replies.';
  } else {
    if (!company) errors.company = 'Enter the organisation the statement is for.';
    if (!name) errors.name = 'Enter your name, so we know who to send it to.';
    if (message.length > LIMITS.purpose) errors.purpose = 'Keep this under 2,000 characters.';
  }
  if (!email) errors.email = 'Enter your work email, so an engineer can reply.';
  else if (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Enter an email address in the form name@company.com.';
  }
  if (name.length > LIMITS.name) errors.name = 'Keep your name under 120 characters.';
  if (company.length > LIMITS.company) errors.company = 'Keep the organisation name under 160 characters.';
  if (phone && !/^[+()\d\s.-]{6,40}$/.test(phone)) errors.phone = 'Use digits, spaces and a leading + only, or leave the phone number empty.';
  if (oneLine(get('Link')).length > LIMITS.link) errors.link = 'Keep the link under 500 characters, or send it when an engineer replies.';
  if (oneLine(get('Needed by')).length > LIMITS.when) errors.when = 'Keep this under 120 characters.';
  return errors;
}
