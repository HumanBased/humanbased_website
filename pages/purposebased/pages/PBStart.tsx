import React from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// Front page for purposebased.app (the old web app's domain). Served at the root of that
// domain by a host rewrite in vercel.json. Everything here leads back to the main site
// or to the stores. No prices, no dates, no tracking beyond the store links.
const URL = 'https://purposebased.app/';

const QUESTIONS = [
  { q: 'What should I do with my life?', a: 'A practical way to start this week.', to: '/purposebased/articles/what-do-i-do-with-my-life' },
  { q: 'What am I good at?', a: 'Five ways to see the strengths you already have.', to: '/purposebased/articles/what-am-i-good-at' },
  { q: 'Is this the right career for me?', a: 'Four questions to check the fit, and how to test a change.', to: '/purposebased/articles/how-to-know-what-career-is-right-for-you' },
  { q: 'Why do I feel lost?', a: 'Small steps to find your footing and your next direction.', to: '/purposebased/articles/feeling-lost-in-life' },
];

const SEE = [
  { t: 'See every screen', d: 'The user manual walks through the app, screen by screen.', to: '/purposebased/manual' },
  { t: 'How it works', d: 'From first questions to small, real steps.', to: '/purposebased/how-it-works' },
  { t: 'Why we built it', d: 'The story behind PurposeBased and HumanBased.', to: '/purposebased/story' },
];

const PBStart: React.FC = () => {
  usePageSeo({
    title: 'PurposeBased | Today might be the day you discover your purpose',
    description:
      'PurposeBased is a free-to-start app for iPhone and Android that helps you see your strengths and values and explore directions that fit them. Total privacy: your answers don’t leave your phone.',
    canonical: URL,
    og: { type: 'website', url: URL },
  });

  return (
    <section className="pbst">
      <header className="pbst-hero">
        <p className="pbst-label">PurposeBased</p>
        <h1 className="pbst-h1">Today might be the day you discover your purpose.</h1>
        <p className="pbst-lead">
          PurposeBased is a free-to-start app for iPhone and Android. It asks good questions, shows you what you’re good at
          and what matters to you, and turns that into directions you can try.
        </p>
        <StoreButtons campaign="landing" place="start_hero" />
        <p className="pbst-privacy">Total privacy. Your answers don’t leave your phone.</p>
      </header>

      <div className="pbst-shot">
        <img src="/images/manual/card-result.webp" alt="PurposeBased app screen showing a result card with a name, a short description and a way to react." width={800} height={1638} decoding="async" />
      </div>

      <h2 className="pbst-h2">Questions people bring here</h2>
      <ul className="pbst-grid">
        {QUESTIONS.map((x) => (
          <li key={x.to}>
            <Link to={x.to} className="pbst-card">
              <span className="pbst-q">{x.q}</span>
              <span className="pbst-a">{x.a}</span>
              <span className="pbst-go">Read more</span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="pbst-h2">See it before you download</h2>
      <ul className="pbst-grid pbst-grid3">
        {SEE.map((x) => (
          <li key={x.to}>
            <Link to={x.to} className="pbst-card">
              <span className="pbst-q">{x.t}</span>
              <span className="pbst-a">{x.d}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="pbst-end">
        <h2 className="pbst-h2">Ready when you are</h2>
        <StoreButtons campaign="landing" place="start_end" />
        <p className="pbst-by">
          PurposeBased is made by <a href="https://www.humanbased.org">HumanBased</a>, a social enterprise in Copenhagen.
        </p>
      </div>

      <style>{`
        .pbst { --pb-gold: #ffc864; --pb-text: #cadcf0; display: block; max-width: 960px; margin: 0 auto; padding: 72px 2rem 96px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; color: var(--pb-text); }
        .pbst .pbsb-row { --bh: clamp(40px, 11vw, 52px); flex-direction: row; flex-wrap: wrap; justify-content: flex-start; align-items: center; align-self: auto; width: auto; gap: 14px; }
        .pbst-hero { max-width: 680px; margin-bottom: 40px; }
        .pbst-label { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: var(--pb-gold); margin: 0 0 14px; }
        .pbst-h1 { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-weight: 300; font-size: clamp(34px, 5.6vw, 58px); line-height: 1.1; color: #fff; margin: 0 0 20px; }
        .pbst-lead { font-size: 18px; font-weight: 300; line-height: 1.7; margin: 0 0 28px; }
        .pbst-privacy { font-size: 15px; color: #9db3cc; margin: 22px 0 0; }
        .pbst-shot { margin: 8px 0 48px; }
        .pbst-shot img { display: block; width: auto; height: auto; max-width: min(100%, 300px); max-height: 600px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
        .pbst-h2 { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-weight: 400; font-size: clamp(26px, 3.4vw, 34px); color: var(--pb-gold); margin: 48px 0 20px; }
        .pbst-grid { list-style: none; margin: 0; padding: 0; display: grid; gap: 16px; grid-template-columns: repeat(2, 1fr); }
        .pbst-grid3 { grid-template-columns: repeat(3, 1fr); }
        .pbst-card { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 22px 24px; border-radius: 14px; border: 0.5px solid rgba(255,200,100,0.22); background: linear-gradient(135deg, rgba(255,200,100,0.06), rgba(255,255,255,0.02)); text-decoration: none; transition: transform .2s ease, border-color .2s ease; }
        .pbst-card:hover { border-color: rgba(255,200,100,0.5); transform: translateY(-2px); }
        .pbst-q { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-size: clamp(22px, 2.6vw, 26px); line-height: 1.2; color: #fff; }
        .pbst-a { font-size: 15.5px; font-weight: 300; line-height: 1.6; color: var(--pb-text); }
        .pbst-go { font-size: 13px; letter-spacing: 1px; text-transform: uppercase; color: var(--pb-gold); margin-top: auto; }
        .pbst-end { margin-top: 24px; }
        .pbst-by { font-size: 15px; color: #9db3cc; margin: 24px 0 0; }
        .pbst-by a { color: #fff; text-decoration: underline; text-decoration-color: rgba(255,200,100,0.5); }
        @media (max-width: 768px) { .pbst { padding: 48px 1.25rem 64px; } .pbst-grid, .pbst-grid3 { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
};

export default PBStart;
