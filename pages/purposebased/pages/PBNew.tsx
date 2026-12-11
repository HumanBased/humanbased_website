import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// /purposebased/new[/beige|/mandala|/compass]: PROTOTYPE of the redesigned landing page,
// built on the section structure of bloodandwater.com/14-day, in four looks for comparison.
// Hidden from search (noindex) and kept out of the sitemap. Not linked from anywhere.
// Prices are never typed here: they come from the store, in the visitor's currency.

type Look = 'blue' | 'beige' | 'mandala' | 'compass';
const LOOKS: Look[] = ['blue', 'beige', 'mandala', 'compass'];

type Q = { q: string; options: string[]; answer: number; note: string };

const QUIZ: Q[] = [
  {
    q: 'Two words were carved at the entrance of the temple of Apollo at Delphi. Which ones?',
    options: ['Seize the day', 'Know thyself', 'Fortune favours the bold', 'Remember death'],
    answer: 1,
    note: 'Know thyself. For more than two thousand years, the first instruction for a good life has been the same one.',
  },
  {
    q: 'Who wrote: "He who has a why to live for can bear almost any how"?',
    options: ['Seneca', 'Viktor Frankl', 'Nietzsche', 'Marcus Aurelius'],
    answer: 2,
    note: 'Nietzsche wrote it. Viktor Frankl made it famous, after seeing who held on in the camps: the people with a reason.',
  },
  {
    q: 'Finish the line: "The two most important days in your life are the day you are born and..."',
    options: ['the day you fall in love', 'the day you find out why', 'the day you leave home', 'the day you retire'],
    answer: 1,
    note: 'The day you find out why. Usually credited to Mark Twain. PurposeBased is built for the second day.',
  },
  {
    q: '"We are what we repeatedly do. Excellence, then, is not an act, but a habit." Who wrote it?',
    options: ['Aristotle', 'Will Durant', 'Benjamin Franklin', 'Confucius'],
    answer: 1,
    note: 'Will Durant, summing up Aristotle. Excellence is built one day at a time, which is why the app works in small steps.',
  },
  {
    q: 'And one of ours. Finish the line: "It is people in the right line of work who change the world..."',
    options: ['so work harder', 'the world needs you to find yours', 'and the rest follow', 'one job at a time'],
    answer: 1,
    note: 'The world needs you to find yours. That line is why PurposeBased exists.',
  },
];

const STAGES = [
  { n: '01', name: 'Know thyself', body: 'Short reading questions build a picture of your talents, your values and what drives you. The result is our reading of you, in plain words.' },
  { n: '02', name: 'Explore paths', body: 'Browse careers, react to each one and see how well it fits. Your shortlist narrows to the directions worth a closer look.' },
  { n: '03', name: 'Walk the path', body: 'Missions turn a direction into a small real-world test. You try it before you commit to it, and your journal keeps what you learn.' },
  { n: '04', name: 'Follow your purpose', body: 'Path stages, an action plan and a weekly review keep you moving, so the direction you chose becomes the work you do.' },
  { n: '05', name: 'Build a legacy', body: 'Work done with excellence outlives the person who did it. This is where your talent starts to serve others.' },
];

const STORY = [
  'At school they said you could be anything.',
  'So you tried a bit of everything.',
  'A degree. A job. Another job. A course on the side.',
  'You were good at all of it. None of it felt like yours.',
  'Then someone asks what you actually want to do, and you have no answer.',
  'That silence is where this starts.',
];

const PYRAMID = ['Fulfilment', 'Purpose', 'Excellence', 'Focus', 'Talent'];

const FAQ = [
  { q: 'Is it free?', a: 'Yes. The free plan has more than enough to help you find your purpose. Blissed adds premium features for when you want to go further, and it supports our work. The store shows its price in your own currency, and it costs less in countries with smaller economies.' },
  { q: 'Is this a personality test?', a: 'No. A test gives you a box. PurposeBased gives you a direction, then helps you test it in real life and get good at it.' },
  { q: 'Where do my answers go?', a: 'They stay on your phone. We do not sell anything, and the only thing we see and keep (for 6 months) is the emails you send us.' },
  { q: 'Which phones does it run on?', a: 'iPhone and Android. A web version comes later.' },
  { q: 'I already have a career. Is it for me?', a: 'Yes, if you suspect you could be doing something that fits you better, or doing what you do with more meaning.' },
  { q: 'What is the user’s manual?', a: 'A short guide that comes with the app, so you know what each part is for and get the most out of it from day one.' },
  { q: 'I cannot afford it. What then?', a: 'Write to us. We run a scholarship fund, and students and seniors get 50% off with proof of status.' },
];

// ---------- background art ----------

const petal = (r1: number, r2: number, w: number) =>
  `M0,${-r1} Q${w},${-(r1 + r2) / 2} 0,${-r2} Q${-w},${-(r1 + r2) / 2} 0,${-r1}Z`;

const Ring: React.FC<{ n: number; d: string; offset?: number }> = ({ n, d, offset = 0 }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={d} transform={`rotate(${(360 / n) * i + offset})`} />
    ))}
  </>
);

const Mandala: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="-270 -270 540 540" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      {[12, 40, 72, 110, 150, 190, 232, 252, 262].map((r) => <circle key={r} r={r} />)}
      <Ring n={8} d={petal(12, 40, 14)} />
      <Ring n={16} d={petal(40, 72, 12)} />
      <Ring n={16} d={petal(40, 72, 6)} offset={11.25} />
      <Ring n={24} d={petal(72, 110, 11)} />
      <Ring n={24} d={petal(80, 150, 16)} offset={7.5} />
      <Ring n={36} d={petal(150, 190, 9)} />
      <Ring n={36} d={petal(150, 190, 4)} offset={5} />
      <Ring n={48} d={petal(190, 232, 8)} />
      <Ring n={72} d="M0,-232 L0,-252" />
    </g>
    <g fill="currentColor">
      {Array.from({ length: 48 }, (_, i) => (
        <circle key={i} r="2.4" cx="0" cy="-257" transform={`rotate(${7.5 * i})`} />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} r="2" cx="0" cy="-30" transform={`rotate(${22.5 * i + 11.25})`} />
      ))}
    </g>
  </svg>
);

const Compass: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="-270 -270 540 540" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1">
      {[30, 120, 200, 236, 250, 262].map((r) => <circle key={r} r={r} />)}
      <Ring n={120} d="M0,-236 L0,-244" />
      <Ring n={24} d="M0,-236 L0,-252" />
      <Ring n={32} d="M0,-30 L0,-200" />
    </g>
    <g fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeWidth="1">
      <Ring n={4} d="M0,-230 L22,-22 L0,0Z" />
      <Ring n={4} d="M0,-150 L14,-14 L0,0Z" offset={45} />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <Ring n={4} d="M0,-230 L-22,-22 L0,0Z" />
      <Ring n={4} d="M0,-150 L-14,-14 L0,0Z" offset={45} />
    </g>
  </svg>
);

// ---------- pieces ----------

const Quiz: React.FC = () => {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<(number | null)[]>(QUIZ.map(() => null));
  const done = i >= QUIZ.length;
  const score = picked.filter((p, k) => p === QUIZ[k].answer).length;
  const item = QUIZ[Math.min(i, QUIZ.length - 1)];
  const choice = picked[i];
  return (
    <div className="pbn-box pbn-quiz">
      <div className="pbn-dots" aria-hidden="true">
        {QUIZ.map((_, k) => <span key={k} className={k < i || done ? 'on' : k === i ? 'now' : ''} />)}
      </div>
      {!done ? (
        <>
          <p className="pbn-q-text">{item.q}</p>
          <div className="pbn-opts">
            {item.options.map((o, oi) => {
              let cls = 'pbn-opt';
              if (choice != null) cls += oi === item.answer ? ' is-right' : oi === choice ? ' is-wrong' : '';
              return (
                <button key={oi} type="button" className={cls} disabled={choice != null}
                  onClick={() => setPicked((p) => p.map((v, k) => (k === i ? oi : v)))}>
                  {o}
                </button>
              );
            })}
          </div>
          {choice != null && (
            <>
              <p className="pbn-q-note">{item.note}</p>
              <button type="button" className="pbn-next" onClick={() => setI(i + 1)}>
                {i + 1 < QUIZ.length ? 'Next question' : 'See your score'}
              </button>
            </>
          )}
        </>
      ) : (
        <div className="pbn-q-result">
          <p className="pbn-q-score">{score} of {QUIZ.length}</p>
          <p>Knowing the quotes is easy. Knowing yourself takes a little longer, and that is what the app is for.</p>
        </div>
      )}
      <p className="pbn-small">The quiz runs in your browser. Nothing is sent anywhere.</p>
    </div>
  );
};

const FaqItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pbn-faq-item${open ? ' is-open' : ''}`}>
      <button type="button" className="pbn-faq-q" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{q}</span>
        <span aria-hidden="true" className="pbn-faq-plus">+</span>
      </button>
      {open && <p className="pbn-faq-a">{a}</p>}
    </div>
  );
};

const Placeholder: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="pbn-placeholder">{children}</div>
);

// ---------- page ----------

const PBNew: React.FC = () => {
  const params = useParams();
  const look: Look = LOOKS.includes(params.look as Look) ? (params.look as Look) : 'blue';
  const rootRef = useRef<HTMLDivElement>(null);

  usePageSeo({
    title: 'PurposeBased: find the work you are made for',
    description: 'Know yourself, find your direction and pursue it with excellence.',
    canonical: 'https://www.humanbased.org/purposebased/new',
    robots: 'noindex,nofollow',
  });

  // Lines fade in as they scroll into view. Hidden only once JS runs, so the
  // prerendered HTML always shows everything.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    root.classList.add('pbn-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -12% 0px' },
    );
    root.querySelectorAll('.pbn-r').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [look]);

  const Art = look === 'mandala' ? Mandala : look === 'compass' ? Compass : null;

  return (
    <div ref={rootRef} className={`pbn-page pbn-look-${look}`}>
      {Art && (
        <div className="pbn-art" aria-hidden="true">
          <Art className="pbn-art-1" />
          <Art className="pbn-art-2" />
          <Art className="pbn-art-3" />
          <Art className="pbn-art-4" />
        </div>
      )}

      <div className="pbn">
        {/* 1. HERO: problem and solution, compact */}
        <section className="pbn-sec pbn-hero">
          <p className="pbn-eyebrow">Know thyself and thrive</p>
          <h1 className="pbn-h1">Most people plan their groceries better than their life.</h1>
          <p className="pbn-lead">
            PurposeBased is the plan: from knowing yourself to an epic life, on purpose.
          </p>
          <StoreButtons style={{ marginTop: 22, justifyContent: 'center' }} />
          <p className="pbn-small">Free to start. Your answers stay on your phone.</p>
        </section>

        {/* 2. THE SYSTEM, at a glance */}
        <section className="pbn-sec pbn-system-sec">
          <ol className="pbn-system" aria-label="The five stages of PurposeBased">
            {STAGES.map((s) => (
              <li key={s.n}>
                <span className="pbn-sys-dot">{s.n}</span>
                <span className="pbn-sys-name">{s.name}</span>
              </li>
            ))}
          </ol>
          <p className="pbn-small pbn-center">One system. Five stages. Start with the first.</p>
        </section>

        {/* 3. STORY */}
        <section className="pbn-sec pbn-story">
          {STORY.map((line, k) => (
            <p key={k} className={`pbn-story-line pbn-r${k === STORY.length - 1 ? ' pbn-story-last' : ''}`}>{line}</p>
          ))}
        </section>

        {/* 4. PROBLEM */}
        <section className="pbn-sec">
          <p className="pbn-label">The problem</p>
          <h2 className="pbn-h2 pbn-r">It is not you. It is the moment.</h2>
          <div className="pbn-body pbn-r">
            <p>
              Every technological revolution rewrites the list of jobs, and this one moves faster
              than any before it. Machines now write, draw and decide. The careers your parents
              trusted are being redrawn while you are still choosing yours.
            </p>
            <p>
              More choice has not made the choice easier. It has made it heavier. So talented
              people drift, waiting to feel sure.
            </p>
          </div>
          <div className="pbn-stat pbn-r">
            <span className="pbn-stat-num">58%</span>
            <span>of young adults in the US said they had little or no purpose or meaning in their lives in the past month.</span>
            <span className="pbn-stat-src">Harvard Graduate School of Education, Making Caring Common, 2023</span>
          </div>
        </section>

        {/* 5. HOW IT WORKS */}
        <section className="pbn-sec">
          <p className="pbn-label">How it works</p>
          <h2 className="pbn-h2 pbn-r">Purpose is not found by thinking. It is found by knowing yourself, then doing.</h2>
          <div className="pbn-body pbn-r">
            <p>
              Most tools stop at the description: here is your type, good luck. Knowing your type
              does not tell you what to do on Monday.
            </p>
            <p>
              PurposeBased starts where the oracle at Delphi did, with knowing yourself. Then it
              turns that into directions, and each direction into a small real-world test. You find
              out by trying, and you keep what fits.
            </p>
            <p className="pbn-strong">Not another test. Excellence with purpose.</p>
          </div>
        </section>

        {/* 6. HUMANBASED: what it stands for */}
        <section className="pbn-sec">
          <p className="pbn-label">Who we are</p>
          <h2 className="pbn-h2 pbn-r">Technology at the service of humanity.</h2>
          <div className="pbn-body pbn-r">
            <p>
              PurposeBased is made by HumanBased in Copenhagen. We build for two problems we meet
              every day: people who don&rsquo;t know themselves well enough to know what to do in
              life, and communication that quietly wears down the relations we care about.
            </p>
            <p>
              PurposeBased answers the first. BasedTalk, coming soon, answers the second. We want
              to be the proverbial shoulders others can stand on.
            </p>
          </div>
        </section>

        {/* 7. SOCIAL ENTERPRISE */}
        <section className="pbn-sec">
          <h2 className="pbn-h2 pbn-r">A social enterprise, not an app factory.</h2>
          <div className="pbn-body pbn-r">
            <p>
              Our profit serves the mission: helping humanity through this technological
              transition, purposefully. That is why the free plan stays free, why prices follow the
              size of each economy, why there is a scholarship fund, and why your answers never
              leave your phone.
            </p>
          </div>
        </section>

        {/* 8. THE PRODUCT: five stages in detail */}
        <section className="pbn-sec">
          <p className="pbn-label">The app</p>
          <h2 className="pbn-h2 pbn-r">One system, five stages</h2>
          <ol className="pbn-stages">
            {STAGES.map((s) => (
              <li key={s.n} className="pbn-stage pbn-r">
                <span className="pbn-stage-n">{s.n}</span>
                <div>
                  <p className="pbn-stage-name">{s.name}</p>
                  <p className="pbn-stage-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="pbn-box pbn-free pbn-r">
            <p className="pbn-box-title">Do I need to pay?</p>
            <p>
              No. The free plan has more than enough to help you find your purpose. Premium
              features are there if you want to go further, and they support our work.
            </p>
          </div>
          <StoreButtons style={{ marginTop: 24, justifyContent: 'center' }} />
        </section>

        {/* 9. WHAT YOU WALK AWAY WITH */}
        <section className="pbn-sec">
          <h2 className="pbn-h2 pbn-r">What you walk away with</h2>
          <ul className="pbn-list pbn-list--yes pbn-r">
            <li>A clear reading of your talents and what drives you</li>
            <li>A short list of careers that fit you, and why</li>
            <li>A first real-world test of the direction you like most</li>
            <li>A plan for the next stage, week by week</li>
            <li>A journal of what you learned about yourself on the way</li>
          </ul>
        </section>

        {/* 10. PYRAMID */}
        <section className="pbn-sec">
          <h2 className="pbn-h2 pbn-r">Is it just about finding a career?</h2>
          <div className="pbn-body pbn-r">
            <p>No. A career is where it starts to show. Fulfilment is built in layers, and most advice jumps straight to the top.</p>
          </div>
          <div className="pbn-pyramid pbn-r" aria-label="Talent, then focus, then excellence, then purpose, then fulfilment">
            {PYRAMID.map((name, k) => (
              <div key={name} className="pbn-pyr-row" style={{ width: `${44 + k * 14}%` }}>{name}</div>
            ))}
          </div>
          <p className="pbn-small">
            Talent is what you have. Focus is choosing one thing. Excellence is getting very good at
            it. Purpose is putting it to work for others. Fulfilment is what that feels like.
          </p>
        </section>

        {/* 11. PROOF: real reviews only */}
        <section className="pbn-sec">
          <h2 className="pbn-h2">What people say</h2>
          <Placeholder>Placeholder: real reviews go here (name and text, sent by Lui). No invented quotes.</Placeholder>
        </section>

        {/* 12. VIDEO */}
        <section className="pbn-sec">
          <h2 className="pbn-h2">Watch: why we built it</h2>
          <Placeholder>Placeholder: Lui&rsquo;s video</Placeholder>
        </section>

        {/* 13. PLANS */}
        <section className="pbn-sec">
          <h2 className="pbn-h2 pbn-r">Everything you get</h2>
          <div className="pbn-cols">
            <div className="pbn-box pbn-r">
              <p className="pbn-box-title">Based</p>
              <p className="pbn-price">Free, always</p>
              <ul className="pbn-list pbn-list--yes">
                <li>Reading questions and card summaries</li>
                <li>Browse careers</li>
                <li>One active mission</li>
                <li>Lessons, quizzes and journal</li>
              </ul>
            </div>
            <div className="pbn-box pbn-box--gold pbn-r">
              <p className="pbn-box-title">Blissed</p>
              <p className="pbn-price">Price shown in the store, in your currency</p>
              <ul className="pbn-list pbn-list--yes">
                <li>Everything in Based</li>
                <li>Deeper profile and top five directions</li>
                <li>Path stages, action plan and weekly review</li>
                <li>Several missions, no waiting between cards</li>
              </ul>
            </div>
          </div>
          <p className="pbn-manual">Every plan comes with a user&rsquo;s manual, so you get the most out of the app from day one.</p>
          <p className="pbn-small">
            Scholarships, student and senior discounts: <Link to="/purposebased#scholarship">see how to ask</Link>.
          </p>
        </section>

        {/* 14. FAQ */}
        <section className="pbn-sec">
          <p className="pbn-label">Questions</p>
          <h2 className="pbn-h2">Before you begin</h2>
          <div className="pbn-faq">
            {FAQ.map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </section>

        {/* 15. QUIZ */}
        <section className="pbn-sec">
          <p className="pbn-label">One last thing</p>
          <h2 className="pbn-h2">How well do you know the oldest advice there is?</h2>
          <Quiz />
        </section>

        {/* 16. FINAL CTA */}
        <section className="pbn-sec pbn-final">
          <h2 className="pbn-h2 pbn-final-h">Today might be the day you find your purpose</h2>
          <StoreButtons style={{ marginTop: 20, justifyContent: 'center' }} />
        </section>

        <section className="pbn-sec pbn-sources">
          <p className="pbn-small">
            Sources: Harvard Graduate School of Education, Making Caring Common, On Edge (2023);
            the Delphic maxim &ldquo;Know thyself&rdquo;; Nietzsche, Twilight of the Idols (1889),
            quoted by Viktor Frankl in Man&rsquo;s Search for Meaning; the &ldquo;two most important
            days&rdquo; line is commonly credited to Mark Twain; Will Durant, The Story of Philosophy (1926).
          </p>
        </section>
      </div>

      <style>{`
        .pbn-page {
          --bg: linear-gradient(180deg, #0A1628 0%, #10294d 18%, #1a4276 42%, #163a69 62%, #10294d 82%, #0A1628 100%);
          --text: #cadcf0; --head: #f3ead6; --muted: #93a8c2; --accent: #C4A85A; --accent2: #B85C2A;
          --box: rgba(10,22,40,.45); --line: rgba(196,168,90,.3); --opt: rgba(202,220,240,.25);
          --pyr: linear-gradient(180deg,#d8c07a,#C4A85A); --pyr-text: #0A1628; --art: #C4A85A; --art-op: .1;
          position: relative; overflow: hidden; background: var(--bg); color: var(--text);
        }
        .pbn-look-beige {
          --bg: linear-gradient(180deg, #f6eedd 0%, #efe2c6 35%, #e9d8b6 60%, #f3e8d2 100%);
          --text: #3a3f4a; --head: #0A1628; --muted: #6b6f78; --accent: #8a6a1f; --accent2: #B85C2A;
          --box: rgba(255,255,255,.55); --line: rgba(138,106,31,.35); --opt: rgba(10,22,40,.2);
          --pyr: linear-gradient(180deg,#1b2f50,#0A1628); --pyr-text: #f3ead6;
        }
        .pbn-look-mandala {
          --bg: linear-gradient(180deg, #0b0f2e 0%, #1a1c52 30%, #2c2468 55%, #1a1c52 80%, #0b0f2e 100%);
          --text: #d6d3ee; --head: #f6ecd2; --muted: #a29fc4; --box: rgba(11,15,46,.55);
          --art: #d9bb6a; --art-op: .24;
        }
        .pbn-look-compass {
          --bg: linear-gradient(180deg, #061d24 0%, #0b3540 35%, #114a57 60%, #0b3540 85%, #061d24 100%);
          --text: #cfe3e3; --head: #f6ead0; --muted: #94b4b6; --accent: #d9a35b; --box: rgba(6,29,36,.55);
          --line: rgba(217,163,91,.32); --art: #d9a35b; --art-op: .22;
        }
        .pbn { position: relative; max-width: 480px; margin: 0 auto; padding: 0 22px 48px; }
        .pbn-art { position: absolute; inset: 0; pointer-events: none; color: var(--art); opacity: var(--art-op); }
        .pbn-art svg { position: absolute; width: 560px; height: 560px; }
        .pbn-art-1 { top: -60px; right: -170px; animation: pbn-spin 240s linear infinite; }
        .pbn-art-2 { top: 27%; left: -190px; animation: pbn-spin 300s linear infinite reverse; }
        .pbn-art-3 { top: 54%; right: -180px; animation: pbn-spin 260s linear infinite; }
        .pbn-art-4 { top: 80%; left: -170px; animation: pbn-spin 280s linear infinite reverse; }
        @keyframes pbn-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .pbn-art svg { animation: none; } }

        .pbn-sec { padding: 48px 0 4px; }
        .pbn-hero { padding-top: 40px; text-align: center; }
        .pbn-eyebrow, .pbn-label { font-size: 12px; letter-spacing: .22em; text-transform: uppercase; color: var(--accent); margin: 0 0 10px; }
        .pbn-h1 { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 34px; line-height: 1.1; color: var(--head); margin: 0; }
        .pbn-h2 { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 30px; line-height: 1.14; color: var(--head); margin: 0 0 18px; }
        .pbn-lead { font-size: 17px; line-height: 1.55; margin: 14px 0 0; }
        .pbn-body p, .pbn-free p { font-size: 16px; line-height: 1.7; margin: 0 0 14px; }
        .pbn-strong { color: var(--head); font-weight: 600; }
        .pbn-small { font-size: 13px; line-height: 1.6; color: var(--muted); margin-top: 12px; }
        .pbn-small a { color: var(--accent); text-decoration: underline; }
        .pbn-center { text-align: center; }

        .pbn-system-sec { padding-top: 32px; }
        .pbn-system { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); position: relative; }
        .pbn-system::before { content: ''; position: absolute; top: 19px; left: 10%; right: 10%; height: 1px; background: var(--line); }
        .pbn-system li { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; position: relative; }
        .pbn-sys-dot { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-family: 'Cormorant Garamond', serif; font-size: 16px; color: var(--accent); border: 1px solid var(--accent); background: var(--box); }
        .pbn-system li:last-child .pbn-sys-dot { background: var(--accent); color: var(--pyr-text); }
        .pbn-sys-name { font-size: 11.5px; line-height: 1.3; color: var(--head); padding: 0 2px; }

        .pbn-story { padding-top: 64px; }
        .pbn-story-line { font-family: 'Cormorant Garamond', serif; font-size: 27px; line-height: 1.25; color: var(--head); margin: 0 0 30px; }
        .pbn-story-last { color: var(--accent); font-style: italic; margin-bottom: 0; }

        .pbn-stat { display: grid; gap: 4px; border-left: 2px solid var(--accent); padding: 4px 0 4px 16px; margin-top: 8px; }
        .pbn-stat-num { font-family: 'Cormorant Garamond', serif; font-size: 48px; line-height: 1; color: var(--accent); }
        .pbn-stat-src { font-size: 12px; color: var(--muted); }

        .pbn-cols { display: grid; gap: 14px; }
        .pbn-box { border: 1px solid var(--line); border-radius: 14px; padding: 18px; background: var(--box); }
        .pbn-box--gold { border-color: var(--accent); }
        .pbn-free { margin-top: 26px; }
        .pbn-box-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; color: var(--head); margin: 0 0 8px; }
        .pbn-price { font-size: 14px; color: var(--accent); margin: 0 0 10px; }
        .pbn-list { list-style: none; padding: 0; margin: 0; }
        .pbn-list li { position: relative; padding-left: 24px; margin-bottom: 10px; font-size: 15px; line-height: 1.5; }
        .pbn-list--yes li::before { content: ''; position: absolute; left: 2px; top: 8px; width: 9px; height: 5px; border-left: 2px solid var(--accent); border-bottom: 2px solid var(--accent); transform: rotate(-45deg); }

        .pbn-stages { list-style: none; padding: 0; margin: 0; display: grid; gap: 18px; }
        .pbn-stage { display: grid; grid-template-columns: 44px 1fr; gap: 12px; }
        .pbn-stage-n { font-family: 'Cormorant Garamond', serif; font-size: 28px; color: var(--accent); }
        .pbn-stage-name { font-size: 17px; color: var(--head); font-weight: 600; margin: 4px 0; }
        .pbn-stage-body { font-size: 15px; line-height: 1.55; margin: 0; }

        .pbn-pyramid { display: flex; flex-direction: column; align-items: center; gap: 4px; margin: 18px 0 6px; }
        .pbn-pyr-row { text-align: center; padding: 9px 4px; font-size: 13px; letter-spacing: .1em; text-transform: uppercase; color: var(--pyr-text); background: var(--pyr); border-radius: 4px; }
        .pbn-pyr-row:first-child { background: linear-gradient(180deg, #e3a879, #B85C2A); color: #fff; }

        .pbn-quiz { padding: 16px; }
        .pbn-dots { display: flex; gap: 6px; margin-bottom: 12px; }
        .pbn-dots span { width: 18px; height: 3px; border-radius: 2px; background: var(--opt); }
        .pbn-dots span.on { background: var(--accent); }
        .pbn-dots span.now { background: var(--head); }
        .pbn-q-text { font-size: 15.5px; line-height: 1.45; color: var(--head); margin: 0 0 12px; }
        .pbn-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .pbn-opt { text-align: left; font: inherit; font-size: 13.5px; line-height: 1.3; color: var(--text); background: transparent; border: 1px solid var(--opt); border-radius: 8px; padding: 8px 10px; cursor: pointer; }
        .pbn-opt:disabled { cursor: default; }
        .pbn-opt.is-right { border-color: var(--accent); background: rgba(196,168,90,.18); color: var(--head); }
        .pbn-opt.is-wrong { border-color: var(--accent2); opacity: .7; }
        .pbn-q-note { font-size: 13.5px; line-height: 1.55; margin: 10px 0 0; }
        .pbn-next { margin-top: 10px; font: inherit; font-size: 13px; color: var(--accent); background: none; border: 1px solid var(--accent); border-radius: 999px; padding: 6px 14px; cursor: pointer; }
        .pbn-q-result { text-align: center; }
        .pbn-q-result p { font-size: 14px; line-height: 1.55; margin: 6px 0 0; }
        .pbn-q-score { font-family: 'Cormorant Garamond', serif; font-size: 36px; color: var(--accent); margin: 0; }

        .pbn-manual { font-size: 16px; line-height: 1.6; color: var(--head); margin: 18px 0 0; }
        .pbn-faq-item { border-bottom: 1px solid var(--line); }
        .pbn-faq-q { width: 100%; display: flex; justify-content: space-between; gap: 12px; text-align: left; background: none; border: 0; color: var(--head); font: inherit; font-size: 16px; padding: 15px 0; cursor: pointer; min-height: 44px; }
        .pbn-faq-plus { color: var(--accent); font-size: 20px; transition: transform .2s; }
        .pbn-faq-item.is-open .pbn-faq-plus { transform: rotate(45deg); }
        .pbn-faq-a { font-size: 15px; line-height: 1.6; margin: 0 0 16px; }
        .pbn-final { text-align: center; padding-top: 64px; }
        .pbn-final-h { font-size: 36px; }
        .pbn-placeholder { border: 1px dashed var(--accent2); border-radius: 12px; padding: 24px 18px; text-align: center; font-size: 14px; color: var(--accent2); }

        .pbn-js .pbn-r { opacity: 0; transform: translateY(14px); transition: opacity .7s ease, transform .7s ease; }
        .pbn-js .pbn-r.in { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { .pbn-js .pbn-r { opacity: 1; transform: none; transition: none; } }
      `}</style>
    </div>
  );
};

export default PBNew;
