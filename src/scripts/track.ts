// Privacy-friendly analytics events (Plausible-compatible). Off until the
// owner sets PUBLIC_PLAUSIBLE_DOMAIN; until then every call is a no-op.
type Props = Record<string, string | number | boolean>;
declare global {
  interface Window {
    plausible?: ((event: string, options?: { props?: Props }) => void) & { q?: unknown[] };
  }
}

export function track(event: string, props?: Props) {
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // Analytics must never break the page.
  }
}
