import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';
import IkigaiDiagram from '../../../components/IkigaiDiagram';
import { trackEvent } from '../../../config/storeLinks';
import { brand } from '../../../config/brand';
import {
  PB_ARTICLES,
  findArticle,
  publishedLabel,
  readMinutes,
  type ArticleBlock,
} from '../../../content/pbArticles';

const ORIGIN = 'https://www.humanbased.org';

// Articles that show the App Store and Google Play badges: the four with the most search impressions
// (Search Console, 18 Sep to 18 Dec 2026). Draft, preview only until Lui says push.
const STORE_LINK_SLUGS = [
  'what-do-i-do-with-my-life',
  'what-is-purpose-research-definition',
  'how-to-find-yourself',
  'meaningful-work-how-to-find-it',
  'how-to-know-what-career-is-right-for-you',
  'feeling-lost-in-life',
  'what-am-i-good-at',
];

// Minimal inline markup used in article text: **bold**, *italic*, [label](link).
const INLINE = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
export function renderInline(text: string): React.ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (!part) return null;
    if (part.startsWith('**')) return <strong key={i}>{brand(part.slice(2, -2))}</strong>;
    if (part.startsWith('*')) return <em key={i}>{brand(part.slice(1, -1))}</em>;
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const [, label, href] = m;
      return href.startsWith('/') ? (
        <Link key={i} to={href} className="pba-link">{brand(label)}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="pba-link">{brand(label)}</a>
      );
    }
    return brand(part);
  });
}

const Block: React.FC<{ b: ArticleBlock }> = ({ b }) => {
  switch (b.t) {
    case 'h2': return <h2 className="pba-h2">{b.text}</h2>;
    case 'h3': return <h3 className="pba-h3">{b.text}</h3>;
    case 'p': return <p className="pba-p">{renderInline(b.text)}</p>;
    case 'quote':
      return (
        <figure className="pba-quote">
          <blockquote>{b.text}</blockquote>
          <figcaption>{b.by}</figcaption>
        </figure>
      );
    case 'ul': return <ul className="pba-ul">{b.items.map((it) => <li key={it}>{renderInline(it)}</li>)}</ul>;
    case 'ol': return <ol className="pba-ul pba-ol">{b.items.map((it) => <li key={it}>{renderInline(it)}</li>)}</ol>;
    case 'img':
      return (
        <figure className="pba-fig">
          <img src={b.src} alt={b.alt} width={800} height={1638} decoding="async" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'diagram':
      return (
        <figure className="pba-fig pba-fig--diagram">
          <IkigaiDiagram alt={b.alt} />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>
      );
    case 'takeaways':
      return (
        <aside className="pba-take">
          <h2 className="pba-take-h">Key takeaways</h2>
          <ul className="pba-ul">{b.items.map((it) => <li key={it}>{renderInline(it)}</li>)}</ul>
        </aside>
      );
    case 'sources':
      return (
        <aside className="pba-sources">
          <h2 className="pba-take-h">Sources</h2>
          <ul className="pba-ul">{b.items.map((it) => <li key={it}>{renderInline(it)}</li>)}</ul>
        </aside>
      );
  }
};

// One PurposeBased article. Content lives in content/pbArticles.ts.
const PBArticle: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = findArticle(slug);
  const showStores = !!slug && STORE_LINK_SLUGS.includes(slug);
  const url = `${ORIGIN}/purposebased/articles/${slug ?? ''}`;

  // Question headings (h2 ending in "?") with the paragraph that follows, as visible on the page.
  const faq: { q: string; a: string }[] = [];
  if (article) {
    const plain = (t: string) => t.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    article.blocks.forEach((b, i) => {
      const nx = article.blocks[i + 1];
      if (b.t === 'h2' && b.text.trim().endsWith('?') && nx && nx.t === 'p' && faq.length < 5) {
        faq.push({ q: b.text.trim(), a: plain(nx.text) });
      }
    });
  }

  usePageSeo({
    title: article ? article.metaTitle : 'PurposeBased',
    description: article ? article.metaDescription : 'PurposeBased by HumanBased.',
    canonical: url,
    og: { type: 'article', url },
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Article',
              headline: article.title,
              description: article.metaDescription,
              datePublished: article.published,
              dateModified: article.published,
              mainEntityOfPage: url,
              image: `${ORIGIN}/images/og/og-purposebased-v2.jpg`,
              author: { '@type': 'Organization', name: 'HumanBased', url: ORIGIN },
              publisher: {
                '@type': 'Organization',
                name: 'HumanBased',
                url: ORIGIN,
                logo: { '@type': 'ImageObject', url: `${ORIGIN}/images/logo-square-512.png` },
              },
            },
            ...(faq.length
              ? [{
                  '@type': 'FAQPage',
                  mainEntity: faq.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                }]
              : []),
          ],
        }
      : undefined,
  });


  // The January offer shows until the end of 31 January 2027 (Copenhagen), then the page falls back to the plain line.
  const [janOffer, setJanOffer] = React.useState(true);
  React.useEffect(() => {
    if (Date.now() >= Date.parse('2027-02-01T00:00:00+01:00')) setJanOffer(false);
  }, []);

  // Reading test, dark blue page against beige page: one event per article view and one at 50 and 90 percent
  // scrolled. Goes through gtag, so it only fires once analytics consent is given.
  const readSlug = article?.slug;
  const readTheme = article?.theme === 'light' ? 'light' : 'dark';
  React.useEffect(() => {
    if (!readSlug) return undefined;
    trackEvent('article_view', { slug: readSlug, theme: readTheme });
    const fired = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = (window.scrollY / total) * 100;
      [50, 90].forEach((d) => {
        if (pct >= d && !fired.has(d)) { fired.add(d); trackEvent('article_depth', { slug: readSlug, theme: readTheme, depth: d }); }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [readSlug, readTheme]);

  const isHub = article?.slug === 'what-do-i-do-with-my-life';

  if (!article) return <Navigate to="/purposebased/articles" replace />;

  const others = PB_ARTICLES.filter((a) => a.slug !== article.slug);
  const at = PB_ARTICLES.findIndex((a) => a.slug === article.slug);
  // Next three articles in the list, wrapping around.
  const more = [1, 2, 3].map((n) => PB_ARTICLES[(at + n) % PB_ARTICLES.length]).filter((a) => others.includes(a));

  return (
    <article className={`pba${article.theme === 'light' ? ' pba--light' : ''}`}>
      <div className="pba-content">
        <p className="pba-kicker"><Link to="/purposebased/articles" className="pba-kicker-link"><span translate="no">PurposeBased</span> · Articles</Link></p>
        <h1 className="pba-title">{brand(article.title)}</h1>
        <p className="pba-meta">{publishedLabel(article)} · {readMinutes(article)} minute read</p>
        {showStores && (
          <div className="pba-stores">
            {janOffer ? (
              <div className={`pba-offer${isHub ? ' pba-pop' : ''}`}>
                <p className={`pba-offer-big${isHub ? ' pba-pop-t' : ''}`}>Premium is free all of January.</p>
                <p className="pba-offer-sub">On the stores now.</p>
              </div>
            ) : (
              <p className="pba-p pba-stores-line"><span translate="no">PurposeBased</span> is free to start on iPhone and Android.</p>
            )}
            {isHub && <Link to="/purposebased/test?src=hub_top" className="pba-test-btn">Take the free 2-minute test</Link>}
            <StoreButtons place="article_top" />
          </div>
        )}

        {article.blocks.map((b, i) => <Block key={i} b={b} />)}

        <aside className="pba-cta">
          <h2 className="pba-take-h">{brand(article.cta.heading)}</h2>
          <p className="pba-p">{brand(article.cta.text)}</p>
          <p className="pba-p" style={{ marginBottom: 0 }}>{renderInline(article.cta.links)}</p>
          {isHub && janOffer && <p className="pba-jan-line pba-pop pba-pop-t2">The whole premium version is free all of January.</p>}
          {isHub && <Link to="/purposebased/test?src=hub_bottom" className="pba-test-btn">Take the free 2-minute test</Link>}
          {showStores && <StoreButtons place="article_bottom" style={{ marginTop: 16 }} />}
        </aside>

        <nav className="pba-more" aria-label="Keep reading">
          <h2 className="pba-take-h">Keep reading</h2>
          <ul className="pba-more-list">
            {more.map((a) => (
              <li key={a.slug}>
                <Link to={`/purposebased/articles/${a.slug}`} className="pba-more-link">{a.title}</Link>
              </li>
            ))}
            <li><Link to="/purposebased/articles" className="pba-more-link">All articles</Link></li>
          </ul>
        </nav>
      </div>

      <style>{`
        .pba {
          --pb-gold: #ffc864;
          --pb-text: #cadcf0;
          display: block;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
        }
        .pba-content { max-width: 720px; margin: 0 auto; padding: 72px 2rem 96px; }
        .pba-kicker { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: var(--pb-gold); margin: 0 0 14px; }
        .pba-kicker-link { color: inherit; text-decoration: none; }
        .pba-kicker-link:hover { opacity: 0.8; }
        .pba-title {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300; font-size: clamp(34px, 5vw, 52px); line-height: 1.12;
          color: #ffffff; margin: 0 0 12px;
        }
        .pba-meta { font-size: 14px; color: #8fa8c4; margin: 0 0 40px; }
        .pba-p { font-size: 19px; line-height: 1.8; font-weight: 300; color: var(--pb-text); margin: 0 0 1.35rem; }
        .pba-p strong, .pba-ul strong { font-weight: 500; color: #ffffff; }
        .pba-h2 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 400; font-size: clamp(26px, 3.4vw, 34px); line-height: 1.2;
          color: var(--pb-gold); margin: 2.6rem 0 1rem;
        }
        .pba-h3 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 500; font-size: clamp(22px, 2.8vw, 27px); line-height: 1.25;
          color: #ffffff; margin: 2rem 0 0.8rem;
        }
        .pba-quote { margin: 0 0 1.8rem; padding: 0.25rem 0 0.25rem 1.4rem; border-left: 2px solid rgba(255,200,100,0.45); }
        .pba-quote blockquote {
          margin: 0; font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-style: italic; font-size: clamp(22px, 2.8vw, 27px); line-height: 1.5; color: #ffffff;
        }
        .pba-quote figcaption { margin-top: 10px; font-size: 14px; color: #8fa8c4; }
        .pba-ul { margin: 0 0 1.5rem; padding-left: 1.3rem; list-style: disc; }
        .pba-ol { list-style: decimal; }
        .pba-ul li { font-size: 18px; line-height: 1.7; font-weight: 300; color: var(--pb-text); margin-bottom: 0.6rem; }
        .pba-ul li::marker { color: var(--pb-gold); }
        .pba-take, .pba-cta, .pba-sources {
          margin-top: 2.8rem; padding: 26px 28px 20px; border-radius: 16px;
          border: 1px solid rgba(255,200,100,0.28);
          background: linear-gradient(135deg, rgba(255,200,100,0.08), rgba(255,200,100,0.03));
        }
        .pba-sources { margin-top: 1.5rem; }
        .pba-offer { margin: 0 0 14px; padding: 18px 20px; border-radius: 14px; border: 1px solid var(--pb-gold, #ffc864); background: rgba(255,200,100,0.1); }
        .pba-offer-big { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-size: clamp(30px, 6vw, 44px); line-height: 1.1; color: #fff; margin: 0 0 6px; }
        .pba-test-btn { display: block; box-sizing: border-box; width: 100%; max-width: 420px; margin: 0 0 14px; padding: 16px 22px; border-radius: 999px; background: #C4A85A; color: #0A1628 !important; font-weight: 700; font-size: 18px; text-align: center; text-decoration: none; }
        .pba-jan-line { margin: 18px 0 14px; font-size: 20px; line-height: 1.25; font-weight: 700; }
        .pba-pop { border: 2px solid #FFD66B !important; border-radius: 16px; background: linear-gradient(150deg, rgba(255,226,130,.30), rgba(255,170,40,.10)) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 6px 0 -1px #8a5e06, 0 14px 26px -8px rgba(255,190,50,.55); padding: 16px 20px; }
        .pba-pop-t, .pba-pop-t2 { color: #FFE27A !important; text-shadow: 0 1px 0 #d9a21a, 0 2px 0 #b9820b, 0 3px 0 #8a5e06, 0 7px 12px rgba(0,0,0,.55), 0 0 22px rgba(255,205,70,.45); }
        .pba-offer.pba-pop .pba-offer-sub { color: #FFF1C2; }
        .pba-offer-sub { margin: 0; font-size: 16px; color: #cadcf0; }
        .pba-cta { margin-top: 1.5rem; padding-bottom: 26px; }
        .pba-stores { margin: 0 0 1.5rem; }
        .pba-stores-line { margin-bottom: 10px; }
        .pba-fig { margin: 28px auto; text-align: center; }
        .pba-fig img { display: block; margin: 0 auto; width: auto; height: auto; max-width: min(100%, 280px); max-height: 560px; border-radius: 22px; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
        .pba-fig figcaption { margin-top: 12px; font-size: 14px; color: #9db3cc; }
        .pba-stores .pbsb-row, .pba-cta .pbsb-row { --bh: clamp(38px, 11vw, 46px); flex-direction: row; flex-wrap: wrap; justify-content: flex-start; align-items: center; align-self: auto; width: auto; gap: 14px; }
        .pba-take-h { font-size: 13px; font-weight: 400; letter-spacing: 2px; text-transform: uppercase; color: var(--pb-gold); margin: 0 0 1rem; }
        .pba-link { color: #ffffff; text-decoration: underline; text-decoration-color: rgba(255,200,100,0.55); text-underline-offset: 4px; }
        .pba-link:hover { color: var(--pb-gold); }
        .pba-more { margin-top: 2.8rem; padding-top: 1.5rem; border-top: 0.5px solid rgba(255,200,100,0.22); }
        .pba-more-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.8rem; }
        .pba-more-link { font-size: 17px; color: var(--pb-text); text-decoration: underline; text-decoration-color: rgba(255,200,100,0.45); text-underline-offset: 4px; }
        .pba-more-link:hover { color: #ffffff; }

        .pba--light { background: #F6EFE0; --pb-gold: #7A5A12; --pb-text: #1B2740; }
        .pba--light .pba-kicker, .pba--light .pba-take-h { color: #7A5A12; }
        .pba--light .pba-title, .pba--light .pba-h3, .pba--light .pba-quote blockquote, .pba--light .pba-p strong, .pba--light .pba-ul strong, .pba--light .pba-offer-big { color: #0A1628; }
        .pba--light .pba-meta, .pba--light .pba-quote figcaption, .pba--light .pba-fig figcaption { color: #4A586E; }
        .pba--light .pba-p, .pba--light .pba-ul li, .pba--light .pba-offer-sub, .pba--light .pba-more-link { color: #1B2740; }
        .pba--light .pba-link { color: #0A1628; text-decoration-color: rgba(122,90,18,0.7); }
        .pba--light .pba-link:hover, .pba--light .pba-more-link:hover { color: #7A5A12; }
        .pba--light .pba-take, .pba--light .pba-cta, .pba--light .pba-sources { border-color: rgba(10,22,40,0.18); background: rgba(196,168,90,0.16); }
        .pba--light .pba-offer { border-color: #7A5A12; background: rgba(196,168,90,0.22); }
        .pba--light .pba-quote { border-left-color: rgba(122,90,18,0.55); }
        .pba--light .pba-more { border-top-color: rgba(10,22,40,0.2); }
        .pba--light .pba-fig img { border-color: rgba(10,22,40,0.15); box-shadow: 0 12px 32px rgba(10,22,40,0.18); }
        .pba-fig--diagram { margin: 28px auto; }
        @media (max-width: 768px) {
          .pba-content { padding: 48px 1.25rem 64px; }
          .pba-p { font-size: 17px; }
          .pba-ul li { font-size: 17px; }
          .pba-take, .pba-cta, .pba-sources { padding: 22px 20px 16px; }
        }
      `}</style>
    </article>
  );
};

export default PBArticle;
