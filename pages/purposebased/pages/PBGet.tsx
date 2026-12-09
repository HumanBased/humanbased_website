import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import { APP_STORE_URL } from '../../../config/site';
import StoreButtons from '../StoreButtons';

// /purposebased/get: the landing target for ads.
// Phones are redirected to their store by the server (vercel.json, HTTP 302 on the
// User-Agent header) before this page is ever served. Everyone else, including
// desktops, tablets, crawlers and ad reviewers, gets this normal 200 page.
// The one case the server cannot tell apart is an iPad that reports itself as a Mac:
// a small check for touch support sends it to the App Store. No cookies, no
// analytics call, no logging, and the query string is never passed on.
const PBGet: React.FC = () => {
  usePageSeo({
    title: 'Get PurposeBased',
    description: 'Get the PurposeBased app for iPhone or Android.',
    canonical: 'https://www.humanbased.org/purposebased/get',
    robots: 'noindex,follow',
  });

  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) {
      window.location.replace(APP_STORE_URL);
    }
  }, []);

  return (
    <section style={{ padding: '72px 24px 96px', textAlign: 'center' }}>
      <div style={{ maxWidth: 440, margin: '0 auto' }}>
        <p style={{ fontSize: 12, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#ffc864', margin: 0 }}>PurposeBased</p>
        <h1 style={{ marginTop: 12, marginBottom: 0, fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: '#fff' }}>
          Get the app
        </h1>
        <p style={{ marginTop: 16, marginBottom: 0, fontSize: 18, color: '#cadcf0' }}>
          Choose your store. Free to start.
        </p>
        <StoreButtons style={{ marginTop: 34, justifyContent: 'center' }} />
        <p style={{ marginTop: 40 }}>
          <Link to="/purposebased" className="underline" style={{ color: '#ffc864' }}>
            See what PurposeBased does
          </Link>
        </p>
      </div>
    </section>
  );
};

export default PBGet;
