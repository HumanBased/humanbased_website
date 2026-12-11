import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// /purposebased/new: PROTOTYPE of the redesigned landing page, built on the section
// structure of bloodandwater.com/14-day (problem, reframe, mechanism, proof, offer).
// Hidden from search (noindex) and kept out of the sitemap. Not linked from anywhere.
// Prices are never typed here: they come from the store, in the visitor's currency.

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
    options: ['Seneca', 'Viktor Frankl', 'Friedrich Nietzsche', 'Marcus Aurelius'],
    answer: 2,
    note: 'Nietzsche wrote it. Viktor Frankl made it famous, after seeing who held on in the camps: the people with a reason.',
  },
  {
    q: 'Finish the line: "The two most important days in your life are the day you are born and..."',
    options: [
      '...the day you fall in love.',
      '...the day you find out why.',
      '...the day you leave home.',
      '...the day you stop trying.',
    ],
    answer: 1,
    note: 'The day you find out why. Usually credited to Mark Twain. PurposeBased is built for the second day.',
  },
  {
    q: '"We are what we repeatedly do. Excellence, then, is not an act, but a habit." Who wrote it?',
    options: ['Aristotle', 'Will Durant', 'Benjamin Franklin', 'Confucius'],
    answer: 1,
    note: 'Will Durant, summing up Aristotle. Excellence is built one day at a time, which is why the app works in small steps.',
  },
];

const STAGES = [
  {
    n: '01',
    name: 'Know thyself',
    body: 'Short reading questions build a picture of your talents, your values and what drives you. The result is our reading of you, in plain words.',
  },
  {
    n: '02',
    name: 'Explore paths',
    body: 'Browse careers, react to each one and see how well it fits. Your shortlist narrows to the directions worth a closer look.',
  },
  {
    n: '03',
    name: 'Walk the path',
    body: 'Missions turn a direction into a small real-world test. You try it before you commit to it, and your journal keeps what you learn.',
  },
  {
    n: '04',
    name: 'Follow your purpose',
    body: 'Path stages, an action plan and a weekly review keep you moving, so the direction you chose becomes the work you do.',
  },
  {
    n: '05',
    name: 'Build a legacy',
    body: 'Work done with excellence outlives the person who did it. This is where your talent starts to serve others.',
  },
];

const PYRAMID = ['Fulfilment', 'Purpose', 'Excellence', 'Focus', 'Talent'];

const FAQ = [
  {
    q: 'Is it free?',
    a: 'Yes, you can start for free and use the core of the app for as long as you like. Blissed, the subscription, opens the deeper tools. The store shows its price in your own currency, and it costs less in countries with smaller economies.',
  },
  {
    q: 'Is this a personality test?',
    a: 'No. A test gives you a box. PurposeBased gives you a direction, then helps you test it in real life and get good at it.',
  },
  {
    q: 'Where do my answers go?',
    a: 'They stay on your phone. We do not sell anything, and the only thing we see and keep (for 6 months) is the emails you send us.',
  },
  {
    q: 'Which phones does it run on?',
    a: 'iPhone and Android. A web version comes later.',
  },
  {
    q: 'I already have a career. Is it for me?',
    a: 'Yes, if you suspect you could be doing something that fits you better, or doing what you do with more meaning.',
  },
  {
    q: 'What is the user’s manual?',
    a: 'A short guide that comes with the app, so you know what each part is for and get the most out of it from day one.',
  },
  {
    q: 'I cannot afford it. What then?',
    a: 'Write to us. We run a scholarship fund, and students and seniors get 50% off with proof of status.',
  },
];

const Quiz: React.FC = () => {
  const [picked, setPicked] = useState<(number | null)[]>(QUIZ.map(() => null));
  const done = picked.every((p) => p !== null);
  const score = picked.filter((p, i) => p === QUIZ[i].answer).length;
  return (
    <div className="pbn-quiz">
      {QUIZ.map((item, qi) => {
        const choice = picked[qi];
        return (
          <div className="pbn-q" key={qi}>
            <p className="pbn-q-num">{qi + 1} of {QUIZ.length}</p>
            <p className="pbn-q-text">{item.q}</p>
            <div className="pbn-opts">
              {item.options.map((o, oi) => {
                let cls = 'pbn-opt';
                if (choice !== null) {
                  if (oi === item.answer) cls += ' is-right';
                  else if (oi === choice) cls += ' is-wrong';
                }
                return (
                  <button
                    key={oi}
                    type="button"
                    className={cls}
                    disabled={choice !== null}
                    onClick={() => setPicked((p) => p.map((v, i) => (i === qi ? oi : v)))}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
            {choice !== null && <p className="pbn-q-note">{item.note}</p>}
          </div>
        );
      })}
      {done && (
        <div className="pbn-q-result">
          <p className="pbn-q-score">{score} of {QUIZ.length}</p>
          <p>
            The wisest people in history agreed on where a good life starts. Knowing the quotes is
            easy. Knowing yourself takes a little longer, and that is what the app is for.
          </p>
          <StoreButtons style={{ marginTop: 20, justifyContent: 'center' }} />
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
      <button type="button" className="pbn-faq-q" aria-expanded={open} onClick={() => setOpen(!open)}>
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

const PBNew: React.FC = () => {
  usePageSeo({
    title: 'PurposeBased: find the work you are made for',
    description: 'Know yourself, find your direction and pursue it with excellence.',
    canonical: 'https://www.humanbased.org/purposebased/new',
    robots: 'noindex,nofollow',
  });

  return (
    <div className="pbn">
      {/* 1. HERO */}
      <section className="pbn-sec pbn-hero">
        <p className="pbn-eyebrow">Know thyself and thrive</p>
        <h1 className="pbn-h1">You have talent. You just don&rsquo;t know what to do with it yet.</h1>
        <p className="pbn-lead">
          A life of meaning comes from pursuing excellence with purpose. PurposeBased helps you find
          the work you are made for, then get very good at it.
        </p>
        <StoreButtons style={{ marginTop: 28, justifyContent: 'center' }} />
        <p className="pbn-small">Free to start. Your answers stay on your phone.</p>
      </section>

      {/* 2. QUIZ (our addition: the model page has no interaction) */}
      <section className="pbn-sec">
        <p className="pbn-label">A quick test</p>
        <h2 className="pbn-h2">How well do you know the oldest advice there is?</h2>
        <Quiz />
      </section>

      {/* 3. QUALIFIER */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">Capable, curious, working hard, and still not sure what you are meant to do?</h2>
        <div className="pbn-cols">
          <div className="pbn-box">
            <p className="pbn-box-title">This is for you if</p>
            <ul className="pbn-list pbn-list--yes">
              <li>People tell you that you are good at many things, and you can&rsquo;t pick one</li>
              <li>You finished a degree, or a job, and felt nothing</li>
              <li>You keep starting projects and rarely finish them</li>
              <li>You want work that means something, not only a salary</li>
              <li>You have taken the tests and still don&rsquo;t know what to do</li>
              <li>You are ready to try things in real life, not only think about them</li>
            </ul>
          </div>
          <div className="pbn-box">
            <p className="pbn-box-title">This is not for you if</p>
            <ul className="pbn-list pbn-list--no">
              <li>You want someone to hand you the answer</li>
              <li>You are not willing to test a direction before choosing it</li>
              <li>You are happy and certain where you are</li>
              <li>You want a quick score to share and forget</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. PROBLEM */}
      <section className="pbn-sec">
        <p className="pbn-label">The problem</p>
        <h2 className="pbn-h2">The world changes faster than we can decide who to be in it.</h2>
        <div className="pbn-body">
          <p>
            Every technological revolution rewrites the list of jobs. This one is moving faster than
            any before it. Machines now write, draw and decide, and many careers your parents trusted
            are being redrawn while you are still choosing yours.
          </p>
          <p>
            At the same time, the old sources of meaning have thinned out. More choice has not made
            the choice easier. It has made it heavier. So talented people drift, from course to
            course and job to job, waiting to feel sure.
          </p>
          <p>That is the meaning crisis. Not a lack of talent. A lack of direction for it.</p>
        </div>
      </section>

      {/* 5. MECHANISM */}
      <section className="pbn-sec">
        <p className="pbn-label">How it works</p>
        <h2 className="pbn-h2">Purpose is not found by thinking. It is found by knowing yourself, then doing.</h2>
        <div className="pbn-body">
          <p>
            Most tools stop at the description: here is your type, good luck. But knowing your type
            does not tell you what to do on Monday.
          </p>
          <p>
            PurposeBased starts where the Delphic oracle did, with knowing yourself. Then it turns
            that knowledge into directions, and each direction into a small real-world test. You
            find out by trying, and you keep what fits.
          </p>
          <p className="pbn-strong">The answer is not another test. It is excellence with purpose.</p>
        </div>
      </section>

      {/* 6. PROOF: real reviews only (placeholder until Lui sends them) */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">What people say</h2>
        <Placeholder>
          Placeholder: real reviews go here (name and text, sent by Lui). No invented quotes.
        </Placeholder>
      </section>

      {/* 7. FOUNDER STORY */}
      <section className="pbn-sec">
        <p className="pbn-label">Hi, I&rsquo;m Luis</p>
        <h2 className="pbn-h2">I took the unconventional path, so I know how it feels not to know.</h2>
        <Placeholder>Placeholder: founder photo</Placeholder>
        <div className="pbn-body">
          <p>
            I spent a decade in communication, culture and the systems that organise how people
            work together. Somewhere along the way I heard the call of social systems architecture:
            designing the structures we live and work inside, so they serve the people in them.
          </p>
          <p>
            So I co-founded HumanBased, a social enterprise building technology at the service of
            humanity. We make two products for two problems I meet every day. People who don&rsquo;t
            know themselves well enough to know what to do in life: that is PurposeBased, for career
            discovery, meaning and excellence. And communication that quietly corrodes our
            relations: that is BasedTalk, for relational intelligence, coming soon.
          </p>
          <p>
            I am a scientist by instinct and an explorer by nature. I feel a responsibility to those
            who came before us and those who come after, to become the proverbial shoulders others
            can stand on. Most days I am somewhere between one too many projects and the exact
            right amount of fulfilling work.
          </p>
          <p>
            The dream is simple. Wake up inspired, build with amazing people, and serve a community
            that believes a better world is possible.
          </p>
        </div>
      </section>

      {/* 8. WHAT'S INSIDE: the five-stage system */}
      <section className="pbn-sec">
        <p className="pbn-label">Where to start</p>
        <h2 className="pbn-h2">One system, five stages</h2>
        <ol className="pbn-stages">
          {STAGES.map((s) => (
            <li key={s.n} className="pbn-stage">
              <span className="pbn-stage-n">{s.n}</span>
              <div>
                <p className="pbn-stage-name">{s.name}</p>
                <p className="pbn-stage-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <StoreButtons style={{ marginTop: 28, justifyContent: 'center' }} />
      </section>

      {/* 9. DO I NEED TO PAY? (mirrors "Do I need supplements?") */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">Do I need to pay?</h2>
        <div className="pbn-body">
          <p>
            No. Based, the free plan, takes you through the reading, the careers and your first
            mission, and it stays free.
          </p>
          <p>
            Blissed is for when you want to go further and faster: a deeper profile, your top five
            directions with fit numbers, path stages and an action plan, several missions at once
            and no waiting between cards.
          </p>
        </div>
      </section>

      {/* 10. VIDEO */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">Watch: why we built it</h2>
        <Placeholder>Placeholder: Lui&rsquo;s video</Placeholder>
      </section>

      {/* 11. ABOUT: social enterprise */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">We are a social enterprise, not an app factory.</h2>
        <div className="pbn-body">
          <p>
            PurposeBased is made by HumanBased in Copenhagen. Our profit serves the mission:
            helping humanity through this technological transition, purposefully. That is why the
            free plan stays free, why prices follow the size of each economy, and why your answers
            never leave your phone.
          </p>
        </div>
      </section>

      {/* 12. WHAT YOU WALK AWAY WITH */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">What you walk away with</h2>
        <ul className="pbn-list pbn-list--yes">
          <li>A clear reading of your talents and what drives you</li>
          <li>A short list of careers that fit you, and why</li>
          <li>A first real-world test of the direction you like most</li>
          <li>A plan for the next stage, week by week</li>
          <li>A journal of what you learned about yourself on the way</li>
        </ul>
      </section>

      {/* 13. PYRAMID */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">Is it just about finding a career?</h2>
        <div className="pbn-body">
          <p>
            No. A career is where it starts to show. Fulfilment is built in layers, and most
            advice jumps straight to the top.
          </p>
        </div>
        <div className="pbn-pyramid" aria-label="Talent, then focus, then excellence, then purpose, then fulfilment">
          {PYRAMID.map((name, i) => (
            <div key={name} className="pbn-pyr-row" style={{ width: `${44 + i * 14}%` }}>
              {name}
            </div>
          ))}
        </div>
        <p className="pbn-small">
          Talent is what you have. Focus is choosing one thing. Excellence is getting very good at
          it. Purpose is putting it to work for others. Fulfilment is what that feels like.
        </p>
      </section>

      {/* 14. OFFER */}
      <section className="pbn-sec">
        <h2 className="pbn-h2">Everything you get</h2>
        <div className="pbn-cols">
          <div className="pbn-box">
            <p className="pbn-box-title">Based</p>
            <p className="pbn-price">Free, always</p>
            <ul className="pbn-list pbn-list--yes">
              <li>Reading questions and card summaries</li>
              <li>Browse careers</li>
              <li>One active mission</li>
              <li>Lessons, quizzes and journal</li>
            </ul>
          </div>
          <div className="pbn-box pbn-box--gold">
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
        <p className="pbn-manual">
          Every plan comes with a user&rsquo;s manual, so you get the most out of the app from day one.
        </p>
        <p className="pbn-small">
          Scholarships, student and senior discounts: <Link to="/purposebased#scholarship">see how to ask</Link>.
        </p>
        <StoreButtons style={{ marginTop: 24, justifyContent: 'center' }} />
      </section>

      {/* 15. FAQ */}
      <section className="pbn-sec">
        <p className="pbn-label">Questions</p>
        <h2 className="pbn-h2">Before you begin</h2>
        <div className="pbn-faq">
          {FAQ.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* 16. FINAL CTA */}
      <section className="pbn-sec pbn-final">
        <p className="pbn-label">Free to start</p>
        <h2 className="pbn-h2">The day you find out why could be today.</h2>
        <StoreButtons style={{ marginTop: 24, justifyContent: 'center' }} />
      </section>

      {/* 17. SOURCES */}
      <section className="pbn-sec pbn-sources">
        <p className="pbn-small">
          Sources for the quiz: the Delphic maxim &ldquo;Know thyself&rdquo;; Nietzsche, Twilight of
          the Idols (1889), quoted by Viktor Frankl in Man&rsquo;s Search for Meaning; the &ldquo;two
          most important days&rdquo; line is commonly credited to Mark Twain; Will Durant, The Story
          of Philosophy (1926).
        </p>
      </section>

      <style>{`
        .pbn { max-width: 440px; margin: 0 auto; padding: 0 22px 40px; color: #cadcf0; }
        .pbn-sec { padding: 56px 0 8px; }
        .pbn-hero { padding-top: 64px; text-align: center; }
        .pbn-eyebrow, .pbn-label { font-size: 12px; letter-spacing: .22em; text-transform: uppercase; color: #C4A85A; margin: 0 0 12px; }
        .pbn-h1 { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 42px; line-height: 1.08; color: #f3ead6; margin: 0; }
        .pbn-h2 { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 32px; line-height: 1.12; color: #f3ead6; margin: 0 0 20px; }
        .pbn-lead { font-size: 18px; line-height: 1.6; margin: 18px 0 0; }
        .pbn-body p { font-size: 16px; line-height: 1.7; margin: 0 0 14px; }
        .pbn-strong { color: #f3ead6; font-weight: 600; }
        .pbn-small { font-size: 13px; line-height: 1.6; color: #8ea3bd; margin-top: 14px; }
        .pbn-small a { color: #C4A85A; text-decoration: underline; }
        .pbn-cols { display: grid; gap: 14px; }
        .pbn-box { border: 1px solid rgba(196,168,90,.28); border-radius: 14px; padding: 18px; background: rgba(10,22,40,.55); }
        .pbn-box--gold { border-color: #C4A85A; }
        .pbn-box-title { font-family: 'Cormorant Garamond', serif; font-size: 22px; color: #f3ead6; margin: 0 0 8px; }
        .pbn-price { font-size: 14px; color: #C4A85A; margin: 0 0 10px; }
        .pbn-list { list-style: none; padding: 0; margin: 0; }
        .pbn-list li { position: relative; padding-left: 24px; margin-bottom: 10px; font-size: 15px; line-height: 1.5; }
        .pbn-list--yes li::before { content: ''; position: absolute; left: 2px; top: 8px; width: 9px; height: 5px; border-left: 2px solid #C4A85A; border-bottom: 2px solid #C4A85A; transform: rotate(-45deg); }
        .pbn-list--no li::before { content: ''; position: absolute; left: 3px; top: 10px; width: 10px; height: 2px; background: #8ea3bd; }
        .pbn-quiz { display: grid; gap: 18px; }
        .pbn-q { border: 1px solid rgba(196,168,90,.28); border-radius: 14px; padding: 18px; background: rgba(10,22,40,.55); }
        .pbn-q-num { font-size: 12px; color: #8ea3bd; margin: 0 0 6px; }
        .pbn-q-text { font-size: 17px; line-height: 1.45; color: #f3ead6; margin: 0 0 14px; }
        .pbn-opts { display: grid; gap: 8px; }
        .pbn-opt { text-align: left; font: inherit; font-size: 15px; color: #cadcf0; background: transparent; border: 1px solid rgba(202,220,240,.22); border-radius: 10px; padding: 11px 14px; cursor: pointer; min-height: 44px; }
        .pbn-opt:disabled { cursor: default; }
        .pbn-opt.is-right { border-color: #C4A85A; background: rgba(196,168,90,.16); color: #f3ead6; }
        .pbn-opt.is-wrong { border-color: #B85C2A; opacity: .75; }
        .pbn-q-note { font-size: 14px; line-height: 1.55; color: #e7d9b4; margin: 12px 0 0; }
        .pbn-q-result { text-align: center; padding: 8px 0; }
        .pbn-q-score { font-family: 'Cormorant Garamond', serif; font-size: 40px; color: #C4A85A; margin: 0; }
        .pbn-stages { list-style: none; padding: 0; margin: 0; display: grid; gap: 18px; }
        .pbn-stage { display: grid; grid-template-columns: 44px 1fr; gap: 12px; }
        .pbn-stage-n { font-family: 'Cormorant Garamond', serif; font-size: 28px; color: #C4A85A; }
        .pbn-stage-name { font-size: 17px; color: #f3ead6; font-weight: 600; margin: 4px 0 4px; }
        .pbn-stage-body { font-size: 15px; line-height: 1.55; margin: 0; }
        .pbn-pyramid { display: flex; flex-direction: column; align-items: center; gap: 4px; margin: 20px 0 6px; }
        .pbn-pyr-row { text-align: center; padding: 10px 4px; font-size: 14px; letter-spacing: .08em; text-transform: uppercase; color: #0A1628; background: linear-gradient(180deg, #d8c07a, #C4A85A); border-radius: 4px; }
        .pbn-pyr-row:first-child { background: linear-gradient(180deg, #e9b98f, #B85C2A); color: #fff; }
        .pbn-manual { font-size: 16px; line-height: 1.6; color: #f3ead6; margin: 18px 0 0; }
        .pbn-faq-item { border-bottom: 1px solid rgba(202,220,240,.16); }
        .pbn-faq-q { width: 100%; display: flex; justify-content: space-between; gap: 12px; text-align: left; background: none; border: 0; color: #f3ead6; font: inherit; font-size: 16px; padding: 16px 0; cursor: pointer; min-height: 44px; }
        .pbn-faq-plus { color: #C4A85A; font-size: 20px; transition: transform .2s; }
        .pbn-faq-item.is-open .pbn-faq-plus { transform: rotate(45deg); }
        .pbn-faq-a { font-size: 15px; line-height: 1.6; margin: 0 0 16px; }
        .pbn-final { text-align: center; }
        .pbn-placeholder { border: 1px dashed #B85C2A; border-radius: 12px; padding: 28px 18px; text-align: center; font-size: 14px; color: #e9b98f; margin: 0 0 18px; }
      `}</style>
    </div>
  );
};

export default PBNew;
