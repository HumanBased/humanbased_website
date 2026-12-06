import React from 'react';
import { APP_LIVE, APP_STORE_URL, PLAY_LIVE, PLAY_STORE_URL } from '../../config/site';

// The two store buttons for the PurposeBased home page: App Store and Google Play.
// Each is a link once its store link exists in config/site.ts. Until then the button
// says "Coming soon" and does not click. No tracking, no scripts.
const StoreButtons: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => {
  const store = (name: string, sub: string, live: boolean, url: string, solid: boolean) => {
    const inner = (
      <>
        <span className="pbsb-name">{name}</span>
        <span className="pbsb-sub">{sub}</span>
      </>
    );
    const cls = `pbh-btn pbsb ${solid ? 'pbh-btn--solid' : 'pbh-btn--glass'}${live ? '' : ' pbsb--soon'}`;
    return live ? (
      <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <span className={cls} aria-disabled="true">
        {inner}
      </span>
    );
  };

  return (
    <div className={`pbsb-row${className ? ` ${className}` : ''}`} style={style}>
      {store('App Store', 'iPhone and iPad', APP_LIVE, APP_STORE_URL, true)}
      {store('Google Play', PLAY_LIVE ? 'Android' : 'Android, coming soon', PLAY_LIVE, PLAY_STORE_URL, false)}
      <style href="pb-store-buttons" precedence="pb">{`
        .pbsb-row { display: flex; flex-wrap: wrap; gap: 14px; align-items: stretch; }
        .pbsb { flex-direction: column; gap: 5px; min-width: 210px; padding: 15px 34px; text-align: center; }
        .pbsb-name { font-size: 13px; letter-spacing: 2px; }
        .pbsb-sub { font-size: 11px; letter-spacing: 0.6px; text-transform: none; font-weight: 300; opacity: 0.85; }
        .pbsb--soon { cursor: default; opacity: 0.8; }
        .pbsb--soon:hover { transform: none; }
        .pbsb--soon:hover::before { left: -60%; }
        @media (max-width: 480px) {
          .pbsb-row { flex-direction: column; align-self: stretch; width: 100%; }
          .pbsb { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default StoreButtons;
