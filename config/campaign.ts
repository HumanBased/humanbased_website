import { APP_STORE_ID, APP_STORE_URL, PLAY_STORE_URL } from './stores';

// Shared campaign rules for the PurposeBased acquisition routes. Used by the
// server route (api/direct.ts) and by the landing page, so both build store links
// the same way. Pure functions only: no window, no cookies, no identifiers.

// Provider token (pt) for Human Based, read from a campaign link generated in App Store
// Connect (Apps, PurposeBased, Analytics, Campaigns, "Create a campaign link") on
// 15 Dec 2026. Apple's generated format: apps.apple.com/app/apple-store/id<app>?pt=&ct=&mt=8
// Apple limits the campaign name (ct) to 30 characters.
export const APP_STORE_PROVIDER_TOKEN = '129008783';

export type Medium = 'landing' | 'direct';
const MEDIUM_CODE: Record<Medium, string> = { landing: 'lp', direct: 'dr' };

/** Page variants that exist. Anything else falls back to the control page. */
export const VARIANTS = ['short'] as const;
export type Variant = (typeof VARIANTS)[number];

/** Campaign IDs: lowercase letters, digits, - and _. 24 characters leave room for the suffix within Apple's 30. */
export const SRC_MAX = 24;
export function sanitizeSrc(raw: string | null | undefined): string {
  return (raw || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, SRC_MAX);
}

export function sanitizeVariant(raw: string | null | undefined): Variant | '' {
  const v = (raw || '').toLowerCase();
  return (VARIANTS as readonly string[]).includes(v) ? (v as Variant) : '';
}

/**
 * Campaign tag for store reports, at most 30 characters (Apple's limit):
 * <src>-<c|s>-<lp|dr>, where c is the control page, s the short page,
 * lp the landing page route and dr the direct route.
 */
export function campaignTag(src: string, variant: Variant | '', medium: Medium): string {
  return [src || 'none', variant === 'short' ? 's' : 'c', MEDIUM_CODE[medium]].join('-').slice(0, 30);
}

// Same path as Apple's generated campaign links.
const APP_STORE_CAMPAIGN_BASE = 'https://apps.apple.com/app/apple-store/id' + APP_STORE_ID;

export function appStoreLink(src: string, variant: Variant | '', medium: Medium): string {
  if (!APP_STORE_PROVIDER_TOKEN) return APP_STORE_URL;
  const q = new URLSearchParams({ pt: APP_STORE_PROVIDER_TOKEN, ct: campaignTag(src, variant, medium), mt: '8' });
  return `${APP_STORE_CAMPAIGN_BASE}?${q.toString()}`;
}

export function playLink(src: string, variant: Variant | '', medium: Medium): string {
  const referrer = new URLSearchParams({
    utm_source: src || 'none',
    utm_medium: medium,
    utm_campaign: 'purposebased',
    utm_content: variant || 'control',
  }).toString();
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer)}`;
}

export type UaClass = 'ios' | 'android' | 'bot' | 'other';

const BOT = /facebookexternalhit|facebookcatalog|meta-external|Facebot|bot\b|bot\/|crawl|spider|slurp|lighthouse|headless|preview|vercel/i;

/**
 * Recognised phones only. iPads and Android tablets, desktops and anything unclear
 * count as 'other' and get the landing page with both badges.
 */
export function classifyUserAgent(ua: string): UaClass {
  if (!ua || BOT.test(ua)) return 'bot';
  if (/iPhone|iPod/.test(ua)) return 'ios';
  if (/Android/.test(ua) && /Mobile/.test(ua)) return 'android';
  return 'other';
}
