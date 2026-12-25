import { PT } from '../content/i18n/pt';

// Language of the page, read once from the address: /pt/... is European Portuguese, everything else English.
// Language versions are separate pages, so a visitor switches language by following a link (a full page load).
export type Lang = 'en' | 'pt';
export const LANG: Lang = typeof window !== 'undefined' && /^\/pt(\/|$)/.test(window.location.pathname) ? 'pt' : 'en';
export const HTML_LANG = LANG === 'pt' ? 'pt-PT' : 'en';

// Looks the English text up in the dictionary of the page language; falls back to the English text.
export function tr(text: string): string {
  if (LANG === 'pt') return PT[text] ?? text;
  return text;
}
