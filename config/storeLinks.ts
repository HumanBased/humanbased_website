import { APP_STORE_URL, PLAY_STORE_URL } from './site';

// Campaign-aware store links and consent-gated events for the PurposeBased
// acquisition pages (/purposebased/get and /purposebased/direct).
//
// One shared landing page, many campaigns: links carry ?src=<campaign>, for
// example /purposebased/get?src=ku-fit-tab. Nothing here sets a cookie, stores an
// identifier or fingerprints a device.
//
// Install attribution is done by the stores themselves, not by query strings:
// - Google Play reads the `referrer` parameter on the Play link (UTM fields),
//   shown in Play Console acquisition reports.
// - The App Store only attributes installs to a campaign when the link carries
//   both `pt` (the provider token from App Store Connect) and `ct` (the campaign).
//   Without a provider token Apple ignores `ct`, so the plain URL is used.

// TODO(Lui): paste the provider token (pt) from App Store Connect, Apps,
// PurposeBased, App Analytics, "Generate a campaign link". It's a short number.
export const APP_STORE_PROVIDER_TOKEN = '';

export type Medium = 'landing' | 'direct';

/** The campaign from ?src=, cleaned: lowercase letters, digits, - and _, at most 40. */
export function readSrc(search?: string): string {
  if (typeof window === 'undefined' && search === undefined) return '';
  const q = search ?? window.location.search;
  const raw = new URLSearchParams(q).get('src') || '';
  return raw.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
}

export function appStoreLink(src: string, medium: Medium): string {
  if (!APP_STORE_PROVIDER_TOKEN) return APP_STORE_URL;
  const ct = `${src || 'none'}-${medium}`.slice(0, 40);
  return `${APP_STORE_URL}?pt=${encodeURIComponent(APP_STORE_PROVIDER_TOKEN)}&ct=${encodeURIComponent(ct)}&mt=8`;
}

export function playLink(src: string, medium: Medium): string {
  const referrer = `utm_source=${src || 'humanbased'}&utm_medium=${medium}&utm_campaign=purposebased`;
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}

export type DeviceOs = 'ios' | 'android' | 'other';
export function deviceOs(): DeviceOs {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  return 'other';
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends an event to Google Analytics only if the visitor already accepted
 * analytics in the cookie banner (components/Analytics.tsx loads gtag only then).
 * Without consent this does nothing at all.
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, { ...params, transport_type: 'beacon' });
}
