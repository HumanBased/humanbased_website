import React, { useState } from 'react';
import { PLAY_LIVE, PLAY_STORE_URL } from '../../config/site';
import { appStoreLink, deviceOs, playLink, trackEvent, useCampaign, type Medium } from '../../config/storeLinks';
import AppStoreBadge from '../../components/AppStoreBadge';
import { tr } from '../../config/lang';
import { trx, brand } from '../../config/brand';

// The store badges for the PurposeBased home page. The App Store badge is Apple's own,
// unedited (public/images/badges/download-on-the-app-store-black.svg). The Google Play
// badge is added the same way once the Play link exists: save Google's official badge as
// public/images/badges/get-it-on-google-play.svg (or .png, then change the path below)
// and paste the link in config/site.ts. Until then Android shows a quiet line of text,
// because Google's badge may only be used where it links to Play. No tracking, no scripts.
const PLAY_BADGE = '/images/badges/get-it-on-google-play.svg';
const BADGE_HEIGHT = 54; // fallback size; the real size is set in the CSS below (--bh)
// Google's file has built-in clear space around the badge (about a third of its height in total), so it is drawn larger
// and pulled back with negative margins to match the Apple badge's visible height. The artwork itself is untouched.
const PLAY_IMG_HEIGHT = 96;

// With `campaign` set (the acquisition pages), links carry the ?src= campaign into the
// stores' own attribution, and a click sends a consent-gated `store_click` event.
// Without it, the badges link to the plain store URLs exactly as before.
const StoreButtons: React.FC<{ className?: string; style?: React.CSSProperties; campaign?: Medium; place?: string }> = ({
  className,
  style,
  campaign,
  place,
}) => {
  const [playFailed, setPlayFailed] = useState(false);
  const { src, variant } = useCampaign();
  // On the landing page the store buttons go through /purposebased/direct?to=..., which adds one anonymous
  // count (store, campaign tag, page variant; no IP, no cookie, no ID) and sends the visitor on to the store.
  const tap = (to: 'ios' | 'android') => {
    const q = new URLSearchParams({ to });
    if (src) q.set('src', src);
    if (variant) q.set('v', variant);
    return `/purposebased/direct?${q.toString()}`;
  };
  const counted = campaign === 'landing';
  const appHref = campaign ? (counted ? tap('ios') : appStoreLink(src, campaign, variant)) : undefined;
  const playHref = campaign ? (counted ? tap('android') : playLink(src, campaign, variant)) : PLAY_STORE_URL;
  const clicked = (store: 'app_store' | 'google_play') => () => {
    if (!campaign) return;
    trackEvent('store_click', { store, src: src || 'none', os: deviceOs(), route: campaign, place: place || 'page' });
  };
  return (
    <div className={`pbsb-row${className ? ` ${className}` : ''}`} style={style}>
      <AppStoreBadge height={BADGE_HEIGHT} className="pbsb-badge pbsb-apple" href={appHref} onClick={clicked('app_store')} />
      {PLAY_LIVE ? (
        <a
          href={playHref}
          onClick={clicked('google_play')}
          target="_blank"
          rel="noopener noreferrer"
          className="pbsb-badge pbsb-play"
          aria-label={tr("Get PurposeBased on Google Play")}
          style={{ display: 'inline-block', lineHeight: 0 }}
        >
          {playFailed ? (
            <span style={{ lineHeight: 1.4 }}>{trx("Get it on Google Play")}</span>
          ) : (
            <img
              src={PLAY_BADGE}
              alt={tr("Get it on Google Play")}
              height={PLAY_IMG_HEIGHT}
              className="pbsb-play-img"
              style={{ width: 'auto', display: 'block' }}
              onError={() => setPlayFailed(true)}
            />
          )}
        </a>
      ) : (
        <span className="pbsb-soon">{trx("Android: coming soon")}</span>
      )}
      <style href="pb-store-buttons" precedence="pb">{`
        /* Badges are drawn at 2x the old 54px (Lui: a third smaller than 3x), shrinking on small screens so they never overflow.
           Google's file carries built-in clear space (about 16% of its height on every side), so it is drawn larger and pulled back with equal negative margins to match the Apple badge height. */
        .pbsb-row { --bh: clamp(40px, 17.5vw, 108px); display: flex; flex-wrap: wrap; gap: 24px; align-items: center; }
        .pbsb-apple img { height: var(--bh) !important; width: auto !important; }
        .pbsb-play-img { max-width: none; height: calc(var(--bh) * 1.4925); margin: calc(var(--bh) * -0.2433); }
        .pbsb-badge { transition: transform 0.2s ease; }
        .pbsb-badge:hover { transform: translateY(-2px); }
        .pbsb-badge:focus-visible { outline: 2px solid #ffc864; outline-offset: 4px; border-radius: 10px; }
        .pbsb-soon {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 14px; letter-spacing: 0.4px; color: #cadcf0; opacity: 0.85;
        }
        @media (max-width: 480px) {
          .pbsb-row { flex-direction: column; align-items: center; align-self: stretch; width: 100%; gap: 14px; }
        }
      `}</style>
    </div>
  );
};

export default StoreButtons;
