import {
  appStoreLink,
  classifyUserAgent,
  playLink,
  sanitizeSrc,
  sanitizeVariant,
} from '../config/campaign';

// /purposebased/direct (rewritten here in vercel.json).
// Recognised iPhones go to the App Store and Android phones to Google Play, with
// the campaign carried into each store's own attribution. Everything else (desktop,
// tablets, unclear devices, crawlers) gets the landing page with both badges,
// keeping src and v, plus via=direct so the page can record a fallback.
//
// Only the two official listings or our own landing page can be the destination:
// no target URL is ever read from the request.
//
// Aggregate count (approved by Lui, 14 Dec 2026): one log line per handoff with the
// outcome, campaign and variant only. No IP, no user agent, no cookie, no ID.
// Crawlers and preview deployments are not counted. Treat totals as estimates.

export default function handler(req: Request): Response {
  const url = new URL(req.url);
  const src = sanitizeSrc(url.searchParams.get('src'));
  const variant = sanitizeVariant(url.searchParams.get('v'));
  const kind = classifyUserAgent(req.headers.get('user-agent') || '');

  let location: string;
  let outcome: string;
  // Store button taps from the landing page: only these two values are accepted, the target is always an official listing.
  const to = url.searchParams.get('to');
  if (to === 'ios') {
    location = appStoreLink(src, variant, 'landing');
    outcome = 'tap_ios';
  } else if (to === 'android') {
    location = playLink(src, variant, 'landing');
    outcome = 'tap_android';
  } else if (kind === 'ios') {
    location = appStoreLink(src, variant, 'direct');
    outcome = 'store_ios';
  } else if (kind === 'android') {
    location = playLink(src, variant, 'direct');
    outcome = 'store_android';
  } else {
    const q = new URLSearchParams();
    if (src) q.set('src', src);
    if (variant) q.set('v', variant);
    q.set('via', 'direct');
    location = new URL(`/purposebased/get?${q.toString()}`, url).toString();
    outcome = kind === 'bot' ? 'fallback_bot' : 'fallback_page';
  }

  if (kind !== 'bot' && process.env.VERCEL_ENV === 'production') {
    console.log(JSON.stringify({ evt: 'direct_handoff', outcome, src: src || 'none', v: variant || 'control' }));
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      // Never cache a redirect across devices or campaigns.
      'Cache-Control': 'private, no-store, max-age=0',
      Vary: 'User-Agent',
      'X-Robots-Tag': 'noindex',
    },
  });
}

export const config = { runtime: 'edge' };
