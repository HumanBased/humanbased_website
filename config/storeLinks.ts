import { useEffect, useState } from 'react';
import {
  appStoreLink as buildAppStoreLink,
  playLink as buildPlayLink,
  sanitizeSrc,
  sanitizeVariant,
  type Medium,
  type Variant,
} from './campaign';

// Browser side of the campaign rules in config/campaign.ts.
// One shared landing page, many campaigns: /purposebased/get?src=<id>[&v=short].
// Nothing here sets a cookie, stores an identifier or fingerprints a device.

export type { Medium, Variant };

/** The campaign from ?src=, cleaned. Empty during prerender. */
export function readSrc(): string {
  if (typeof window === 'undefined') return '';
  return sanitizeSrc(new URLSearchParams(window.location.search).get('src'));
}

/** The page variant from ?v=, only if it's on the allowlist. Empty means control. */
export function readVariant(): Variant | '' {
  if (typeof window === 'undefined') return '';
  return sanitizeVariant(new URLSearchParams(window.location.search).get('v'));
}

/**
 * Campaign values for links, read after mount so the prerendered HTML and the
 * first client render match (no hydration mismatch on href attributes).
 */
export function useCampaign(): { src: string; variant: Variant | '' } {
  const [state, setState] = useState<{ src: string; variant: Variant | '' }>({ src: '', variant: '' });
  useEffect(() => {
    setState({ src: readSrc(), variant: readVariant() });
  }, []);
  return state;
}

export function appStoreLink(src: string, medium: Medium, variant: Variant | '' = ''): string {
  return buildAppStoreLink(src, variant, medium);
}

export function playLink(src: string, medium: Medium, variant: Variant | '' = ''): string {
  return buildPlayLink(src, variant, medium);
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
 * Without consent this does nothing at all, and the page works the same.
 * Every event carries the page variant so control and short can be compared.
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, { v: readVariant() || 'control', ...params, transport_type: 'beacon' });
}
