import React, { useEffect, useRef, useState } from 'react';
import { APP_LIVE, APP_STORE_URL, PLAY_LIVE, PLAY_STORE_URL } from '../../config/site';

// The PurposeBased logo in the nav. Pressing it opens a small panel with the two stores:
// App Store (iPhone and iPad) and Google Play (Android). Each is a link when its store
// link exists; until then the row says "Coming soon" and is not clickable.
const PBStoreChooser: React.FC = () => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const row = (name: string, device: string, live: boolean, url: string, soon: string) => {
    const inner = (
      <>
        <span className="pbsc-name">{name}</span>
        <span className="pbsc-sub">{live ? device : soon}</span>
      </>
    );
    return live ? (
      <a className="pbsc-row" href={url} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
        {inner}
      </a>
    ) : (
      <div className="pbsc-row pbsc-row--soon" aria-disabled="true">
        {inner}
      </div>
    );
  };

  return (
    <div className="pbsc" ref={wrapRef}>
      <button
        type="button"
        className="pbsc-logo"
        aria-label="Get PurposeBased: choose iPhone or Android"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <img
          src="/images/pb-logo-iris-192.webp"
          alt=""
          width={48}
          height={48}
          decoding="async"
          style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </button>

      {open && (
        <div className="pbsc-panel" role="group" aria-label="Get PurposeBased">
          <div className="pbsc-title">Get PurposeBased</div>
          {row('App Store', 'iPhone and iPad', APP_LIVE, APP_STORE_URL, 'Coming soon')}
          {row('Google Play', 'Android', PLAY_LIVE, PLAY_STORE_URL, 'Android, coming soon')}
        </div>
      )}

      <style href="pb-store-chooser" precedence="pb">{`
        .pbsc { position: relative; flex-shrink: 0; }
        .pbsc-logo {
          background: none; border: 0; padding: 0; margin: 0; cursor: pointer;
          border-radius: 50%; line-height: 0;
          box-shadow: 0 0 0 1px rgba(255,200,100,0.35);
          transition: box-shadow 0.2s ease;
        }
        .pbsc-logo:hover, .pbsc-logo[aria-expanded="true"] { box-shadow: 0 0 0 2px #ffc864; }
        .pbsc-logo:focus-visible { outline: 2px solid #ffc864; outline-offset: 3px; }
        .pbsc-panel {
          position: absolute; top: calc(100% + 12px); left: 0; z-index: 30;
          width: 272px; box-sizing: border-box; padding: 14px;
          background: #0a1628; border: 1px solid rgba(255,200,100,0.25);
          border-radius: 14px; box-shadow: 0 16px 40px rgba(0,0,0,0.5);
        }
        .pbsc-title { font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #ffc864; margin: 2px 4px 10px; }
        .pbsc-row {
          display: flex; flex-direction: column; gap: 2px; padding: 12px;
          border-radius: 10px; text-decoration: none; background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08); min-height: 44px; box-sizing: border-box;
        }
        .pbsc-row + .pbsc-row { margin-top: 8px; }
        a.pbsc-row:hover, a.pbsc-row:focus-visible { border-color: #ffc864; outline: none; }
        .pbsc-name { font-size: 16px; color: #f3e9d6; }
        .pbsc-sub { font-size: 13px; color: #cadcf0; }
        .pbsc-row--soon { opacity: 0.75; cursor: default; }
      `}</style>
    </div>
  );
};

export default PBStoreChooser;
