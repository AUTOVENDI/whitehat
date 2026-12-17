// Site-wide settings that are not facts about the company.

export const SITE_NAME = 'WhiteHat Design Studio';
export const DESCRIPTOR = 'Hardware, software, AI and growth';
export const TAGLINE = 'For when it all has to work.';

/** Build flags. PUBLIC_ACCENT=mono builds the kit's black and white primary states. */
export const accent: 'lime' | 'mono' = import.meta.env?.PUBLIC_ACCENT === 'mono' ? 'mono' : 'lime';

/** Actions, word for word (brief section 3). */
export const ACTIONS = {
  talk: 'Talk to an engineer',
  work: 'See the work',
  brief: 'Send your brief',
  caseStudy: 'Read the case study',
  capability: 'Request the capability statement',
  whatsapp: 'WhatsApp an engineer',
} as const;

export const NAV = [
  { label: 'Services', href: '/services/' },
  { label: 'Work', href: '/work/' },
  { label: 'How we work', href: '/how-we-work/' },
  { label: 'Studio', href: '/studio/' },
] as const;

export type InputKey = 'A' | 'B' | 'C' | 'D';

export const INPUTS: { key: InputKey; name: string; lower: string; href: string; without: string }[] = [
  { key: 'A', name: 'Hardware', lower: 'hardware', href: '/services/hardware/', without: 'The board fails in the field.' },
  { key: 'B', name: 'Software', lower: 'software', href: '/services/software/', without: 'The app does not talk to the machine.' },
  { key: 'C', name: 'AI', lower: 'AI', href: '/services/ai/', without: 'The model works in the lab and not on the floor.' },
  { key: 'D', name: 'Growth', lower: 'growth', href: '/services/growth/', without: 'It works, and nobody knows it exists.' },
];

export const ALL_ON = 'It works, and customers are using it.';

function listNames(keys: InputKey[]) {
  const names = keys.map((k) => {
    const input = INPUTS.find((i) => i.key === k)!;
    return `${k} ${input.lower}`;
  });
  if (names.length === 1) return names[0];
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** The gate's message for a set of inputs. The same function runs in the
 *  browser (src/scripts/gate.ts imports it), so the server-rendered text and
 *  the live text never disagree. */
export function gateMessage(on: Record<InputKey, boolean>): { y: 0 | 1; missing: string; consequence: string } {
  const off = INPUTS.filter((i) => !on[i.key]).map((i) => i.key);
  if (off.length === 0) return { y: 1, missing: '', consequence: ALL_ON };
  const missing = `Missing: ${listNames(off)}.`;
  if (off.length === 1) return { y: 0, missing, consequence: INPUTS.find((i) => i.key === off[0])!.without };
  if (off.length === 4) return { y: 0, missing: 'Missing: every input.', consequence: 'Nothing has been built yet.' };
  if (off.length === 3) return { y: 0, missing, consequence: 'One input on its own is not a product.' };
  return { y: 0, missing, consequence: 'Either gap on its own would stop it.' };
}

/** The Studio menu in the header. */
export const STUDIO_NAV = [
  { label: 'The studio', href: '/studio/', text: 'Who we are and how the four inputs joined up' },
  { label: 'How we work', href: '/how-we-work/', text: 'Five steps from definition to launch' },
  { label: 'The log', href: '/log/', text: 'Short clips of real tests' },
  { label: 'Guides', href: '/guides/', text: 'How the hard parts work, from our own builds' },
  { label: 'Handover checklist', href: '/handover-checklist/', text: 'What to ask any supplier for' },
  { label: 'Weak input check', href: '/input-check/', text: 'Which input puts your product at risk' },
  { label: 'Engineering in Pakistan', href: '/pakistan/', text: 'Robotics, embedded systems and AI, built here' },
  { label: 'For procurement teams', href: '/procurement/', text: 'The record your office asks for' },
  { label: 'Capability statement', href: '/capability-statement/', text: 'On request, for institutions' },
  { label: 'Contact', href: '/contact/', text: 'Write, call or message an engineer' },
] as const;

/** Footer and sitemap order, in three columns. */
export const FOOTER_GROUPS = [
  {
    title: 'Services',
    items: [
      { label: 'All services', href: '/services/' },
      { label: 'Hardware', href: '/services/hardware/' },
      { label: 'Software', href: '/services/software/' },
      { label: 'Mobile and web applications', href: '/services/mobile-and-web-apps/' },
      { label: 'AI', href: '/services/ai/' },
      { label: 'AI automations', href: '/services/ai-automations/' },
      { label: 'Growth', href: '/services/growth/' },
    ],
  },
  {
    title: 'Work',
    items: [
      { label: 'All the work', href: '/work/' },
      { label: 'SKYLOCK', href: '/work/skylock/' },
      { label: 'Apps in the stores', href: '/work/apps/' },
      { label: 'Growth work', href: '/work/growth/' },
      { label: 'The log', href: '/log/' },
      { label: 'Guides', href: '/guides/' },
      { label: 'Handover checklist', href: '/handover-checklist/' },
      { label: 'Brief template', href: '/brief-template/' },
      { label: 'Weak input check', href: '/input-check/' },
    ],
  },
  {
    title: 'Studio',
    items: [
      { label: 'The studio', href: '/studio/' },
      { label: 'How we work', href: '/how-we-work/' },
      { label: 'Engineering in Pakistan', href: '/pakistan/' },
      { label: 'For procurement teams', href: '/procurement/' },
      { label: 'Capability statement', href: '/capability-statement/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy', href: '/privacy/' },
  { label: 'Terms', href: '/terms/' },
  { label: 'Accessibility', href: '/accessibility/' },
] as const;

/** Site revision, printed as a silkscreen legend in the footer. */
export const REVISION = '1.0';
export const BUILD_DATE = new Date();
export function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
