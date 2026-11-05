// Security headers shared by tools/postbuild.mjs (Netlify, Cloudflare) and
// tools/write-vercel.mjs (Vercel).
const analytics = process.env.PUBLIC_PLAUSIBLE_DOMAIN ? new URL(process.env.PUBLIC_PLAUSIBLE_SRC || 'https://plausible.io/js/script.tagged-events.js').origin : null;

export function csp() {
  const extra = analytics ? ` ${analytics}` : '';
  return [
    "default-src 'self'",
    `script-src 'self'${extra}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${extra}`,
    "media-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export const securityHeaders = {
  'Content-Security-Policy': csp(),
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

