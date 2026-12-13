import React from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// All ad and campus links share this page. Keep both stores accessible in embedded browsers.
const PBGet: React.FC = () => {
  usePageSeo({
    title: 'Which careers fit you? | PurposeBased',
    description: 'Discover your strengths, explore 200+ careers and try a real task before you choose.',
    canonical: 'https://www.humanbased.org/purposebased/get',
    robots: 'noindex,follow',
  });

  return (
    <section className="pb-get" aria-labelledby="pb-get-title">
      <style>{`
        .pb-get { max-width: 880px; padding: clamp(32px,6vw,72px) 20px 72px; margin: auto; text-align: center; }
        .pb-get p, .pb-get h1, .pb-get h2, .pb-get h3 { margin: 0; }
        .pb-get .kicker { font-size: 12px; letter-spacing: .2em; text-transform: uppercase; color: #ffce79; }
        .pb-get h1, .pb-get h2 { font-family: 'Cormorant Garamond', Georgia, serif; color: white; font-weight: 500; text-wrap: balance; }
        .pb-get h1 { font-size: clamp(42px,8vw,78px); line-height: 1.03; margin: 14px 0 18px; }
        .pb-get em, .pb-get a { color: #ffce79; }
        .pb-get .lead { max-width: 510px; margin: auto; font-size: clamp(17px,2.4vw,20px); line-height: 1.48; text-wrap: pretty; }
        .pb-get .pbsb-row { --bh: clamp(42px,12vw,55px); margin: 24px auto 16px; justify-content: center; flex-direction: row; gap: 14px; }
        .pb-get .note { font-size: 14px; line-height: 1.6; }
        .pb-get .try { border-top: 1px solid #ffffff36; margin: 36px auto 28px; padding-top: 28px; }
        .pb-get h2 { font-size: clamp(31px,5vw,45px); line-height: 1.15; }
        .pb-get .choices { margin: 22px 0; display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,260px),1fr)); gap: 14px; text-align: left; }
        .pb-get article { border: 1px solid #ffffff36; background: #10274299; border-radius: 18px; padding: 22px; line-height: 1.5; }
        .pb-get h3 { color: #ffce79; font-size: 17px; margin-bottom: 6px; font-weight: 600; }
        .pb-get .more { text-decoration: underline; text-underline-offset: 4px; }
      `}</style>
      <p className="kicker">PurposeBased</p>
      <h1 id="pb-get-title">200+ careers.<br /><em>Which ones fit you?</em></h1>
      <p className="lead">Discover your strengths. See what a typical day in each career looks like. Then try a small task to see how the work feels.</p>
      <StoreButtons />
      <p className="note">Free to start. No account required.<br />Your answers stay on your phone.</p>
      <div className="try">
        <h2>Would you rather design a home or a park?</h2>
        <div className="choices">
          <article>
            <h3>Residential architect</h3>
            <p>Sketch a home you’d love to live in. Where would you put the kitchen to catch the morning sun?</p>
          </article>
          <article>
            <h3>Landscape architect</h3>
            <p>Redraw a park you know. Where would you put a quiet bench and a busy playground?</p>
          </article>
        </div>
        <p className="lead">Which sketch would you keep working on? Explore what it takes to enter each field, compare estimated pay and save the careers you want to try.</p>
      </div>
      <Link to="/purposebased" className="more">Explore PurposeBased</Link>
    </section>
  );
};

export default PBGet;
