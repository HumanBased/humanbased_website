import React, { useState } from 'react';
import { tr } from '../config/lang';
import { APP_LIVE, APP_STORE_URL } from '../config/site';

// Apple's official "Download on the App Store" badge, used unedited from Apple's
// marketing tools (public/images/badges/download-on-the-app-store-black.svg).
// If the file is missing the link falls back to plain text, so it never shows a broken image.
const AppStoreBadge: React.FC<{
  height?: number;
  className?: string;
  href?: string;
  onClick?: () => void;
}> = ({ height = 44, className, href, onClick }) => {
  const [failed, setFailed] = useState(false);
  if (!APP_LIVE) return null;
  return (
    <a
      href={href || APP_STORE_URL}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={tr("Download PurposeBased on the App Store")}
      style={{ display: 'inline-block', lineHeight: 0, textDecoration: 'none' }}
    >
      {failed ? (
        <span style={{ lineHeight: 1.4 }}>{tr("Download on the App Store")}</span>
      ) : (
        <img
          src="/images/badges/download-on-the-app-store-black.svg"
          alt={tr("Download on the App Store")}
          height={height}
          style={{ height, width: 'auto', display: 'block' }}
          onError={() => setFailed(true)}
        />
      )}
    </a>
  );
};

export default AppStoreBadge;
