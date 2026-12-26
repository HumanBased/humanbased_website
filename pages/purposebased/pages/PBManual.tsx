import React, { useEffect, useRef, useState } from 'react';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';
import { brandNode } from '../../../config/brand';

// PurposeBased users' manual (/purposebased/manual).
// Mobile first: a sticky contents bar on phones, a sticky contents list on wide screens,
// short sections, step cards and a tab-by-tab walkthrough. Every picture is a real screen
// from the app (iPhone store screens and Android emulator screens), stored in
// /public/images/manual/. Nothing here is drawn.
// Kept out of search results (noindex, and unlisted in scripts/routes.mjs) until approved.

const MANUAL_URL = 'https://www.humanbased.org/purposebased/manual';
const SUPPORT_EMAIL = 'support@humanbased.org';
const IMG = '/images/manual/';

type Shot = { file: string; w: number; h: number; alt: string; os: 'ios' | 'android'; cap?: string };

const S = {
  questions: { file: 'first-questions', w: 800, h: 1638, os: 'android', alt: 'The first question, "Which afternoon would fly by?", with one answer picked' },
  birth: { file: 'birth-date', w: 800, h: 1638, os: 'android', alt: 'The birth date screen, with optional place and time of birth' },
  reading: { file: 'first-reading', w: 800, h: 1638, os: 'android', alt: 'A first reading, titled The Clarifier, with a short description' },
  sounds: { file: 'sounds-like-you', w: 800, h: 1638, os: 'android', alt: 'The end of the first reading, asking "Does this sound like you?" with Yes and Partly' },
  ideas: { file: 'ideas-to-explore', w: 800, h: 1754, os: 'ios', alt: 'A career card for Carpenter with No, Maybe and Yes buttons' },
  fit: { file: 'ideas-fit-detail', w: 800, h: 994, os: 'android', alt: 'A career idea showing 92% fit, Confidence: Low, and why the idea came up' },
  home: { file: 'tab-home', w: 800, h: 1757, os: 'ios', alt: 'The Home tab, with your archetype, a milestone and your journey' },
  missions: { file: 'tab-missions', w: 800, h: 1753, os: 'ios', alt: 'The Missions tab, with one active mission planned for Saturday' },
  you: { file: 'tab-you', w: 800, h: 1753, os: 'ios', alt: 'The You tab, with the Where you lean shape and milestones' },
  path: { file: 'tab-path', w: 800, h: 1757, os: 'ios', alt: 'The Path tab, showing five steps and Career Match' },
  learn: { file: 'tab-learn', w: 800, h: 1757, os: 'ios', alt: 'The Learn tab, with short lessons and your sense of purpose' },
  card: { file: 'card-result', w: 800, h: 1638, os: 'android', alt: 'The result of the Strengths card, with six strengths' },
  careers: { file: 'careers-list', w: 800, h: 1754, os: 'ios', alt: 'The Careers list, with a search box and fit numbers' },
  career: { file: 'career-page', w: 800, h: 1638, os: 'android', alt: 'The career page for Doctor, with No, Maybe and Yes and how well it fits' },
  careerSteps: { file: 'career-steps', w: 800, h: 1638, os: 'android', alt: 'How people get there, and small missions to find out for real' },
  plan: { file: 'mission-plan', w: 800, h: 1638, os: 'android', alt: 'Planning a mission: pick a day, see the steps, set a reminder' },
  checkin: { file: 'mission-checkin', w: 800, h: 1638, os: 'android', alt: 'After a mission: how did it feel, and would you do it again' },
  journal: { file: 'journal', w: 800, h: 1638, os: 'android', alt: 'The journal, with the question "What did you care about today that others might have missed?"' },
  points: { file: 'points', w: 800, h: 1638, os: 'android', alt: 'The Points sheet, listing what earns points' },
  search: { file: 'search', w: 800, h: 1638, os: 'android', alt: 'The search sheet, with shortcuts to parts of the app' },
  settings: { file: 'settings', w: 800, h: 1638, os: 'android', alt: 'Settings, from Sounds and haptics down to Delete my data' },
  promos: { file: 'settings-promos-row', w: 800, h: 281, os: 'android', alt: 'The Promos and codes row and the Restore purchases row in Settings' },
} satisfies Record<string, Shot>;

const SECTIONS = [
  { id: 'short', label: 'The short version' },
  { id: 'first', label: 'Your first minutes' },
  { id: 'tabs', label: 'The five tabs' },
  { id: 'tools', label: "What you'll use most" },
  { id: 'students', label: 'Students and codes' },
  { id: 'data', label: 'Your data' },
  { id: 'settings', label: 'Settings and help' },
  { id: 'questions', label: 'Questions' },
];

const DOES = [
  ['Asks', 'Short, thoughtful questions about how you think, what you do well and what you care about.'],
  ['Reads', 'Your answers become a plain-words reading of your strengths and what drives you.'],
  ['Shows', 'Careers that fit, with what they earn, a normal day, the ups and downs, and how to get there.'],
  ['Tests', 'Small missions, so you can try a direction in real life before you commit.'],
  ['Keeps you going', 'A daily check, a short journal and a weekly look back.'],
];

const TABS: { name: string; line: string; text: string; shot: Shot }[] = [
  {
    name: 'Home',
    line: 'Where you stand today',
    text: 'See your journey, your level, your daily purpose card, Career Match and a quote for the day. Answer one journal question a day.',
    shot: S.home,
  },
  {
    name: 'Missions',
    line: 'Testing a direction in real life',
    text: 'Pick a small mission, plan a day for it, do it, then note how it felt.',
    shot: S.missions,
  },
  {
    name: 'You',
    line: 'Everything the app has learned about you',
    text: "Read your Profile, your strengths and drivers, the cards you've finished, your experience and your story. It sits in the centre of the bar.",
    shot: S.you,
  },
  {
    name: 'Path',
    line: 'What to do next',
    text: 'Follow the five steps from first answers to a plan, and see your matching careers.',
    shot: S.path,
  },
  {
    name: 'Learn',
    line: 'Understanding yourself and the idea of purpose',
    text: 'Take short lessons with a quick quiz, read the readings, and see how your sense of purpose grows.',
    shot: S.learn,
  },
];

const SETTINGS: [string, string][] = [
  ['Reminders', "A nudge when your next card is ready and when your weekly review is ready. If notifications are off on your phone, turn them on in your phone's settings."],
  ['Add planned days to my calendar', 'Off until you turn it on. It only adds a planned mission day. It never reads your calendar.'],
  ['Appearance', 'Auto, Pearl or Blue.'],
  ['Sounds and haptics', 'A soft chime and a light tap when you finish something.'],
  ['Suggest my next steps', 'A clear next step after each thing you finish.'],
  ['Take the tour again', 'A short walk through the app, one step at a time.'],
  ['Profile photo', 'It becomes your picture in the app and stays on your phone.'],
  ['Save my Profile and Bring a Profile back', 'A file you keep anywhere you like, and the way to open it again.'],
  ['Delete my data', 'Removes everything from your phone, for good.'],
  ['Contact support and Send feedback', 'Both open your own mail app.'],
];

const FAQ: [string, string][] = [
  ['Do I need an account?', "No. There's no sign-in."],
  ['Does it work offline?', 'Yes. Everything runs on your phone.'],
  ['Is the reading a diagnosis or a prediction?', "No. It's a first reading from your answers. Keep what feels true and challenge the rest."],
  ['Can I change an answer?', 'Yes. Your later answers and the missions you try keep refining the picture.'],
  ["Why can't I swipe more careers today?", 'Based keeps five yes or maybe answers a day. A no is always free. Come back tomorrow, or use Blissed.'],
  ['Why is my list of favourites full?', 'Based keeps 15 favourite careers at a time. Remove one in Careers to make room, or use Blissed, which keeps 30.'],
  ['What happens to my saved things when my free months end?', 'They stay on your phone. The app goes back to Based, the free plan.'],
  ['I changed phone. Where are my answers?', 'They live only on the phone where you entered them. Use Save my Profile on the old phone, then Bring a Profile back on the new one.'],
];

const Phone: React.FC<{ shot: Shot; onZoom: (s: Shot) => void; eager?: boolean }> = ({ shot, onZoom, eager }) => (
  <button
    type="button"
    className={`pbm-phone pbm-phone--${shot.os}${shot.h < 1200 ? ' pbm-phone--crop' : ''}`}
    onClick={() => onZoom(shot)}
    aria-label={`View larger: ${shot.alt}`}
  >
    <img
      src={`${IMG}${shot.file}.webp`}
      width={shot.w}
      height={shot.h}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  </button>
);

const PBManual: React.FC = () => {
  usePageSeo({
    title: "PurposeBased | Users' Manual",
    description:
      'How to use PurposeBased: your first minutes, the five tabs, careers, missions, codes for students, and how your answers stay on your phone.',
    canonical: MANUAL_URL,
    robots: 'noindex,follow',
  });

  const [active, setActive] = useState('short');
  const [zoom, setZoom] = useState<Shot | null>(null);
  // 'top': the contents sit in the page. 'fixed': pinned while the manual is being read.
  // 'end': hidden once the footer arrives. The PurposeBased shell clips sideways overflow,
  // which stops position: sticky from working, so the pinning is done here.
  const [pin, setPin] = useState<'top' | 'fixed' | 'end'>('top');
  const slotRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const slot = slotRef.current;
      const layout = layoutRef.current;
      if (!slot || !layout) return;
      const wide = window.matchMedia('(min-width: 1024px)').matches;
      const start = wide ? layout.getBoundingClientRect().top - 96 : slot.getBoundingClientRect().top;
      const room = layout.getBoundingClientRect().bottom - (wide ? 560 : 140);
      setPin(start > 0 ? 'top' : room > 0 ? 'fixed' : 'end');
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Highlights the section being read in both contents lists.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!('IntersectionObserver' in window) || !els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Keeps the active chip in view in the phone contents bar.
  useEffect(() => {
    const chip = document.querySelector<HTMLElement>(`.pbm-bar a[data-id="${active}"]`);
    const bar = chip?.parentElement;
    if (chip && bar) bar.scrollTo({ left: chip.offsetLeft - 16, behavior: 'smooth' });
  }, [active]);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoom]);

  const toc = (cls: string) =>
    SECTIONS.map((s, i) => (
      <a
        key={s.id}
        href={`#${s.id}`}
        data-id={s.id}
        className={`${cls}${active === s.id ? ' is-active' : ''}`}
        aria-current={active === s.id ? 'true' : undefined}
      >
        <span className="pbm-toc-n">{i + 1}</span>
        {s.label}
      </a>
    ));

  return (
    <div className="pbm">
      {/* ============ HERO ============ */}
      <header className="pbm-hero">
        <p className="pbm-eyebrow">Users' manual</p>
        <h1 className="pbm-h1">
          Find what you're good at. <em>Then try it for real.</em>
        </h1>
        <p className="pbm-lead">
          <span translate="no">PurposeBased</span> helps you find what you're good at, see which directions fit you, and try them in small, real
          steps. A few minutes a day is enough, and everything you enter stays on your phone.
        </p>
        <ul className="pbm-facts">
          <li>
            <strong>3 minutes</strong> to your first reading
          </li>
          <li>
            <strong>200+</strong> careers to explore
          </li>
          <li>
            <strong>No account</strong> and no sign-in
          </li>
        </ul>
        <p className="pbm-note">
          You don't need to read this in order. Every part stands on its own. Tap any screen to see it larger.
        </p>
      </header>

      {/* ============ CONTENTS: phone bar ============ */}
      <div className="pbm-bar-slot" ref={slotRef}>
        <nav className="pbm-bar" data-pin={pin} aria-label="Contents">
          {toc('pbm-chip')}
        </nav>
      </div>

      <div className="pbm-layout" ref={layoutRef}>
        {/* ============ CONTENTS: wide screens ============ */}
        <div className="pbm-side-slot">
          <nav className="pbm-side" data-pin={pin} aria-label="Contents">
            <p className="pbm-side-title">Contents</p>
            {toc('pbm-side-link')}
            <p className="pbm-slogan">Align, polish, shine</p>
          </nav>
        </div>

        <div className="pbm-main">
          {/* ---------- 1. The short version ---------- */}
          <section id="short" className="pbm-sec">
            <p className="pbm-kicker">1 · The short version</p>
            <h2 className="pbm-h2">What the app does for you</h2>
            <ol className="pbm-does">
              {DOES.map(([t, d], i) => (
                <li key={t}>
                  <span className="pbm-does-n">{i + 1}</span>
                  <div>
                    <h3>{brandNode(t)}</h3>
                    <p>{brandNode(d)}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h3 className="pbm-h3">Two plans</h3>
            <div className="pbm-plans">
              <div className="pbm-plan">
                <p className="pbm-plan-tag">Free</p>
                <h4><span translate="no">Based</span></h4>
                <p>Enough to start and to find your first directions.</p>
              </div>
              <div className="pbm-plan pbm-plan--gold">
                <p className="pbm-plan-tag">The full app</p>
                <h4><span translate="no">Blissed</span></h4>
                <p>
                  No waiting between cards, no daily limit on career swipes, several missions at a time, the full list
                  of suggestions, fit numbers and your deeper Profile.
                </p>
              </div>
            </div>
            <p className="pbm-small"><span translate="no">PurposeBased</span> is for people 16 and over.</p>
          </section>

          {/* ---------- 2. First minutes ---------- */}
          <section id="first" className="pbm-sec">
            <p className="pbm-kicker">2 · Getting started</p>
            <h2 className="pbm-h2">Your first three minutes</h2>
            <p className="pbm-p">
              Your first visit takes about three minutes and ends with a first reading of you. There's no account and
              no sign-in.
            </p>

            <ol className="pbm-steps">
              <li className="pbm-step pbm-step--text">
                <span className="pbm-step-n">1</span>
                <div className="pbm-step-body">
                  <h3>Open the app</h3>
                  <p>A short welcome shows how it works. You can skip it.</p>
                </div>
              </li>
              <li className="pbm-step">
                <span className="pbm-step-n">2</span>
                <div className="pbm-step-body">
                  <h3>Answer six short questions</h3>
                  <p>There are no right answers. Tap what feels closest.</p>
                </div>
                <div className="pbm-step-shots">
                  <Phone shot={S.questions} onZoom={setZoom} />
                </div>
              </li>
              <li className="pbm-step">
                <span className="pbm-step-n">3</span>
                <div className="pbm-step-body">
                  <h3>Add your birth date</h3>
                  <p>
                    It adds a personal layer to your first reading and stays on your phone. Place and time of birth are
                    optional.
                  </p>
                </div>
                <div className="pbm-step-shots">
                  <Phone shot={S.birth} onZoom={setZoom} />
                </div>
              </li>
              <li className="pbm-step">
                <span className="pbm-step-n">4</span>
                <div className="pbm-step-body">
                  <h3>Read your first reading</h3>
                  <p>
                    For each point, tell the app if it sounds like you: <b>Yes</b>, <b>Partly</b> or <b>Not really</b>.
                    A first reading is a start, not a verdict. Your later answers sharpen it.
                  </p>
                </div>
                <div className="pbm-step-shots pbm-step-shots--two">
                  <Phone shot={S.reading} onZoom={setZoom} />
                  <Phone shot={S.sounds} onZoom={setZoom} />
                </div>
              </li>
              <li className="pbm-step">
                <span className="pbm-step-n">5</span>
                <div className="pbm-step-body">
                  <h3>Swipe through Ideas to explore</h3>
                  <p>
                    Each career shows a fit in percent and how sure the app is so far. A yes means curious, not
                    qualified. A yes or a maybe keeps the career in your favourite careers. A no sets it aside, and a
                    no is always free.
                  </p>
                </div>
                <div className="pbm-step-shots pbm-step-shots--two">
                  <Phone shot={S.ideas} onZoom={setZoom} />
                  <Phone shot={S.fit} onZoom={setZoom} />
                </div>
              </li>
            </ol>

            <div className="pbm-call">
              <p className="pbm-call-t">Good to know</p>
              <p>
                On <span translate="no">Based</span> you can keep five yes or maybe answers a day, and 15 favourite careers at a time. <span translate="no">Blissed</span> has
                no daily limit and keeps 30.
              </p>
            </div>
            <div className="pbm-call pbm-call--tip">
              <p className="pbm-call-t">Tip</p>
              <p>
                Don't try to do it all on day one. Each card is a few minutes. Come back tomorrow and the picture gets
                clearer.
              </p>
            </div>
          </section>

          {/* ---------- 3. The five tabs ---------- */}
          <section id="tabs" className="pbm-sec">
            <p className="pbm-kicker">3 · Finding your way around</p>
            <h2 className="pbm-h2">Five tabs, one journey</h2>
            <p className="pbm-p">
              Five tabs sit along the bottom of the app. A short tour shows each one the first time, and you can take
              it again any time from Settings.
            </p>
            <div className="pbm-tabs">
              {TABS.map((t, i) => (
                <article key={t.name} className="pbm-tab">
                  <div className="pbm-tab-shot">
                    <Phone shot={t.shot} onZoom={setZoom} />
                  </div>
                  <div className="pbm-tab-text">
                    <p className="pbm-tab-n">Tab {i + 1} of 5</p>
                    <h3>{t.name}</h3>
                    <p className="pbm-tab-line">{brandNode(t.line)}</p>
                    <p>{brandNode(t.text)}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ---------- 4. What you'll use most ---------- */}
          <section id="tools" className="pbm-sec">
            <p className="pbm-kicker">4 · Inside the app</p>
            <h2 className="pbm-h2">What you'll use most</h2>

            <div className="pbm-feats">
              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Cards</h3>
                  <p>
                    A card is a few minutes of short questions on one topic, such as your strengths. Finishing cards is
                    what fills in your Profile.
                  </p>
                  <p>
                    Your first cards open one after the other. After that, a short wait comes before the next one.
                    <span translate="no">Blissed</span> opens it right away.
                  </p>
                </div>
                <div className="pbm-feat-shots">
                  <Phone shot={S.card} onZoom={setZoom} />
                </div>
              </article>

              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Career Match</h3>
                  <p>
                    A swipe-style way through a library of more than 200 careers, one at a time. Yes, maybe or no.
                    Career Match opens after you've finished four cards.
                  </p>
                  <p>
                    Open any career to see what it earns, a normal day, the ups and downs, how well it fits you and a
                    first step. The earnings figures are estimates, made to help you compare.
                  </p>
                </div>
                <div className="pbm-feat-shots pbm-feat-shots--three">
                  <Phone shot={S.careers} onZoom={setZoom} />
                  <Phone shot={S.career} onZoom={setZoom} />
                  <Phone shot={S.careerSteps} onZoom={setZoom} />
                </div>
              </article>

              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Missions</h3>
                  <p>
                    Each mission is a small, real task: try something, read about an area, watch someone do the work,
                    talk to a person who does it, explore, or go and experience it.
                  </p>
                  <p>
                    You choose a day, and the app can remind you. Afterwards you note how it felt, which is the
                    evidence that matters. <span translate="no">Based</span> runs one mission at a time. <span translate="no">Blissed</span> runs several, and you can write
                    your own.
                  </p>
                </div>
                <div className="pbm-feat-shots pbm-feat-shots--two">
                  <Phone shot={S.plan} onZoom={setZoom} />
                  <Phone shot={S.checkin} onZoom={setZoom} />
                </div>
              </article>

              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Your daily rhythm</h3>
                  <p>
                    One journal question a day, a daily purpose card where you drag a lantern up the slope, and once a
                    week a short check: "How close to your purpose have you felt this week?"
                  </p>
                  <p>Your answers build your own history. The journal is saved on your phone only.</p>
                </div>
                <div className="pbm-feat-shots">
                  <Phone shot={S.journal} onZoom={setZoom} />
                </div>
              </article>

              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Points and levels</h3>
                  <p>You only get points for things that move you forward.</p>
                  <ul className="pbm-points">
                    <li>
                      <b>+5</b> Open the app each day
                    </li>
                    <li>
                      <b>+10</b> Start a mission
                    </li>
                    <li>
                      <b>+15</b> A journal entry of fifteen words or more, for your first two each day
                    </li>
                    <li>
                      <b>+50</b> Finish a card
                    </li>
                    <li>
                      <b>+60</b> Finish a mission
                    </li>
                  </ul>
                  <p>Points move you up levels. At level 3 you can skip one wait between cards, once.</p>
                </div>
                <div className="pbm-feat-shots">
                  <Phone shot={S.points} onZoom={setZoom} />
                </div>
              </article>

              <article className="pbm-feat">
                <div className="pbm-feat-text">
                  <h3>Search</h3>
                  <p>
                    The search box finds careers, your own results, cards, lessons, missions, your journal and the
                    settings. It looks only at what's already in the app.
                  </p>
                </div>
                <div className="pbm-feat-shots">
                  <Phone shot={S.search} onZoom={setZoom} />
                </div>
              </article>
            </div>

            <div className="pbm-duo">
              <div className="pbm-mini">
                <h3>Add what you've lived</h3>
                <p>
                  In You, add a job, a degree or a hobby. What you've done says more than any quiz, and it improves
                  your matches.
                </p>
              </div>
              <div className="pbm-mini">
                <h3>Share, if you want to</h3>
                <p>You can turn a result into a picture and share it. Nothing is shared unless you choose to.</p>
              </div>
            </div>
          </section>

          {/* ---------- 5. Students and codes ---------- */}
          <section id="students" className="pbm-sec">
            <p className="pbm-kicker">5 · Codes and lower prices</p>
            <h2 className="pbm-h2">Students, codes and discounts</h2>

            <div className="pbm-student">
              <p className="pbm-student-tag">For students</p>
              <p className="pbm-student-line">
                Our student code gives every student two months of the full app for free.
              </p>
              <p className="pbm-student-sub">When your code arrives, here's how to enter it.</p>
              <ol className="pbm-code-steps">
                <li>
                  <span>1</span>
                  <p>
                    Open <b>Settings</b>, the gear at the top of the app, then <b>Promos and codes</b>.
                  </p>
                </li>
                <li>
                  <span>2</span>
                  <p>
                    Tap <b>Redeem my code</b>.
                  </p>
                </li>
                <li>
                  <span>3</span>
                  <p>Type or paste the code exactly as you got it.</p>
                </li>
              </ol>
              <Phone shot={S.promos} onZoom={setZoom} />
              <p className="pbm-student-foot">
                On iPhone, Apple opens its own sheet where you type the code, and shows you what you're getting before
                you confirm. On Android, you enter the code inside the app. If the code isn't recognized, check the
                spelling first.
              </p>
            </div>

            <div className="pbm-offers">
              <div className="pbm-offer">
                <h3>50% off <span translate="no">Blissed</span></h3>
                <p>For students, seniors (65 and over) and registered unemployed people.</p>
                <ol>
                  <li>
                    Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with a student card, proof of age
                    or your unemployment registration. Cover anything we don't need, such as ID numbers.
                  </li>
                  <li>We check it and email you a code.</li>
                  <li>You redeem it the same way as above.</li>
                </ol>
                <p className="pbm-small">We delete your email on request.</p>
              </div>
              <div className="pbm-offer">
                <h3>Our scholarship</h3>
                <p>
                  If the price is out of reach, write to us about your situation. We give 500 free subscriptions a
                  month, two months each. It ends on its own, and nothing is charged.
                </p>
              </div>
              <div className="pbm-offer">
                <h3>Launch offer</h3>
                <p>
                  New subscribers get a discount on the first months of the monthly plan. No code is needed. The store
                  shows the exact price and length before you confirm.
                </p>
              </div>
              <div className="pbm-offer">
                <h3>Prices, and how to cancel</h3>
                <p>Every price you see comes from your store, and differs by country.</p>
                <p>
                  To manage or cancel on iPhone, open your Apple account subscriptions. On Android, open Google Play,
                  then your subscriptions. <b>Restore purchases</b> in Settings brings back a plan you already bought.
                </p>
              </div>
            </div>
          </section>

          {/* ---------- 6. Your data ---------- */}
          <section id="data" className="pbm-sec">
            <p className="pbm-kicker">6 · Privacy</p>
            <h2 className="pbm-h2">Your data stays yours</h2>
            <blockquote className="pbm-privacy">
              <p>
                <strong>Total privacy.</strong> Your answers don't leave your phone. We don't sell anything, and the
                only thing we see and keep (for 6 months) is the emails you send us, which we can delete right away if
                you ask.
              </p>
            </blockquote>
            <p className="pbm-p">The app never asks for your email, and you don't need one to use it.</p>

            <div className="pbm-call pbm-call--warn">
              <p className="pbm-call-t">Keep your Profile safe</p>
              <p>
                Your answers live only on your phone, so a lost or reset phone means they're gone unless you saved a
                copy. Use <b>Save my Profile</b> now and then, and keep the file anywhere you like. On a new phone,
                open Settings and tap <b>Bring a Profile back</b>. On iPhone, a normal phone backup also restores it.
              </p>
            </div>
            <div className="pbm-call">
              <p className="pbm-call-t">Deleting the app deletes your answers</p>
              <p>Save your Profile first if you want to keep a copy.</p>
            </div>
          </section>

          {/* ---------- 7. Settings and help ---------- */}
          <section id="settings" className="pbm-sec">
            <p className="pbm-kicker">7 · Settings and help</p>
            <h2 className="pbm-h2">Make it yours</h2>
            <p className="pbm-p">Settings is the gear at the top of the app. Here's what you can change.</p>
            <div className="pbm-set">
              <dl className="pbm-set-list">
                {SETTINGS.map(([t, d]) => (
                  <div key={t}>
                    <dt>{brandNode(t)}</dt>
                    <dd>{brandNode(d)}</dd>
                  </div>
                ))}
              </dl>
              <div className="pbm-set-shot">
                <Phone shot={S.settings} onZoom={setZoom} />
              </div>
            </div>

            <div className="pbm-contact">
              <h3>A person answers</h3>
              <p>
                Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and a person will answer, usually
                within two working days. Please never send card numbers or passwords. Send feedback in Settings opens
                your own mail app, so you can see exactly what is sent.
              </p>
            </div>
          </section>

          {/* ---------- 8. Questions ---------- */}
          <section id="questions" className="pbm-sec">
            <p className="pbm-kicker">8 · Common questions</p>
            <h2 className="pbm-h2">Quick answers</h2>
            <div className="pbm-faq">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{brandNode(q)}</summary>
                  <p>{brandNode(a)}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ---------- Closing ---------- */}
          <section className="pbm-close">
            <p className="pbm-close-line">Today might be the day you discover your purpose.</p>
            <StoreButtons className="pbm-close-stores" />
            <p className="pbm-small">
              Pictures on this page are real screens from the iPhone and Android apps. The two look and work the same,
              apart from the points noted above.
            </p>
          </section>
        </div>
      </div>

      {/* ============ Larger view of a screen ============ */}
      {zoom && (
        <div className="pbm-zoom" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
          <img src={`${IMG}${zoom.file}.webp`} width={zoom.w} height={zoom.h} alt={zoom.alt} />
          <button type="button" className="pbm-zoom-x" autoFocus onClick={() => setZoom(null)}>
            Close
          </button>
        </div>
      )}

      {/* href + precedence: React hoists this into <head>, so the prerendered
          HTML styles the page before its markup paints (no unstyled first frame). */}
      <style href="pb-manual" precedence="pb">{`
        .pbm {
          --navy: #0A1628;
          --gold: #C4A85A;
          --light: #B85C2A;
          --ink: #e6edf6;
          --text: #c9d6e6;
          --muted: #9db0c6;
          --card: rgba(255,255,255,0.045);
          --line: rgba(196,168,90,0.22);
          --serif: 'Cormorant', 'Cormorant Fallback', Georgia, 'Times New Roman', serif;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          color: var(--text);
          font-size: 16px;
          line-height: 1.6;
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 20px 72px;
        }
        .pbm *, .pbm *::before, .pbm *::after { box-sizing: border-box; }
        .pbm p { margin: 0 0 12px; }
        .pbm a { color: var(--gold); text-underline-offset: 3px; }
        .pbm b, .pbm strong { color: var(--ink); font-weight: 600; }
        .pbm :focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; border-radius: 6px; }

        /* ---------- hero ---------- */
        .pbm-hero { padding: 28px 0 22px; max-width: 760px; }
        .pbm-eyebrow, .pbm-kicker {
          font-size: 12px; letter-spacing: 2.4px; text-transform: uppercase;
          color: var(--gold); margin: 0 0 10px;
        }
        .pbm-h1 {
          font-family: var(--serif); font-weight: 500; color: #f3e9d6;
          font-size: clamp(38px, 9.4vw, 68px); line-height: 1.02; letter-spacing: -0.3px; margin: 0 0 18px;
        }
        .pbm-h1 em { color: var(--gold); font-style: italic; }
        .pbm-lead { font-size: clamp(17px, 2.2vw, 20px); line-height: 1.55; color: var(--ink); }
        .pbm-facts {
          list-style: none; padding: 0; margin: 20px 0 16px;
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
        }
        .pbm-facts li {
          border: 1px solid var(--line); border-radius: 14px; padding: 12px 10px;
          font-size: 13px; line-height: 1.35; color: var(--muted); background: var(--card);
        }
        .pbm-facts strong {
          display: block; font-family: var(--serif); font-size: 23px; line-height: 1.1;
          color: var(--gold); font-weight: 600; margin-bottom: 3px;
        }
        .pbm-note { font-size: 14px; color: var(--muted); }

        /* ---------- contents: phone bar ---------- */
        .pbm-bar-slot { height: 62px; margin: 0 -20px 8px; }
        .pbm-bar {
          z-index: 15; height: 62px;
          display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
          padding: 10px 20px;
          background: rgba(10,22,40,0.9);
          -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
          border-top: 1px solid var(--line); border-bottom: 1px solid var(--line);
        }
        .pbm-bar::-webkit-scrollbar { display: none; }
        .pbm-bar[data-pin="fixed"], .pbm-bar[data-pin="end"] { position: fixed; top: 0; left: 0; right: 0; }
        .pbm-bar[data-pin="end"] { visibility: hidden; }
        .pbm-chip {
          flex: none; display: inline-flex; align-items: center; gap: 7px;
          min-height: 40px; padding: 0 14px 0 8px; border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04);
          color: var(--text) !important; font-size: 14px; text-decoration: none; white-space: nowrap;
        }
        .pbm-toc-n {
          display: inline-grid; place-items: center; width: 24px; height: 24px; border-radius: 50%;
          font-size: 12px; font-weight: 600; color: var(--gold); border: 1px solid var(--line);
        }
        .pbm-chip.is-active { background: var(--gold); border-color: var(--gold); color: var(--navy) !important; font-weight: 600; }
        .pbm-chip.is-active .pbm-toc-n { color: var(--navy); border-color: rgba(10,22,40,0.4); }
        .pbm-side-slot { display: none; }

        /* ---------- sections ---------- */
        .pbm-sec { padding: 34px 0 10px; scroll-margin-top: 62px; }
        .pbm-h2 {
          font-family: var(--serif); font-weight: 500; color: #f3e9d6;
          font-size: clamp(31px, 6.4vw, 46px); line-height: 1.08; margin: 0 0 14px;
        }
        .pbm-h3 { font-family: var(--serif); font-weight: 600; color: #f3e9d6; font-size: 25px; margin: 28px 0 12px; }
        .pbm-p { max-width: 640px; }
        .pbm-small { font-size: 13.5px; color: var(--muted); }

        /* what it does */
        .pbm-does { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 10px; }
        .pbm-does li {
          display: grid; grid-template-columns: 44px 1fr; gap: 12px; align-items: start;
          background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 14px;
        }
        .pbm-does-n {
          font-family: var(--serif); font-size: 40px; line-height: 0.9; color: var(--gold); text-align: center; font-style: italic;
        }
        .pbm-does h3 { margin: 0 0 2px; font-size: 16.5px; color: var(--ink); font-weight: 600; }
        .pbm-does p { margin: 0; font-size: 15px; }

        .pbm-plans { display: grid; gap: 10px; margin-bottom: 14px; }
        .pbm-plan { border-radius: 18px; padding: 18px; background: var(--card); border: 1px solid rgba(255,255,255,0.1); }
        .pbm-plan--gold { border-color: var(--gold); background: linear-gradient(160deg, rgba(196,168,90,0.16), rgba(196,168,90,0.03)); }
        .pbm-plan-tag { font-size: 11.5px; letter-spacing: 2px; text-transform: uppercase; color: var(--muted); margin: 0 0 2px !important; }
        .pbm-plan--gold .pbm-plan-tag { color: var(--gold); }
        .pbm-plan h4 { font-family: var(--serif); font-size: 32px; line-height: 1.1; font-weight: 600; color: #f3e9d6; margin: 0 0 6px; }
        .pbm-plan p:last-child { margin: 0; font-size: 15px; }

        /* phone screens */
        .pbm-phone {
          display: block; width: 100%; padding: 0; margin: 0; cursor: zoom-in;
          background: #0b1422; border: 3px solid #23314a; border-radius: 22px; overflow: hidden;
          box-shadow: 0 14px 34px rgba(0,0,0,0.45); line-height: 0;
        }
        .pbm-phone--ios { border-radius: 13% / 6%; }
        .pbm-phone--crop { border-radius: 14px; }
        .pbm-phone img { display: block; width: 100%; height: auto; }

        /* steps */
        .pbm-steps { list-style: none; margin: 20px 0 18px; padding: 0; display: grid; gap: 12px; }
        .pbm-step {
          position: relative; display: grid; grid-template-columns: 1fr; gap: 14px;
          background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px;
          padding: 18px 16px 18px 62px;
        }
        .pbm-step-n {
          position: absolute; left: 14px; top: 16px; width: 36px; height: 36px; border-radius: 50%;
          display: grid; place-items: center; background: var(--light); color: #fff;
          font-weight: 700; font-size: 16px;
        }
        .pbm-step h3 { font-family: var(--serif); font-weight: 600; font-size: 24px; line-height: 1.15; color: #f3e9d6; margin: 2px 0 6px; }
        .pbm-step-body p { margin: 0; font-size: 15.5px; }
        .pbm-step-shots { display: grid; grid-template-columns: minmax(0, 190px); gap: 12px; margin-left: -46px; justify-content: center; }
        .pbm-step-shots--two { grid-template-columns: repeat(2, minmax(0, 190px)); align-items: start; }

        /* callouts */
        .pbm-call {
          border-left: 3px solid var(--gold); background: rgba(196,168,90,0.08);
          border-radius: 4px 14px 14px 4px; padding: 14px 16px; margin: 12px 0; max-width: 720px;
        }
        .pbm-call p { margin: 0; font-size: 15.5px; }
        .pbm-call-t { font-size: 12px !important; letter-spacing: 2px; text-transform: uppercase; color: var(--gold); margin-bottom: 4px !important; font-weight: 600; }
        .pbm-call--tip { border-left-color: #7fd8cf; background: rgba(127,216,207,0.07); }
        .pbm-call--tip .pbm-call-t { color: #7fd8cf; }
        .pbm-call--warn { border-left-color: var(--light); background: rgba(184,92,42,0.14); }
        .pbm-call--warn .pbm-call-t { color: #f0a070; }

        /* tabs */
        .pbm-tabs { display: grid; gap: 12px; margin-top: 20px; }
        .pbm-tab {
          display: grid; grid-template-columns: 124px 1fr; gap: 16px; align-items: center;
          background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 14px;
        }
        .pbm-tab-n { font-size: 11.5px; letter-spacing: 1.8px; text-transform: uppercase; color: var(--muted); margin: 0 0 2px !important; }
        .pbm-tab h3 { font-family: var(--serif); font-size: 32px; line-height: 1.05; font-weight: 600; color: #f3e9d6; margin: 0 0 4px; }
        .pbm-tab-line { color: var(--gold); font-size: 15px; line-height: 1.35; margin-bottom: 8px !important; }
        .pbm-tab-text p:last-child { margin: 0; font-size: 15px; line-height: 1.5; }

        /* features */
        .pbm-feats { display: grid; gap: 14px; margin-top: 18px; }
        .pbm-feat { background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 18px 16px; display: grid; gap: 16px; }
        .pbm-feat h3, .pbm-mini h3, .pbm-offer h3, .pbm-contact h3 {
          font-family: var(--serif); font-weight: 600; font-size: 26px; line-height: 1.15; color: #f3e9d6; margin: 0 0 8px;
        }
        .pbm-feat-text p { font-size: 15.5px; }
        .pbm-feat-text p:last-child { margin: 0; }
        .pbm-feat-shots { display: grid; grid-template-columns: minmax(0, 190px); gap: 12px; justify-content: center; align-items: start; }
        .pbm-feat-shots--two { grid-template-columns: repeat(2, minmax(0, 190px)); }
        .pbm-feat-shots--three { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
        .pbm-points { list-style: none; padding: 0; margin: 4px 0 12px; display: grid; gap: 6px; }
        .pbm-points li { display: grid; grid-template-columns: 48px 1fr; gap: 10px; align-items: baseline; font-size: 15px; }
        .pbm-points b { color: var(--gold); font-family: var(--serif); font-size: 21px; text-align: right; }
        .pbm-duo { display: grid; gap: 12px; margin-top: 14px; }
        .pbm-mini { border: 1px dashed var(--line); border-radius: 18px; padding: 16px; }
        .pbm-mini p { margin: 0; font-size: 15.5px; }

        /* students */
        .pbm-student {
          border: 1px solid var(--gold); border-radius: 22px; padding: 20px 16px; margin: 18px 0 14px;
          background: linear-gradient(165deg, rgba(196,168,90,0.18), rgba(196,168,90,0.03) 60%);
        }
        .pbm-student-tag { font-size: 12px; letter-spacing: 2.2px; text-transform: uppercase; color: var(--gold); font-weight: 600; margin-bottom: 8px !important; }
        .pbm-student-line { font-family: var(--serif); font-size: clamp(26px, 5.6vw, 36px); line-height: 1.12; color: #f3e9d6; margin-bottom: 12px !important; }
        .pbm-student-sub { color: var(--ink); font-weight: 600; }
        .pbm-code-steps { list-style: none; padding: 0; margin: 12px 0 16px; display: grid; gap: 8px; }
        .pbm-code-steps li {
          display: grid; grid-template-columns: 32px 1fr; gap: 12px; align-items: center;
          background: rgba(10,22,40,0.55); border-radius: 14px; padding: 10px 12px;
        }
        .pbm-code-steps span { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: var(--gold); color: var(--navy); font-weight: 700; font-size: 14px; }
        .pbm-code-steps p { margin: 0; font-size: 15.5px; }
        .pbm-student .pbm-phone { max-width: 460px; }
        .pbm-student-foot { font-size: 14.5px; margin: 14px 0 0 !important; }
        .pbm-offers { display: grid; gap: 12px; }
        .pbm-offer { background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 18px 16px; }
        .pbm-offer p, .pbm-offer li { font-size: 15.5px; }
        .pbm-offer p:last-child { margin-bottom: 0; }
        .pbm-offer ol { margin: 0 0 10px; padding-left: 22px; display: grid; gap: 6px; list-style: decimal; }
        .pbm-offer li::marker { color: var(--gold); font-weight: 600; }
        .pbm-offer a { word-break: break-word; }

        /* privacy */
        .pbm-privacy {
          margin: 6px 0 16px; padding: 22px 18px; border-radius: 22px;
          background: #f3ecdc; border: 1px solid var(--gold);
        }
        .pbm-privacy p { margin: 0; font-family: var(--serif); font-size: clamp(21px, 4.6vw, 27px); line-height: 1.3; color: #1b2a41; }
        .pbm-privacy strong { color: #0A1628; font-weight: 700; }

        /* settings */
        .pbm-set { display: grid; gap: 18px; margin-top: 14px; }
        .pbm-set-list { margin: 0; display: grid; gap: 0; border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; background: var(--card); overflow: hidden; }
        .pbm-set-list > div { padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.07); }
        .pbm-set-list > div:last-child { border-bottom: 0; }
        .pbm-set-list dt { color: var(--ink); font-weight: 600; font-size: 15.5px; }
        .pbm-set-list dd { margin: 2px 0 0; font-size: 14.5px; color: var(--muted); line-height: 1.45; }
        .pbm-set-shot { max-width: 210px; margin: 0 auto; width: 100%; }
        .pbm-contact { margin-top: 18px; border: 1px solid var(--line); border-radius: 18px; padding: 18px 16px; }
        .pbm-contact p { margin: 0; font-size: 15.5px; }
        .pbm-contact a { word-break: break-word; }

        /* questions */
        .pbm-faq { display: grid; gap: 8px; margin-top: 12px; max-width: 760px; }
        .pbm-faq details { background: var(--card); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; }
        .pbm-faq summary {
          cursor: pointer; list-style: none; padding: 15px 44px 15px 16px; position: relative;
          color: var(--ink); font-weight: 600; font-size: 16px; line-height: 1.35;
        }
        .pbm-faq summary::-webkit-details-marker { display: none; }
        .pbm-faq summary::after {
          content: '+'; position: absolute; right: 16px; top: 50%; transform: translateY(-50%);
          color: var(--gold); font-size: 24px; font-weight: 400; line-height: 1;
        }
        .pbm-faq details[open] summary::after { content: '\\2212'; }
        .pbm-faq details p { padding: 0 16px 16px; margin: 0; font-size: 15.5px; }

        /* closing */
        .pbm-close { text-align: center; padding: 56px 0 8px; }
        .pbm-close-line { font-family: var(--serif); font-style: italic; font-size: clamp(28px, 6vw, 44px); line-height: 1.15; color: #f3e9d6; margin: 0 auto 22px !important; max-width: 620px; }
        .pbm-close-stores { justify-content: center; margin-bottom: 22px; }
        .pbm-close .pbm-small { max-width: 480px; margin: 0 auto; }

        /* larger view */
        .pbm-zoom {
          position: fixed; inset: 0; z-index: 60; background: rgba(5,10,20,0.92);
          display: grid; place-items: center; padding: 16px 16px 72px; cursor: zoom-out;
        }
        .pbm-zoom img { max-width: 100%; max-height: 100%; width: auto; height: auto; border-radius: 18px; object-fit: contain; }
        .pbm-zoom-x {
          position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
          min-height: 44px; padding: 0 26px; border-radius: 999px; border: 1px solid var(--gold);
          background: var(--navy); color: var(--gold); font: inherit; font-weight: 600; cursor: pointer;
        }

        /* ---------- tablets ---------- */
        @media (min-width: 640px) {
          .pbm { padding: 0 32px 96px; }
          .pbm-bar-slot { margin: 0 -32px 8px; }
          .pbm-bar { padding: 10px 32px; }
          .pbm-does li:last-child:nth-child(odd) { grid-column: 1 / -1; }
          .pbm-does { grid-template-columns: 1fr 1fr; }
          .pbm-plans, .pbm-duo, .pbm-offers { grid-template-columns: 1fr 1fr; }
          .pbm-step { grid-template-columns: 1fr auto; align-items: start; padding: 22px 22px 22px 74px; }
          .pbm-step-n { left: 20px; top: 22px; }
          .pbm-step-shots { margin-left: 0; grid-template-columns: 170px; }
          .pbm-step-shots--two { grid-template-columns: 170px 170px; }
          .pbm-tab { grid-template-columns: 210px 1fr; gap: 30px; padding: 22px 26px; }
          .pbm-tab:nth-child(even) { grid-template-columns: 1fr 210px; }
          .pbm-tab:nth-child(even) .pbm-tab-shot { order: 2; }
          .pbm-tab h3 { font-size: 42px; }
          .pbm-tab-line { font-size: 17px; }
          .pbm-tab-text p:last-child { font-size: 16px; }
          .pbm-feat { grid-template-columns: 1fr auto; align-items: center; padding: 24px; gap: 26px; }
          .pbm-feat-shots { grid-template-columns: 180px; }
          .pbm-feat-shots--two { grid-template-columns: 160px 160px; }
          .pbm-feat-shots--three { grid-template-columns: repeat(3, 130px); }
          .pbm-set { grid-template-columns: 1fr 220px; align-items: start; }
          .pbm-student { padding: 28px; }
        }

        /* ---------- wide screens: contents list at the side ---------- */
        @media (min-width: 1024px) {
          .pbm-bar-slot { display: none; }
          .pbm-hero { padding-top: 48px; }
          .pbm-layout { display: grid; grid-template-columns: 232px minmax(0, 1fr); gap: 56px; align-items: start; }
          .pbm-side-slot { display: block; padding-top: 38px; }
          .pbm-side { display: grid; gap: 2px; width: 232px; }
          .pbm-side[data-pin="fixed"], .pbm-side[data-pin="end"] { position: fixed; top: 96px; }
          .pbm-side[data-pin="end"] { visibility: hidden; }
          .pbm-side-title { font-size: 12px; letter-spacing: 2.4px; text-transform: uppercase; color: var(--muted); margin-bottom: 8px !important; }
          .pbm-side-link {
            display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 10px;
            color: var(--text) !important; text-decoration: none; font-size: 15px; border-left: 2px solid transparent;
          }
          .pbm-side-link:hover { background: rgba(255,255,255,0.05); }
          .pbm-side-link.is-active { color: var(--gold) !important; background: rgba(196,168,90,0.1); border-left-color: var(--gold); font-weight: 600; }
          .pbm-slogan { font-family: var(--serif); font-style: italic; font-size: 21px; color: var(--gold); margin: 22px 0 0 10px !important; }
          .pbm-sec { scroll-margin-top: 90px; padding-top: 44px; }
          .pbm-feat-shots--three { grid-template-columns: repeat(3, 150px); }
          .pbm-feat-shots--two { grid-template-columns: 170px 170px; }
        }

        @media (prefers-reduced-motion: no-preference) {
          html:has(.pbm) { scroll-behavior: smooth; }
        }
      `}</style>
    </div>
  );
};

export default PBManual;
