// Counting visits and a few actions with Umami Cloud (owner, 16 Dec 2026). No
// cookies, nothing kept in the browser and no one else's script: the page
// posts Umami's documented JSON straight to Umami's collection endpoint. Off
// until the website ID is in content/facts.yaml, and only on the live site, so
// previews, localhost and the tests send nothing. Never when the browser sends
// Global Privacy Control or the visitor turned counting off on the privacy page.

type Data = Record<string, string | number | boolean>;

/** Where events go. Straight to Umami, not through a Vercel rewrite: through
 *  one, Umami saw Vercel's address and not the visitor's country (16 Dec
 *  2026, docs/DECISIONS.md). Its origin is in connect-src, from
 *  tools/postbuild-headers.mjs: change both together. */
const ENDPOINT = 'https://gateway.umami.is/api/send';
/** The visitor's own off switch, set on the privacy page. */
export const OFF_KEY = 'wh-count-off';
/** Campaign tags are the only part of an address that is ever sent. */
const TAGS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];

const root = document.documentElement;
const website = root.dataset.umami;
let cache: string | undefined;
let stopped = false;

/** True when this visitor is not to be counted, or asked not to be. */
export function countingOff() {
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return true;
  try {
    return localStorage.getItem(OFF_KEY) === 'true';
  } catch {
    return false;
  }
}

/** The campaign tags on this page's address, as "utm_source=linkedin&...". */
export function campaignTags() {
  const params = new URLSearchParams(location.search);
  const kept = new URLSearchParams();
  for (const t of TAGS) {
    const v = params.get(t);
    if (v) kept.set(t, v.slice(0, 100));
  }
  return kept.toString();
}

/** The site that sent the visitor here, as an origin only. A page on this site
 *  is left out: Umami does not count it, and its address could carry a brief. */
function referrer() {
  try {
    const r = new URL(document.referrer);
    return r.host === location.host ? '' : `${r.origin}/`;
  } catch {
    return '';
  }
}

function send(name?: string, data?: Data) {
  if (!website || stopped || location.hostname !== root.dataset.umamiHost || countingOff()) return;
  const tags = campaignTags();
  const payload: Record<string, unknown> = {
    website,
    hostname: location.hostname,
    url: location.pathname + (tags ? `?${tags}` : ''),
    referrer: referrer(),
    title: document.title,
    screen: `${screen.width}x${screen.height}`,
    language: navigator.language,
  };
  if (name) payload.name = name.slice(0, 50);
  if (data) payload.data = data;
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (cache) headers['x-umami-cache'] = cache;
  fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify({ type: 'event', payload }), credentials: 'omit', keepalive: true })
    .then((res) => (res.ok ? res.json() : null))
    .then((body) => {
      if (body?.disabled) stopped = true;
      if (typeof body?.cache === 'string') cache = body.cache;
    })
    .catch(() => {
      // Counting must never break the page.
    });
}

/** Count this page. Called once per page load, from site.ts. */
export function countPageView() {
  send();
}

/** Count an action. Event names are listed in docs/DECISIONS.md and the privacy notice. */
export function track(event: string, data?: Data) {
  send(event, data);
}
