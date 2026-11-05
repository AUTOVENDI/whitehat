// Form checks shared by the browser (src/scripts/brief-form.ts) and the
// endpoint (server/brief.mjs), so both say the same thing in the same words.

export const LIMITS = { brief: 5000, name: 120, company: 160, email: 254, phone: 40, role: 120, country: 80, purpose: 2000 };

export function clean(value, max) {
  return String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max + 1);
}

export function oneLine(value) {
  return value.replace(/\s+/g, ' ').trim();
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

