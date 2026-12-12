import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// /purposebased/new/a and /purposebased/new/a/green: landing page prototype, version A.
// Theme: lotus and dawn. An illuminated-manuscript feel in two light looks (parchment and
// morning garden). Everything lives in this one file: copy, art (inline SVG), games, styles.
// Hidden from search (noindex). Prices are never typed here: they come from the store.

type Look = 'beige' | 'green';

// The video section stays out of the page until the film exists. Flip to true to show it.
const SHOW_VIDEO: boolean = false;

// TODO(Lui): confirm against store prices
const PRICE_HIGHEST_PER_WEEK = '€4';
// TODO(Lui): confirm against store prices
const PRICE_LOWEST_PER_WEEK = '€1.15';

// ---------- copy ----------

const LEVELS = [
  { name: 'Know thyself', body: 'Short reading questions build a picture of your talents, your values and what drives you.', reward: 'your reading', img: '/images/how-it-works/step-1-realization.webp' },
  { name: 'Explore paths', body: 'Browse careers, react to each one and see how well it fits.', reward: 'your shortlist', img: '/images/how-it-works/step-2-search.webp' },
  { name: 'Walk the path', body: 'Missions turn a direction into a small real-world test, so you try it before you commit.', reward: 'your first mission', img: '/images/how-it-works/step-3-discovery.webp' },
  { name: 'Follow your purpose', body: 'Path stages, an action plan and a weekly review keep you moving.', reward: 'your action plan', img: '/images/how-it-works/step-4-conquest.webp' },
  { name: 'Build a legacy', body: 'Work done with excellence outlives the person who did it.', reward: 'your legacy', img: '/images/how-it-works/step-5-tend.webp' },
];

const MASLOW = ['Physiological', 'Safety', 'Belonging', 'Esteem', 'Self-actualisation'];

const PILLARS = [
  { name: 'Depth', body: 'Short reading questions build a picture of who you are, not a one-size answer.' },
  { name: 'Direction', body: 'Career directions that grow out of your own answers.' },
  { name: 'Practice', body: 'Missions turn ideas into small real-world tests you can act on.' },
];

// The two plans, with the same feature lists as the live page.
const BASED = ['Reading questions', 'Card summaries', 'Browse careers', 'Pay ladder', '5 reactions a day', 'One-line head start', 'Lessons and quizzes', 'One active mission', 'Journal', 'Share cards', 'Reminders'];
const BLISSED = ['Deeper profile', 'Top five directions', 'Fit numbers', 'Edit your criteria', 'Day-to-day check', 'Path stages and action plan', 'Full “what we learned”', 'Weekly review', 'No waiting between cards', 'Several missions', 'Unlimited reactions with the ruled-out list', 'Head start in detail'];

const STORY = [
  'At school they said you could be anything.',
  'So you tried a bit of everything.',
  'A degree. A job. Another job. A course on the side.',
  'You were good at all of it. None of it felt like yours.',
  'Then someone asks what you actually want to do, and you’ve got no answer.',
  'That silence is where this starts.',
];

const PYRAMID = ['Talent', 'Focus', 'Excellence', 'Purpose', 'Fulfilment'];

type Q = { q: string; options: string[]; answer: number; note: string };

const QUIZ: Q[] = [
  {
    q: 'Two words were carved at the entrance of the temple of Apollo at Delphi. Which ones?',
    options: ['Seize the day', 'Know thyself', 'Fortune favours the bold', 'Remember death'],
    answer: 1,
    note: 'Know thyself. For more than two thousand years, the first instruction for a good life has been the same one.',
  },
  {
    q: 'Who wrote: “He who has a why to live for can bear almost any how”?',
    options: ['Seneca', 'Viktor Frankl', 'Nietzsche', 'Marcus Aurelius'],
    answer: 2,
    note: 'Nietzsche wrote it. Viktor Frankl made it famous, after seeing who held on in the camps: the people with a reason.',
  },
  {
    q: 'Finish the line: “The two most important days in your life are the day you’re born and...”',
    options: ['the day you fall in love', 'the day you find out why', 'the day you leave home', 'the day you retire'],
    answer: 1,
    note: 'The day you find out why. Usually credited to Mark Twain. PurposeBased is built for the second day.',
  },
  {
    q: '“We are what we repeatedly do. Excellence, then, is not an act, but a habit.” Who wrote it?',
    options: ['Aristotle', 'Will Durant', 'Benjamin Franklin', 'Confucius'],
    answer: 1,
    note: 'Will Durant, summing up Aristotle. Excellence is built one day at a time, which is why the app works in small steps.',
  },
  {
    q: 'And one of ours. Finish the line: “It’s people in the right line of work who change the world...”',
    options: ['so work harder', 'the world needs you to find yours', 'and the rest follow', 'one job at a time'],
    answer: 1,
    note: 'The world needs you to find yours. That line is why PurposeBased exists.',
  },
];

const RANKS = ['Seeker', 'Seeker', 'Explorer', 'Explorer', 'Sage', 'Oracle'];

const WALK_AWAY = [
  'A clear reading of your talents and what drives you',
  'A short list of careers that fit you, and why',
  'A first real-world test of the direction you like most',
  'A plan for the next stage, week by week',
  'A journal of what you learned about yourself on the way',
];

const FAQ = [
  { q: 'Is it free?', a: 'Yes. The free plan has more than enough to help you find your purpose. Blissed adds premium features if you want to go further, and it supports our work. You’ll see its price in the store, in your currency, and it’s lower in countries with smaller economies.' },
  { q: 'Do I need an account?', a: 'No. There’s no account. Your answers stay on your phone. We don’t sell anything, and the only thing we see and keep (for 6 months) is the emails you send us.' },
  { q: 'Is this a personality test?', a: 'No. A test gives you a box. PurposeBased gives you a map of your world and a path to walk in it.' },
  { q: 'Which phones does it run on?', a: 'iPhone and Android. A web version comes later.' },
  { q: 'I already have a career. Is it for me?', a: 'Yes, if you suspect something could fit you better, or you’d like to do what you do with more meaning.' },
  { q: 'What’s the user’s manual?', a: 'A short guide that comes with the app, so you know what each part is for and get the most out of it from day one.' },
  { q: 'What if I can’t afford it?', a: 'Write to us. We run a scholarship fund, and students and seniors get 50% off with proof of status.' },
];

// ---------- geometry for the linework ----------

const n1 = (v: number) => Number(v.toFixed(1));

// A plain lens-shaped petal pointing up, from radius r1 to r2, half-width w.
const lens = (r1: number, r2: number, w: number) =>
  `M0,${-r1} Q${w},${-(r1 + r2) / 2} 0,${-r2} Q${-w},${-(r1 + r2) / 2} 0,${-r1}Z`;

// A lotus petal: full near the base, drawn to a point at the tip.
const lotus = (r1: number, r2: number, w: number) => {
  const h = r2 - r1;
  return `M0,${-r1} C${w},${n1(-(r1 + h * 0.22))} ${n1(w * 0.92)},${n1(-(r1 + h * 0.7))} 0,${-r2} C${n1(-w * 0.92)},${n1(-(r1 + h * 0.7))} ${-w},${n1(-(r1 + h * 0.22))} 0,${-r1}Z`;
};

// One strand of a guilloche band: a closed wave around radius R.
const wave = (R: number, a: number, k: number, phase = 0) => {
  const steps = k * 14;
  let d = '';
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const r = R + a * Math.sin(k * t + phase);
    d += `${i === 0 ? 'M' : 'L'}${n1(r * Math.sin(t))},${n1(-r * Math.cos(t))}`;
  }
  return `${d}Z`;
};

// A scalloped border: n small arcs bulging outward on radius R.
const scallop = (R: number, n: number) => {
  const rr = n1(R * Math.sin(Math.PI / n));
  let d = `M0,${-R}`;
  for (let i = 1; i <= n; i += 1) {
    const t = (i / n) * Math.PI * 2;
    d += `A${rr},${rr} 0 0 1 ${n1(R * Math.sin(t))},${n1(-R * Math.cos(t))}`;
  }
  return d;
};

const Rep: React.FC<{ n: number; d: string; offset?: number; className?: string }> = ({ n, d, offset = 0, className }) => (
  <g className={className}>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={d} transform={`rotate(${n1((360 / n) * i + offset)})`} />
    ))}
  </g>
);

const Dots: React.FC<{ n: number; r: number; s: number; offset?: number }> = ({ n, r, s, offset = 0 }) => (
  <g fill="currentColor" stroke="none">
    {Array.from({ length: n }, (_, i) => (
      <circle key={i} cx="0" cy={-r} r={s} transform={`rotate(${n1((360 / n) * i + offset)})`} />
    ))}
  </g>
);

const Rings: React.FC<{ r: number[] }> = ({ r }) => <>{r.map((v) => <circle key={v} r={v} />)}</>;

const Sheet: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <svg viewBox="-300 -300 600 600" className={className} aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="1">{children}</g>
  </svg>
);

// Five different mandalas. Petal counts are 8, 12, 16 and 24; borders are rings, dots,
// scallops and guilloche bands.

const W16 = [0, 1, 2, 3].map((j) => wave(172, 9, 16, (j * Math.PI) / 2));
const MandalaLotus16: React.FC<{ className?: string }> = ({ className }) => (
  <Sheet className={className}>
    <Rings r={[14, 22, 156, 160, 184, 188, 250, 256, 292]} />
    <Rep n={8} d={lotus(22, 66, 15)} />
    <Rep n={8} d={lens(22, 50, 7)} offset={22.5} />
    <Dots n={16} r={72} s={1.8} />
    <Rep n={16} d={lotus(78, 150, 21)} offset={11.25} />
    <Rep n={16} d={lotus(78, 144, 20)} />
    <Rep n={16} d={lotus(84, 126, 10)} />
    {W16.map((d) => <path key={d.slice(0, 40)} d={d} />)}
    <Rep n={24} d={lotus(188, 248, 18)} />
    <Rep n={24} d={lens(196, 236, 7)} />
    <Dots n={48} r={264} s={2} />
    <path d={scallop(272, 48)} />
    <Rep n={96} d="M0,-286 L0,-292" />
  </Sheet>
);

const W12 = [0, 1].map((j) => wave(122, 14, 12, j * Math.PI));
const MandalaRosette24: React.FC<{ className?: string }> = ({ className }) => (
  <Sheet className={className}>
    <Rings r={[10, 66, 70, 214, 220, 292]} />
    <Rep n={12} d={lotus(10, 58, 11)} />
    <Dots n={12} r={50} s={1.6} offset={15} />
    <Rep n={24} d={lens(70, 212, 14)} />
    <Rep n={24} d={lens(70, 176, 8)} offset={7.5} />
    {W12.map((d) => <path key={d.slice(0, 40)} d={d} />)}
    <Dots n={24} r={196} s={2} offset={7.5} />
    <Rep n={48} d={lotus(220, 258, 10)} />
    <Dots n={24} r={268} s={2.4} />
    <path d={scallop(278, 24)} />
  </Sheet>
);

const MandalaWheel12: React.FC<{ className?: string }> = ({ className }) => (
  <Sheet className={className}>
    <Rings r={[8, 44, 56, 240, 246, 292]} />
    <Rep n={12} d={lens(8, 42, 6)} />
    <Dots n={24} r={50} s={1.5} />
    <Rep n={12} d={lotus(150, 238, 30)} />
    <Rep n={12} d={lotus(96, 228, 42)} offset={15} />
    <Rep n={12} d={lotus(118, 214, 25)} offset={15} />
    <Rep n={12} d={lotus(56, 152, 27)} />
    <Rep n={12} d={lotus(64, 124, 14)} />
    <Dots n={12} r={136} s={2.2} />
    <Rep n={36} d={lens(246, 278, 9)} />
    <Dots n={36} r={284} s={1.6} offset={5} />
  </Sheet>
);

const W8A = [0, 1, 2, 3, 4, 5].map((j) => wave(120, 22, 8, (j * Math.PI) / 3));
const W8B = [0, 1, 2, 3].map((j) => wave(200, 28, 16, (j * Math.PI) / 2));
const MandalaGuilloche: React.FC<{ className?: string }> = ({ className }) => (
  <Sheet className={className}>
    <Rings r={[88, 92, 148, 152, 166, 236, 240, 276, 290]} />
    <Rep n={8} d={lotus(6, 62, 18)} />
    <Rep n={8} d={lotus(22, 86, 20)} offset={22.5} />
    <Dots n={8} r={74} s={2} />
    {W8A.map((d) => <path key={d.slice(0, 40)} d={d} />)}
    <Dots n={32} r={159} s={1.6} />
    {W8B.map((d) => <path key={d.slice(0, 40)} d={d} />)}
    <path d={scallop(248, 32)} />
    <Dots n={32} r={264} s={2} offset={5.6} />
    <Rep n={64} d="M0,-276 L0,-284" />
  </Sheet>
);

const MandalaDawn8: React.FC<{ className?: string }> = ({ className }) => (
  <Sheet className={className}>
    <Rings r={[12, 148, 152, 240, 292]} />
    <Rep n={16} d={lens(12, 72, 8)} offset={11.25} />
    <Rep n={8} d={lotus(30, 144, 42)} offset={22.5} />
    <Rep n={8} d={lotus(18, 112, 34)} />
    <Rep n={8} d={lotus(30, 92, 18)} />
    <Rep n={24} d="M0,-158 L0,-234" />
    <Rep n={24} d="M0,-158 L0,-204" offset={7.5} />
    <Dots n={24} r={214} s={2} offset={7.5} />
    <Dots n={24} r={248} s={2.4} />
    <path d={scallop(258, 24)} />
    <Dots n={72} r={284} s={1.3} />
  </Sheet>
);

// ---------- small art pieces ----------

const Divider: React.FC = () => (
  <svg className="pbna-div" viewBox="-150 -16 300 32" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M-140,0 H-44 M44,0 H140" />
      <path d="M-120,4 H-64 M64,4 H120" opacity=".5" />
      <g transform="translate(0,9)">
        <path d={lotus(0, 20, 6)} />
        <path d={lotus(0, 17, 6)} transform="rotate(-42)" />
        <path d={lotus(0, 17, 6)} transform="rotate(42)" />
        <path d={lotus(0, 13, 5)} transform="rotate(-78)" />
        <path d={lotus(0, 13, 5)} transform="rotate(78)" />
      </g>
    </g>
    <g fill="currentColor">
      <circle cx="-32" cy="0" r="1.8" /><circle cx="32" cy="0" r="1.8" />
      <circle cx="-146" cy="0" r="1.4" /><circle cx="146" cy="0" r="1.4" />
    </g>
  </svg>
);

const LotusNode: React.FC<{ label: string; className?: string }> = ({ label, className }) => (
  <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true" focusable="false">
    <circle className="pbna-ln-halo" r="47" />
    <circle className="pbna-ln-pad" r="40" />
    <Rep className="pbna-ln-l3" n={8} d={lotus(10, 45, 12)} />
    <Rep className="pbna-ln-l2" n={8} d={lotus(8, 35, 10.5)} offset={22.5} />
    <Rep className="pbna-ln-l1" n={8} d={lens(6, 24, 6.5)} />
    <circle className="pbna-ln-core" r="11.5" />
    <text className="pbna-ln-num" y="5.4" textAnchor="middle">{label}</text>
  </svg>
);

const IconShield: React.FC = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2.5 20 5.4v5.8c0 5-3.4 8.6-8 10.3-4.600-1.700-8-5.300-8-10.300V5.4Z" />
    <rect x="8.800" y="11" width="6.400" height="5.200" rx="1.200" />
    <path d="M10.200 11V9.600a1.800 1.800 0 0 1 3.600 0V11" />
  </svg>
);

const IconLock: React.FC = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="7" width="10" height="7" rx="1.600" />
    <path d="M5.300 7V5.200a2.700 2.700 0 0 1 5.400 0V7" />
  </svg>
);

const IconCheck: React.FC = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.500 6.500 12 13 4.500" />
  </svg>
);

const IconPetal: React.FC = () => (
  <svg viewBox="-10 -20 20 22" width="13" height="15" aria-hidden="true">
    <path d={lotus(0, 18, 7)} fill="currentColor" />
  </svg>
);

// ---------- hooks ----------

const prefersCalm = () =>
  typeof window === 'object' && 'matchMedia' in window && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once the element has scrolled into view.
const useSeen = <T extends Element>(margin = '0px 0px -15% 0px') => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (el === null) return undefined;
    if (('IntersectionObserver' in window) === false) { setSeen(true); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); }
    }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
};

// ---------- the stat ----------

const STAT = 58;

const Stat: React.FC = () => {
  const [ref, seen] = useSeen<HTMLDivElement>();
  // Starts at the full figure so the prerendered page is right without JS.
  const [count, setCount] = useState(STAT);
  const armed = useRef(false);
  useEffect(() => {
    if (prefersCalm() || ('IntersectionObserver' in window) === false) return;
    armed.current = true;
    setCount(0);
  }, []);
  useEffect(() => {
    if (seen === false || armed.current === false) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1900);
      setCount(Math.round(STAT * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen]);
  return (
    <div ref={ref} className="pbna-stat">
      <div className="pbna-stat-dial">
        <svg viewBox="-112 -112 224 224" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" strokeWidth=".8" className="pbna-stat-rings">
            <circle r="110" /><circle r="72" /><circle r="68" />
            <path d={scallop(64, 24)} />
          </g>
          {Array.from({ length: 100 }, (_, i) => (
            <path key={i} d={lens(77, 105, 2.900)} transform={`rotate(${i * 3.6 + 1.8})`} className={i < count ? 'pbna-stat-p on' : 'pbna-stat-p'} />
          ))}
        </svg>
        <p className="pbna-stat-num" aria-label={`${STAT}%`}>
          <span aria-hidden="true">{count}<small>%</small></span>
        </p>
      </div>
      <p className="pbna-stat-text">
        of young adults in the US said they had little or no purpose or meaning in their lives in the past month.
      </p>
      <p className="pbna-stat-src">Making Caring Common, Harvard Graduate School of Education, 2023</p>
    </div>
  );
};

// ---------- the five levels ----------

const RIVER_A = 'M0,0 C-78,36 178,64 100,100';
const RIVER_B = 'M100,0 C178,36 -78,64 0,100';

const River: React.FC<{ flip: boolean; lit: boolean }> = ({ flip, lit }) => {
  const d = flip ? RIVER_B : RIVER_A;
  return (
    <>
      <svg className="pbna-river" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="pbna-river-bank" d={d} vectorEffect="non-scaling-stroke" />
        <path className="pbna-river-water" d={d} vectorEffect="non-scaling-stroke" />
        <path className="pbna-river-ripple" d={d} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className={`pbna-river pbna-river-lit${lit ? ' on' : ''}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="pbna-river-glow" d={d} vectorEffect="non-scaling-stroke" />
        <path className="pbna-river-gold" d={d} vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
};

const LevelMap: React.FC = () => {
  const [open, setOpen] = useState(0);
  const [nudge, setNudge] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = (k: number) => {
    if (k < open) return;
    if (k === open) { setOpen(k + 1); return; }
    setNudge(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNudge(false), 700);
  };

  const done = open === LEVELS.length;
  let hint = `Level ${open + 1} is ready. Tap its lotus.`;
  if (open === 0) hint = 'Tap the first lotus to begin.';
  if (done) hint = 'All five levels open.';
  if (nudge) hint = `Open level ${open + 1} first.`;

  return (
    <div className={`pbna-game${done ? ' is-done' : ''}`}>
      <div className="pbna-hud">
        <div className="pbna-hud-row">
          <span className="pbna-hud-lv">Level <b>{open}</b> of {LEVELS.length}</span>
          <span className="pbna-hud-xp"><b>{open * 100}</b> / 500 XP</span>
        </div>
        <div className="pbna-xp" role="progressbar" aria-valuemin={0} aria-valuemax={500} aria-valuenow={open * 100} aria-label="Progress through the five levels">
          <span className="pbna-xp-fill" style={{ width: `${(open / LEVELS.length) * 100}%` }} />
          {[1, 2, 3, 4].map((k) => <i key={k} style={{ left: `${k * 20}%` }} />)}
        </div>
        <p className={`pbna-hud-hint${nudge ? ' is-nudge' : ''}`} aria-live="polite">{hint}</p>
      </div>

      <ol className="pbna-map">
        {LEVELS.map((lv, k) => {
          const state = k < open ? 'open' : k === open ? 'ready' : 'locked';
          return (
            <li key={lv.name} className={`pbna-lv is-${state}${k % 2 === 1 ? ' pbna-lv-alt' : ''}`}>
              <River flip={k % 2 === 1} lit={k < open} />
              <div className="pbna-lv-rail">
                <button
                  type="button"
                  className="pbna-node"
                  onClick={() => tap(k)}
                  aria-expanded={state === 'open'}
                  aria-label={`Level ${k + 1}, ${lv.name}${state === 'locked' ? ', locked' : state === 'ready' ? ', tap to open' : ', open'}`}
                >
                  <LotusNode label={String(k + 1)} />
                  {state === 'open' && <span className="pbna-xp-pop" aria-hidden="true">+100 XP</span>}
                </button>
              </div>
              <div className="pbna-lv-card" onClick={() => tap(k)}>
                <p className="pbna-lv-kicker">
                  <span>Level {k + 1}</span>
                  {state === 'locked' && <span className="pbna-chip"><IconLock /> Locked</span>}
                  {state === 'ready' && <span className="pbna-chip pbna-chip-ready">Tap to open</span>}
                  {state === 'open' && <span className="pbna-chip pbna-chip-open"><IconCheck /> Open</span>}
                </p>
                <h3 className="pbna-lv-name">{lv.name}</h3>
                <div className="pbna-fold" aria-hidden={state === 'open' ? undefined : true}>
                  <div>
                    <div className="pbna-lv-img"><img src={lv.img} alt="" loading="lazy" decoding="async" /></div>
                    <p className="pbna-lv-body">{lv.body}</p>
                    <p className="pbna-badge">
                      <span className="pbna-badge-ic"><IconPetal /></span>
                      <span><small>Reward</small>{lv.reward}</span>
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
        <li className="pbna-lake">
          <div className="pbna-lv-rail">
            <div className="pbna-lake-bloom">
              <MandalaDawn8 className="pbna-lake-rays" />
              <LotusNode label="" className="pbna-lake-lotus" />
            </div>
          </div>
          <div className="pbna-lake-text">
            {done ? (
              <>
                <p className="pbna-lake-title">The path is open.</p>
                <p>That was the map. The real one starts on your phone, with level one.</p>
                <button type="button" className="pbna-link-btn" onClick={() => setOpen(0)}>Start again</button>
              </>
            ) : (
              <>
                <p className="pbna-lake-title">Open water</p>
                <p>Where the river ends. Open all five levels to reach it.</p>
              </>
            )}
          </div>
        </li>
      </ol>
      <p className="pbna-game-foot">One system. Five levels. Start with the first.</p>
    </div>
  );
};

// ---------- Maslow ----------

const MAS = (() => {
  const ax = 128; const ay = 22; const by = 292; const hw = 118;
  const half = (y: number) => (hw * (y - ay)) / (by - ay);
  return MASLOW.map((name, i) => {
    const yb = by - i * 54;
    const yt = i === 4 ? ay : yb - 51;
    const ym = i === 4 ? yb - 20 : (yb + yt) / 2;
    return {
      name,
      d: `M${n1(ax - half(yb))},${yb} L${n1(ax + half(yb))},${yb} L${n1(ax + half(yt))},${yt} L${n1(ax - half(yt))},${yt}Z`,
      ym,
      lx: n1(ax + half(ym) + 7),
    };
  });
})();

const Maslow: React.FC = () => {
  const [ref, seen] = useSeen<HTMLDivElement>('0px 0px -20% 0px');
  return (
    <div ref={ref} className={`pbna-dia pbna-mas${seen ? ' in' : ''}`}>
      <svg viewBox="0 0 400 304" role="img" aria-label="Maslow's pyramid. From the base up: physiological, safety, belonging, esteem, self-actualisation.">
        <g className="pbna-mas-crown" transform="translate(128,22)" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M0,-7 L0,${i % 2 === 0 ? -20 : -14}`} transform={`rotate(${-98 + i * 14})`} />
          ))}
        </g>
        {MAS.map((t, i) => (
          <g key={t.name} className={`pbna-mas-t pbna-mas-t${i}`} style={{ transitionDelay: `${i * 170}ms` }}>
            <path className="pbna-mas-face" d={t.d} />
            <path className="pbna-mas-lead" d={`M${t.lx},${t.ym} H262`} />
            <circle className="pbna-mas-dot" cx="264" cy={t.ym} r="2.200" />
            <text x="273" y={t.ym + 4.500}>{t.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// ---------- Ikigai ----------

const IKI = [
  { k: 'love', cx: 200, cy: 132, tx: 200, ty: 74, lines: ['What you', 'love'] },
  { k: 'good', cx: 132, cy: 200, tx: 76, ty: 196, lines: ['What you’re', 'good at'] },
  { k: 'need', cx: 268, cy: 200, tx: 324, ty: 196, lines: ['What the', 'world needs'] },
  { k: 'earn', cx: 200, cy: 268, tx: 200, ty: 314, lines: ['What you can be', 'rewarded for'] },
];

const Ikigai: React.FC = () => {
  const [ref, seen] = useSeen<HTMLDivElement>('0px 0px -20% 0px');
  return (
    <div ref={ref} className={`pbna-dia pbna-iki${seen ? ' in' : ''}`}>
      <svg viewBox="0 0 400 400" role="img" aria-label="Ikigai: four overlapping circles. What you love, what you're good at, what the world needs and what you can be rewarded for. Ikigai sits where all four meet.">
        <g className="pbna-iki-ring" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="200" cy="200" r="196" strokeDasharray="1 6" strokeLinecap="round" />
        </g>
        {IKI.map((c) => (
          <circle key={c.k} className={`pbna-iki-c pbna-iki-${c.k}`} cx={c.cx} cy={c.cy} r="104" />
        ))}
        {IKI.map((c) => (
          <circle key={c.k} className={`pbna-iki-o pbna-iki-${c.k}`} cx={c.cx} cy={c.cy} r="104" />
        ))}
        <g className="pbna-iki-heart">
          <circle cx="200" cy="200" r="35" className="pbna-iki-glow" />
          <g transform="translate(200,200)" fill="none" stroke="currentColor" strokeWidth=".8">
            <Rep n={16} d={lens(30, 41, 3)} />
          </g>
          <text x="200" y="207" textAnchor="middle" className="pbna-iki-word">Ikigai</text>
        </g>
        {IKI.map((c) => (
          <text key={c.k} className="pbna-iki-label" textAnchor="middle">
            {c.lines.map((l, i) => <tspan key={l} x={c.tx} y={c.ty + i * 17}>{l}</tspan>)}
          </text>
        ))}
      </svg>
    </div>
  );
};

// ---------- icons for the three pillars ----------

const PillarIcon: React.FC<{ k: number }> = ({ k }) => (
  <svg viewBox="-24 -24 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {k === 0 && (
      <>
        <circle r="21" strokeDasharray="1 4.500" />
        <circle r="15" /><circle r="9" /><circle r="2.500" fill="currentColor" />
        <Rep n={8} d="M0,-9 L0,-15" />
      </>
    )}
    {k === 1 && (
      <>
        <path d="M0,20 V4 C0,-4 -12,-4 -12,-14" />
        <path d="M0,4 C0,-4 12,-2 12,-10" strokeDasharray="1.500 4" />
        <path d="M-17,-9.500 -12,-15 -7,-9.500" />
        <circle cx="12" cy="-13" r="2" /><circle cx="0" cy="20" r="2" fill="currentColor" />
      </>
    )}
    {k === 2 && (
      <>
        <path d="M-20,18 H20" />
        <path d="M-14,18 V10 H-4 V2 H6 V-6 H16" />
        <path d="M16,-6 V-20 L7,-16.500 16,-13" />
      </>
    )}
  </svg>
);

// ---------- the pyramid ----------

const PYR = (() => {
  const apexY = -150;
  const baseY = 346;
  const half = (y: number) => (186 * (y - apexY)) / (baseY - apexY);
  return PYRAMID.map((name, i) => {
    const yb = baseY - i * 62;
    const yt = yb - 55;
    return {
      name,
      d: `M${n1(200 - half(yb))},${yb} L${n1(200 + half(yb))},${yb} L${n1(200 + half(yt))},${yt} L${n1(200 - half(yt))},${yt}Z`,
      ty: yb - 22,
    };
  });
})();

const Pyramid: React.FC = () => {
  const [ref, seen] = useSeen<HTMLDivElement>('0px 0px -22% 0px');
  return (
    <div ref={ref} className={`pbna-pyr${seen ? ' in' : ''}`}>
      <svg viewBox="0 0 400 356" role="img" aria-label="A pyramid in five layers. From the base up: talent, focus, excellence, purpose, fulfilment.">
        <g className="pbna-pyr-crown" transform="translate(200,36)" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M0,-12 L0,${i % 2 === 0 ? -34 : -24}`} transform={`rotate(${-78 + i * 13})`} />
          ))}
          <path d="M-9,0 A9,9 0 0 1 9,0" />
        </g>
        {PYR.map((t, i) => (
          <g key={t.name} className={`pbna-pyr-t pbna-pyr-t${i}`} style={{ transitionDelay: `${i * 190}ms` }}>
            <path className="pbna-pyr-face" d={t.d} />
            <path className="pbna-pyr-edge" d={t.d} />
            <text x="200" y={t.ty} textAnchor="middle">{t.name}</text>
          </g>
        ))}
      </svg>
    </div>
  );
};

// ---------- the quiz ----------

const SPRAY = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + (i % 2) * 0.24;
  const r = 44 + ((i * 37) % 40);
  return { x: n1(Math.cos(a) * r * 1.7), y: n1(Math.sin(a) * r), s: 6 + ((i * 5) % 6), d: (i * 13) % 90 };
});

const Quiz: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  const total = QUIZ.length;
  const done = idx >= total;
  const score = results.filter(Boolean).length;
  const item = QUIZ[Math.min(idx, total - 1)];
  const answered = typeof picked === 'number';

  const choose = (oi: number) => {
    if (answered) return;
    const right = oi === item.answer;
    const next = right ? streak + 1 : 0;
    setPicked(oi);
    setResults((r) => [...r, right]);
    setStreak(next);
    setBest((b) => Math.max(b, next));
  };
  const advance = () => { setIdx((v) => v + 1); setPicked(null); };
  const restart = () => { setIdx(0); setPicked(null); setResults([]); setStreak(0); setBest(0); };

  return (
    <div className="pbna-quiz">
      <span className="pbna-quiz-corner c1" aria-hidden="true" /><span className="pbna-quiz-corner c2" aria-hidden="true" />
      <span className="pbna-quiz-corner c3" aria-hidden="true" /><span className="pbna-quiz-corner c4" aria-hidden="true" />
      <div className="pbna-quiz-hud">
        <p className="pbna-quiz-stat"><small>Score</small><b key={score} className="pbna-tick">{score}</b></p>
        <div className="pbna-pips" aria-label={`Question ${Math.min(idx + 1, total)} of ${total}`}>
          {QUIZ.map((_, k) => {
            let c = 'pbna-pip';
            if (k < results.length) c += results[k] ? ' is-right' : ' is-wrong';
            else if (k === idx) c += ' is-now';
            return <span key={k} className={c} />;
          })}
        </div>
        <p className="pbna-quiz-stat pbna-quiz-stat-r"><small>Streak</small><b key={streak} className={`pbna-tick${streak > 1 ? ' is-hot' : ''}`}>{streak}</b></p>
      </div>

      {done ? (
        <div className="pbna-result">
          <LotusNode label="" className="pbna-result-lotus" />
          <p className="pbna-result-k">Your rank</p>
          <p className="pbna-result-rank">{RANKS[score]}</p>
          <p className="pbna-result-score">{score} of {total} right. Best streak: {best}.</p>
          <p className="pbna-result-line">
            Knowing the quotes is easy. Knowing yourself takes a little longer, and that’s what the app’s for.
          </p>
          <StoreButtons className="pbna-stores" />
          <button type="button" className="pbna-ghost" onClick={restart}>Play again</button>
        </div>
      ) : (
        <div className={idx > 0 ? 'pbna-round pbna-round-in' : 'pbna-round'} key={idx}>
          <p className="pbna-q-count">Question {idx + 1} of {total}</p>
          <p className="pbna-q-text">{item.q}</p>
          <div className={`pbna-bubbles${answered ? ' is-answered' : ''}`}>
            {item.options.map((o, oi) => {
              let c = 'pbna-bub';
              if (answered) {
                if (oi === item.answer) c += picked === oi ? ' is-right is-burst' : ' is-right is-shown';
                else if (oi === picked) c += ' is-wrong';
                else c += ' is-flat';
              }
              return (
                <button key={o} type="button" className={c} disabled={answered} onClick={() => choose(oi)}>
                  <span className="pbna-bub-in">
                    <span className="pbna-bub-letter">{'ABCD'[oi]}</span>
                    <span className="pbna-bub-text">{o}</span>
                  </span>
                  {answered && oi === picked && <span className="pbna-pop-ring" aria-hidden="true" />}
                  {answered && oi === item.answer && picked === oi && (
                    <span className="pbna-spray" aria-hidden="true">
                      {SPRAY.map((p, k) => (
                        <i key={k} style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, width: p.s, height: p.s, animationDelay: `${p.d}ms` } as React.CSSProperties} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="pbna-after" aria-live="polite">
            {answered && (
              <>
                <p className="pbna-verdict">{picked === item.answer ? (streak > 1 ? `Right. ${streak} in a row.` : 'Right.') : 'Not quite.'}</p>
                <p className="pbna-note">{item.note}</p>
                <button type="button" className="pbna-next" onClick={advance}>
                  {idx + 1 < total ? 'Next question' : 'See your rank'}
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ---------- small pieces ----------

const FaqItem: React.FC<{ q: string; a: string; id: string }> = ({ q, a, id }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pbna-faq-item${open ? ' is-open' : ''}`}>
      <h3>
        <button type="button" className="pbna-faq-q" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => o === false)}>
          <span>{q}</span>
          <svg className="pbna-faq-plus" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true"><path d="M8 2.500v11M2.500 8h11" /></svg>
        </button>
      </h3>
      <div className="pbna-fold" id={id}><div><p className="pbna-faq-a">{a}</p></div></div>
    </div>
  );
};

const MOTES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${n1(((i * 53 + 7) % 100) * 0.96 + 1)}%`,
  size: 3 + ((i * 7) % 5),
  dur: `${14 + ((i * 5) % 12)}s`,
  delay: `${-((i * 3) % 14)}s`,
}));

// ---------- page ----------

const PBNewA: React.FC = () => {
  const params = useParams();
  const look: Look = params.look === 'green' ? 'green' : 'beige';
  const rootRef = useRef<HTMLDivElement>(null);

  usePageSeo({
    title: 'PurposeBased: from knowing yourself to an epic life, on purpose',
    description: 'A career and purpose discovery app for iPhone and Android, in five levels. Totally private, no account.',
    canonical: 'https://www.humanbased.org/purposebased/new/a',
    robots: 'noindex,nofollow',
  });

  // Scroll reveal and a gentle parallax on the background mandalas. Content is hidden
  // only once JS runs, so the prerendered HTML always shows everything.
  useEffect(() => {
    const root = rootRef.current;
    if (root === null || ('IntersectionObserver' in window) === false) return undefined;
    root.classList.add('pbna-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    root.querySelectorAll('.pbna-r').forEach((el) => io.observe(el));

    let raf = 0;
    const drift: HTMLElement[] = [];
    root.querySelectorAll<HTMLElement>('.pbna-m').forEach((el) => drift.push(el));
    const place = () => {
      raf = 0;
      const vh = window.innerHeight;
      drift.forEach((el, i) => {
        const host = el.parentElement;
        if (host === null) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -400 || r.top > vh + 400) return;
        const k = i % 2 === 0 ? -0.07 : -0.045;
        el.style.setProperty('--drift', `${((r.top + r.height / 2 - vh / 2) * k).toFixed(1)}px`);
      });
    };
    const onScroll = () => { if (raf === 0) raf = requestAnimationFrame(place); };
    if (prefersCalm() === false) {
      window.addEventListener('scroll', onScroll, { passive: true });
      place();
    }
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [look]);

  return (
    <div ref={rootRef} className={`pbna pbna-look-${look}`}>
      <div className="pbna-dawn" aria-hidden="true">
        <span className="pbna-dawn-img" />
        <span className="pbna-dawn-glow" />
        <span className="pbna-ray r1" /><span className="pbna-ray r2" /><span className="pbna-ray r3" /><span className="pbna-ray r4" />
      </div>
      <div className="pbna-motes" aria-hidden="true">
        {MOTES.map((m, i) => (
          <i key={i} style={{ left: m.left, top: m.top, width: m.size, height: m.size, animationDuration: m.dur, animationDelay: m.delay }} />
        ))}
      </div>

      {/* 1. HERO */}
      <section className="pbna-sec pbna-hero">
        <div className="pbna-in">
          <p className="pbna-eyebrow">Know thyself and thrive</p>
          <h1 className="pbna-h1">From Know Thyself to an epic life, on purpose.</h1>
          <p className="pbna-lead">
            A life of meaning comes from pursuing excellence with purpose. That’s exactly what PurposeBased
            helps you find.
          </p>
          <StoreButtons className="pbna-stores" />
          <p className="pbna-private">
            <span className="pbna-private-ic"><IconShield /></span>
            <span><b>Totally private. No account.</b> We don’t sell or see your information.</span>
          </p>
          <p className="pbna-free">Free to start.</p>
        </div>
      </section>

      {/* 2. VIDEO, hidden until the film exists */}
      {SHOW_VIDEO && (
        <section className="pbna-sec pbna-sec-video">
          <div className="pbna-in">
            <h2 className="pbna-h2 pbna-h2-sm pbna-c">Watch: why we built it</h2>
            <div className="pbna-video">
              <svg viewBox="0 0 48 48" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.200" aria-hidden="true"><circle cx="24" cy="24" r="22" /><path d="M20 16.500v15l12-7.500Z" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </section>
      )}

      {/* 3. DIAGRAMS AND NUMBERS */}
      <section className="pbna-sec pbna-sec-stat">
        <div className="pbna-m pbna-m-l" aria-hidden="true"><MandalaRosette24 className="pbna-spin-b" /></div>
        <div className="pbna-in">
          <div className="pbna-r"><Stat /></div>
        </div>
      </section>

      <section className="pbna-sec">
        <div className="pbna-m pbna-m-r" aria-hidden="true"><MandalaWheel12 className="pbna-spin-a" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-c">Maslow’s pyramid</p>
          <Maslow />
          <p className="pbna-caption pbna-caption-lg pbna-r">
            Once the basics are covered, the top of the pyramid is what’s left: becoming who you’re capable of
            being. That’s where purpose lives.
          </p>
        </div>
      </section>

      <section className="pbna-sec">
        <div className="pbna-m pbna-m-l" aria-hidden="true"><MandalaGuilloche className="pbna-breathe" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-c">Ikigai</p>
          <Ikigai />
          <p className="pbna-caption pbna-caption-lg pbna-r">
            The Japanese idea of a reason for being sits where all four meet. PurposeBased helps you find that
            spot.
          </p>
        </div>
      </section>

      <section className="pbna-sec">
        <div className="pbna-in">
          <figure className="pbna-quote pbna-r">
            <svg className="pbna-quote-mark" viewBox="0 0 60 44" width="60" height="44" aria-hidden="true">
              <path d="M4,44 V26 C4,12 11,3 25,0 L27,6 C19,9 16,14 16,22 H26 V44Z M34,44 V26 C34,12 41,3 55,0 L57,6 C49,9 46,14 46,22 H56 V44Z" fill="currentColor" />
            </svg>
            <blockquote>
              People with a stronger sense of purpose went on to <em>earn more and build more wealth</em> over
              nine years.
            </blockquote>
            <figcaption>Hill, Turiano, Mroczek and Burrow, 2016.</figcaption>
          </figure>
        </div>
      </section>

      <section className="pbna-sec pbna-sec-levels">
        <div className="pbna-m pbna-m-r" aria-hidden="true"><MandalaLotus16 className="pbna-spin-a" /></div>
        <div className="pbna-m pbna-m-l pbna-m-low" aria-hidden="true"><MandalaRosette24 className="pbna-breathe" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-c">The five levels</p>
          <h2 className="pbna-h2 pbna-c">Your path, in five levels.</h2>
          <LevelMap />
        </div>
      </section>

      {/* 4. THE PROBLEM */}
      <section className="pbna-sec">
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-r">The problem</p>
          <h2 className="pbna-h2 pbna-r">Most will spend more time doing grocery lists than planning for life.</h2>
          <div className="pbna-body pbna-r">
            <p className="pbna-dropcap">
              Career here. Relationships there. Money somewhere else. Each part gets attention on its own, and
              the pattern connecting them stays invisible. Purpose isn’t a feeling you wait for. It’s a
              structure you can read.
            </p>
            <p className="pbna-aside">
              Every technological revolution rewrites the list of jobs, and this one’s moving faster than any
              before it. The careers your parents trusted are being redrawn while you’re still choosing yours.
            </p>
          </div>
        </div>
      </section>

      {/* 5. THE SOLUTION */}
      <section className="pbna-sec">
        <div className="pbna-m pbna-m-l" aria-hidden="true"><MandalaLotus16 className="pbna-spin-b" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-r">The solution</p>
          <h2 className="pbna-h2 pbna-r">Know yourself. Then move.</h2>
          <ol className="pbna-pillars">
            {PILLARS.map((pl, k) => (
              <li key={pl.name} className="pbna-pillar pbna-r" style={{ transitionDelay: `${k * 110}ms` }}>
                <span className="pbna-pillar-ic"><PillarIcon k={k} /></span>
                <div>
                  <h3>{pl.name}</h3>
                  <p>{pl.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="pbna-pull pbna-r">
            Not another test. A map of your world, and a path to apply it in the real world.
          </p>
        </div>
      </section>

      {/* 6. STORY */}
      <section className="pbna-sec pbna-sec-story">
        <div className="pbna-m pbna-m-r" aria-hidden="true"><MandalaWheel12 className="pbna-spin-b" /></div>
        <div className="pbna-in">
          <div className="pbna-story">
            {STORY.map((line, k) => (
              <p key={line} className={`pbna-sl pbna-sl-${k} pbna-r`} style={{ transitionDelay: `${k * 60}ms` }}>{line}</p>
            ))}
          </div>
          <div className="pbna-arch pbna-r">
            <img src="/images/features/odyssey.webp" alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>

      {/* 7. THE QUIZ */}
      <section className="pbna-sec pbna-sec-quiz">
        <div className="pbna-m pbna-m-r" aria-hidden="true"><MandalaGuilloche className="pbna-spin-a" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-c">Play</p>
          <h2 className="pbna-h2 pbna-c">How well do you know the oldest advice there is?</h2>
          <Quiz />
          <p className="pbna-fine pbna-c">The quiz runs in your browser. Nothing is sent anywhere.</p>
        </div>
      </section>

      {/* HUMANBASED */}
      <section className="pbna-sec">
        <div className="pbna-m pbna-m-l" aria-hidden="true"><MandalaWheel12 className="pbna-spin-a" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-r">Who we are</p>
          <h2 className="pbna-h2 pbna-r">Technology at the service of humanity.</h2>
          <div className="pbna-body pbna-r">
            <p>
              PurposeBased is made by HumanBased in Copenhagen. We build for two problems we meet every day:
              people who don’t know themselves well enough to know what to do in life, and communication that
              quietly wears down the relations we care about.
            </p>
            <p>
              PurposeBased answers the first. BasedTalk, coming soon, answers the second. We want to be the
              proverbial shoulders others can stand on.
            </p>
          </div>
        </div>
      </section>

      {/* SOCIAL ENTERPRISE */}
      <section className="pbna-sec">
        <div className="pbna-in">
          <div className="pbna-plate pbna-r">
            <h2 className="pbna-h2">A social enterprise, not an app factory.</h2>
            <div className="pbna-body">
              <p>
                Our profit serves the mission: helping humanity through this technological transition,
                purposefully. That’s why the free plan stays free, why prices follow the size of each economy,
                why there’s a scholarship fund, and why your answers never leave your phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. THE APP and 9. WHAT DO YOU GET? */}
      <section className="pbna-sec">
        <div className="pbna-m pbna-m-r" aria-hidden="true"><MandalaRosette24 className="pbna-spin-b" /></div>
        <div className="pbna-in">
          <Divider />
          <p className="pbna-label pbna-r">The app</p>
          <h2 className="pbna-h2 pbna-r">Free to find your purpose</h2>
          <div className="pbna-body pbna-r">
            <p>
              The free plan has more than enough to help you find your purpose. Premium features are there if
              you want to go further, and they support our work.
            </p>
          </div>
          <h3 className="pbna-h3 pbna-r">What do you get?</h3>
          <ol className="pbna-walk">
            {WALK_AWAY.map((t, k) => (
              <li key={t} className="pbna-r" style={{ transitionDelay: `${k * 70}ms` }}>
                <span className="pbna-walk-n" aria-hidden="true">{['i', 'ii', 'iii', 'iv', 'v'][k]}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. PYRAMID */}
      <section className="pbna-sec pbna-sec-pyr">
        <div className="pbna-m pbna-m-c" aria-hidden="true"><MandalaDawn8 className="pbna-breathe" /></div>
        <div className="pbna-in">
          <Divider />
          <h2 className="pbna-h2 pbna-r">Is it just about finding a career?</h2>
          <div className="pbna-body pbna-r">
            <p>
              No. A career is where it starts to show. Fulfilment is built in layers, and most advice jumps
              straight to the top.
            </p>
          </div>
          <Pyramid />
          <p className="pbna-caption pbna-r">
            Talent is what you have. Focus is choosing one thing. Excellence is getting very good at it. Purpose
            is putting it to work for others. Fulfilment is what that feels like.
          </p>
        </div>
      </section>

      {/* 11. REVIEWS */}
      <section className="pbna-sec">
        <div className="pbna-in">
          <Divider />
          <h2 className="pbna-h2 pbna-h2-sm">What people say</h2>
          <div className="pbna-ph">
            <span className="pbna-ph-tag">Placeholder</span>
            <p>Placeholder: real reviews go here (name and text, sent by Lui). No invented quotes.</p>
          </div>
        </div>
      </section>

      {/* 12. PLANS */}
      <section className="pbna-sec">
        <div className="pbna-m pbna-m-l" aria-hidden="true"><MandalaGuilloche className="pbna-spin-b" /></div>
        <div className="pbna-in pbna-in-wide">
          <Divider />
          <h2 className="pbna-h2 pbna-c pbna-r">Choose your plan</h2>
          <div className="pbna-tiers">
            <div className="pbna-tier pbna-r">
              <h3 className="pbna-tier-name">Based</h3>
              <div className="pbna-price">Free</div>
              <p className="pbna-price-note">Free, always</p>
              <ul className="pbna-list">
                {BASED.map((t) => <li key={t}><IconCheck /><span>{t}</span></li>)}
              </ul>
            </div>
            <div className="pbna-tier pbna-tier-featured pbna-r">
              <MandalaDawn8 className="pbna-tier-art" />
              <h3 className="pbna-tier-name">Blissed</h3>
              <p className="pbna-plus-heading">Everything in Based, plus:</p>
              <ul className="pbna-list">
                {BLISSED.map((t) => <li key={t}><IconCheck /><span>{t}</span></li>)}
              </ul>
            </div>
          </div>
          <div className="pbna-pricing pbna-r">
            <p>
              Prices depend on your country. We’ve made them lower in smaller economies so everyone can afford
              it. The highest is around {PRICE_HIGHEST_PER_WEEK} a week, and our offers stack: take the yearly
              plan and qualify as a student, senior or unemployed, and the whole premium app comes to as little
              as about {PRICE_LOWEST_PER_WEEK} a week. Just press your store to see your price.
            </p>
            <div className="pbna-minis">
              <Link to="/purposebased/get" className="pbna-mini" aria-label="See your price on the App Store">
                <img src="/images/badges/download-on-the-app-store-black.svg" alt="Download on the App Store" />
              </Link>
              <Link to="/purposebased/get" className="pbna-mini pbna-mini-play" aria-label="See your price on Google Play">
                <img src="/images/badges/get-it-on-google-play.svg" alt="Get it on Google Play" />
              </Link>
            </div>
            <p className="pbna-pricing-2">
              And if even that’s too much right now, keep your money. Write to us: our scholarship fund is there
              for exactly this.
            </p>
          </div>
          <p className="pbna-manual pbna-r">
            Every plan comes with a user’s manual, so you get the most out of the app from day one.
          </p>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="pbna-sec">
        <div className="pbna-in">
          <Divider />
          <div className="pbna-faq">
            {FAQ.map((f, k) => <FaqItem key={f.q} q={f.q} a={f.a} id={`pbna-faq-${k}`} />)}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="pbna-sec pbna-final">
        <div className="pbna-m pbna-m-c pbna-m-final" aria-hidden="true"><MandalaDawn8 className="pbna-spin-a" /></div>
        <div className="pbna-in">
          <h2 className="pbna-final-h pbna-r">Today might be the day you find your purpose</h2>
          <StoreButtons className="pbna-stores" />
        </div>
      </section>

      {/* REFERENCES */}
      <section className="pbna-sec pbna-refs">
        <div className="pbna-in">
          <p className="pbna-label">References</p>
          <ul>
            <li>Durant, W. (1926). <em>The story of philosophy</em>. Simon &amp; Schuster.</li>
            <li>Frankl, V. E. (2006). <em>Man’s search for meaning</em> (I. Lasch, Trans.). Beacon Press. (Original work published 1946)</li>
            <li>Hill, P. L., Turiano, N. A., Mroczek, D. K., &amp; Burrow, A. L. (2016). The value of a purposeful life: Sense of purpose predicts greater income and net worth. <em>Journal of Research in Personality, 65</em>, 38-42.</li>
            <li>
              Making Caring Common. (2023). <em>On edge: Understanding and preventing young adults’ mental health challenges</em>.
              Harvard Graduate School of Education.{' '}
              <a href="https://mcc.gse.harvard.edu/reports/on-edge" target="_blank" rel="noopener noreferrer">https://mcc.gse.harvard.edu/reports/on-edge</a>
            </li>
            <li>Maslow, A. H. (1943). A theory of human motivation. <em>Psychological Review, 50</em>(4), 370-396.</li>
            <li>Nietzsche, F. (1997). <em>Twilight of the idols</em> (R. Polt, Trans.). Hackett. (Original work published 1889)</li>
            <li>Pausanias. (1935). <em>Description of Greece</em> (W. H. S. Jones, Trans.; Vol. 4, Book 10.24.1). Harvard University Press. (Original work written ca. 150 CE)</li>
          </ul>
          <p className="pbna-refs-note">
            Note: “The two most important days in your life” is widely attributed to Mark Twain; no original source has been found.
          </p>
        </div>
      </section>
      <div className="pbna-dusk" aria-hidden="true" />

      <style>{`
        .pbna {
          --p0: #FBF7EE; --p1: #F4EBD8; --p2: #FFFDF8;
          --ink: #0A1628; --body: #2B3446; --muted: #5C6371;
          --gold: #C4A85A; --goldink: #8A6A1F; --amber: #B85C2A;
          --line: rgba(138,106,31,.3); --hair: rgba(138,106,31,.18);
          --card: rgba(255,253,248,.78); --water: #DCE7E4; --bank: #C9B57A;
          --art: #A8883A; --art-op: .46;
          --t0: #0A1628; --t1: #1A2C4C; --t2: #2E4570; --t3: #4A6594;
          --glow: rgba(240,205,130,.42);
          --panel: linear-gradient(165deg, #12284A 0%, #0A1628 62%, #0B1A30 100%);
          --hh: 440px;
          position: relative; overflow: hidden; isolation: isolate;
          color: var(--body);
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          background:
            linear-gradient(180deg, var(--p0) 0, var(--p0) 5%, var(--p1) 20%, var(--p0) 36%, var(--p1) 54%, var(--p0) 70%, var(--p1) 88%, var(--p0) 100%) 0 calc(var(--hh) - 1px) no-repeat;
        }
        .pbna-look-green {
          --p0: #EEF4EE; --p1: #DCE8DD; --p2: #F9FCF8;
          --ink: #0C2A21; --body: #22382E; --muted: #4D6257;
          --goldink: #74591A; --amber: #A14F2A;
          --line: rgba(52,104,80,.32); --hair: rgba(52,104,80,.18);
          --card: rgba(249,252,248,.76); --water: #CDE3E6; --bank: #8FB59E;
          --art: #4F8A6C; --art-op: .46;
          --t0: #0C2A21; --t1: #17443A; --t2: #296152; --t3: #41826B;
          --glow: rgba(255,244,190,.6);
          --panel: linear-gradient(165deg, #174236 0%, #0C2A21 62%, #0B241D 100%);
        }
        .pbna *, .pbna *::before, .pbna *::after { box-sizing: border-box; }
        :where(.pbna) :where(p, h1, h2, h3, ul, ol) { margin: 0; padding: 0; }
        :where(.pbna) :where(ul, ol) { list-style: none; }
        :where(.pbna) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
        .pbna button:focus-visible, .pbna a:focus-visible { outline: 2px solid var(--goldink); outline-offset: 3px; border-radius: 6px; }

        /* the top merge: night into dawn into paper */
        .pbna-dawn {
          position: absolute; top: 0; left: 0; right: 0; height: var(--hh); z-index: -1;
          background: linear-gradient(180deg, rgba(10,22,40,0) 0%, #0D1B36 12%, #1F2849 25%, #40365A 38%, #7B5262 50%, #BC7F66 62%, #E3B07C 73%, #F3D7A6 84%, #F9ECD0 93%, #FBF7EE 100%);
        }
        .pbna-look-green .pbna-dawn {
          background: linear-gradient(180deg, rgba(10,22,40,0) 0%, #0B2233 13%, #0F3440 26%, #1E5050 39%, #437A68 52%, #7FAA8A 64%, #B5D3B0 76%, #DAEBD2 87%, #E8F2E6 94%, #EEF4EE 100%);
        }
        .pbna-dawn-img {
          position: absolute; top: 0; bottom: 0; left: 50%; width: min(100%, 1692px); transform: translateX(-50%);
          background: url('/images/purposebased/hero-bg.webp') 80% 50% / cover no-repeat;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 9%, #000 20%, #000 50%, rgba(0,0,0,.72) 60%, rgba(0,0,0,.3) 74%, transparent 90%);
          mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 9%, #000 20%, #000 50%, rgba(0,0,0,.72) 60%, rgba(0,0,0,.3) 74%, transparent 90%);
        }
        @media (min-width: 700px) { .pbna { --hh: 580px; } .pbna-dawn-img { background-position: 50% 50%; } }
        @media (min-width: 1700px) {
          .pbna-dawn-img {
            -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 9%, #000 20%, #000 50%, rgba(0,0,0,.72) 60%, rgba(0,0,0,.3) 74%, transparent 90%), linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
            mask-image: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,.5) 9%, #000 20%, #000 50%, rgba(0,0,0,.72) 60%, rgba(0,0,0,.3) 74%, transparent 90%), linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%);
            -webkit-mask-composite: source-in; mask-composite: intersect;
          }
        }
        .pbna-dawn-glow {
          position: absolute; left: 50%; bottom: -150px; width: 760px; height: 380px; margin-left: -380px; border-radius: 50%;
          background: radial-gradient(closest-side, rgba(255,240,196,.95), rgba(255,226,160,.5) 45%, transparent 72%);
        }
        .pbna-look-green .pbna-dawn-glow { background: radial-gradient(closest-side, rgba(255,250,214,.98), rgba(250,240,170,.5) 45%, transparent 72%); }
        .pbna-ray { display: none; }
        .pbna-look-green .pbna-ray {
          display: block; position: absolute; left: 24%; top: calc(var(--hh) * .5 - 190px); width: 90px; height: 190px; margin-left: -45px;
          background: linear-gradient(180deg, rgba(255,251,222,0) 12%, rgba(255,248,200,.5) 100%);
          transform-origin: 50% 100%; filter: blur(12px); opacity: .45;
        }
        .pbna-look-green .pbna-ray.r1 { transform: rotate(-34deg); }
        .pbna-look-green .pbna-ray.r2 { transform: rotate(2deg); width: 60px; }
        .pbna-look-green .pbna-ray.r3 { transform: rotate(36deg); width: 80px; }
        .pbna-look-green .pbna-ray.r4 { transform: rotate(64deg); }

        .pbna-motes { display: none; }
        .pbna-look-green .pbna-motes { display: block; position: absolute; inset: 300px 0 200px; z-index: -1; pointer-events: none; }
        .pbna-motes i { position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,252,226,1), rgba(255,240,170,.55) 55%, transparent 72%); box-shadow: 0 0 10px 3px rgba(255,246,196,.6); opacity: .8; }

        /* layout */
        .pbna-sec { position: relative; padding: 46px 0 34px; }
        .pbna-in { position: relative; max-width: 560px; margin: 0 auto; padding: 0 22px; }
        .pbna-c { text-align: center; }

        /* background mandalas */
        .pbna-m { position: absolute; z-index: -1; width: 600px; height: 600px; color: var(--art); opacity: var(--art-op); pointer-events: none; transform: translate3d(0, var(--drift, 0px), 0); }
        .pbna-m svg { display: block; width: 100%; height: 100%; }
        .pbna-m-r { left: calc(50% + 40px); top: 4px; }
        .pbna-m-l { right: calc(50% + 40px); top: 40px; }
        .pbna-m-c { left: 50%; margin-left: -300px; top: 210px; }
        .pbna-m-low { top: auto; bottom: 40px; }
                @media (min-width: 900px) {
          .pbna-m { width: 720px; height: 720px; }
          .pbna-m-r { left: calc(50% + 190px); }
          .pbna-m-l { right: calc(50% + 190px); }
          .pbna-m-c { margin-left: -360px; }
        }

        /* type */
        .pbna-eyebrow, .pbna-label {
          font-size: 12px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: var(--goldink); margin-bottom: 12px;
        }
        .pbna-h1 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-weight: 500; font-size: clamp(36px, 9.6vw, 54px); line-height: 1.04; letter-spacing: -.012em; color: var(--ink); text-wrap: balance; }
        .pbna-h2 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-weight: 500; font-size: clamp(31px, 7.6vw, 40px); line-height: 1.1; letter-spacing: -.008em; color: var(--ink); margin-bottom: 20px; text-wrap: balance; }
        .pbna-h2-sm { font-size: 28px; margin-bottom: 14px; }
        .pbna-h3 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-weight: 600; font-size: 26px; line-height: 1.15; color: var(--ink); margin: 40px 0 8px; }
        .pbna-gap { margin-top: 40px; }
        .pbna-lead { font-size: 18.5px; line-height: 1.5; color: var(--body); margin-top: 16px; text-wrap: pretty; }
        .pbna-body p { font-size: 17px; line-height: 1.72; margin-bottom: 16px; text-wrap: pretty; }
        .pbna-body p:last-child { margin-bottom: 0; }
        .pbna-fine { font-size: 13.5px; line-height: 1.6; color: var(--muted); margin-top: 16px; }
        .pbna-fine a { color: var(--goldink); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .pbna-caption { font-size: 15px; line-height: 1.7; color: var(--muted); margin-top: 18px; text-align: center; text-wrap: pretty; }

        .pbna-div { display: block; width: 240px; max-width: 70%; margin: 0 auto 40px; color: var(--goldink); opacity: .85; }

        /* hero */
        .pbna-sec.pbna-hero { padding-top: calc(var(--hh) * .84); text-align: center; }
        .pbna-hero .pbna-eyebrow { color: #6E5212; }
        .pbna-look-green .pbna-hero .pbna-eyebrow { color: #33543A; }
        .pbna .pbna-stores { --bh: clamp(42px, 12.4vw, 58px); flex-direction: row; flex-wrap: nowrap; justify-content: center; align-items: center; gap: 12px; width: auto; margin-top: 26px; }
        .pbna-private {
          display: flex; align-items: center; gap: 12px; text-align: left; margin: 28px auto 0; max-width: 430px; padding: 13px 18px 13px 14px;
          font-size: 15px; line-height: 1.4; color: var(--ink);
          background: var(--card); border: 1px solid var(--line); border-radius: 16px;
          box-shadow: 0 1px 0 rgba(255,255,255,.8) inset, 0 10px 30px -18px rgba(10,22,40,.35);
        }
        .pbna-private b { font-weight: 700; display: block; }
        .pbna-private-ic { flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; color: var(--goldink); background: radial-gradient(circle at 35% 30%, #fff, rgba(196,168,90,.22)); border: 1px solid var(--line); }
        .pbna-free { font-size: 14px; color: var(--muted); margin-top: 14px; letter-spacing: .02em; }

        /* the stat */
        .pbna-sec-stat { padding-top: 26px; }
        .pbna-stat { position: relative; text-align: center; padding: 30px 22px 26px; background: var(--card); border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 24px 50px -34px rgba(10,22,40,.4); }
        .pbna-stat::before { content: ''; position: absolute; inset: 6px; border: 1px solid var(--hair); border-radius: 17px; pointer-events: none; }
        .pbna-stat-dial { position: relative; width: 224px; height: 224px; margin: 0 auto 18px; }
        .pbna-stat-dial svg { width: 100%; height: 100%; display: block; }
        .pbna-stat-rings { color: var(--goldink); opacity: .5; }
        .pbna-stat-p { fill: rgba(138,106,31,.13); transition: fill .35s ease; }
        .pbna-look-green .pbna-stat-p { fill: rgba(52,104,80,.14); }
        .pbna-stat-p.on { fill: var(--amber); }
        .pbna-stat-num { position: absolute; inset: 0; display: grid; place-items: center; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 74px; line-height: 1; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
        .pbna-stat-num small { font-size: .5em; vertical-align: .55em; margin-left: 2px; color: var(--amber); }
        .pbna-stat-text { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 23px; line-height: 1.28; color: var(--ink); max-width: 400px; margin: 0 auto; text-wrap: balance; }
        .pbna-stat-src { font-size: 12.5px; color: var(--muted); margin-top: 14px; letter-spacing: .01em; }

        /* the level map */
        .pbna-sec-levels { padding-top: 30px; }
        .pbna-game { --node: 78px; --off: 50px; margin-top: 6px; }
        .pbna-hud {
          position: relative; padding: 12px 16px 10px; margin: 0 -4px 26px;
          background: color-mix(in srgb, var(--p2) 88%, transparent); border: 1px solid var(--line); border-radius: 16px;
          -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          box-shadow: 0 14px 30px -22px rgba(10,22,40,.45);
        }
        .pbna-hud-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
        .pbna-hud-row b { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 22px; letter-spacing: 0; color: var(--ink); font-weight: 600; font-variant-numeric: lining-nums; }
        .pbna-xp { position: relative; height: 10px; margin-top: 6px; border-radius: 99px; background: rgba(10,22,40,.08); border: 1px solid var(--line); overflow: hidden; }
        .pbna-xp-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 99px; background: linear-gradient(90deg, #B85C2A, #D9A446 45%, #F0D98C); transition: width .9s cubic-bezier(.2,.8,.2,1); }
        .pbna-xp-fill::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,.65) 50%, transparent 70%); background-size: 220% 100%; }
        .pbna-xp i { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(10,22,40,.22); }
        .pbna-hud-hint { font-size: 13.5px; color: var(--body); margin-top: 8px; text-align: center; }
        .pbna-hud-hint.is-nudge { color: var(--amber); font-weight: 600; }

        .pbna-map { position: relative; }
        .pbna-lv, .pbna-lake { position: relative; display: grid; grid-template-columns: calc(var(--node) + var(--off) + 14px) 1fr; align-items: start; padding-bottom: 34px; min-height: 148px; }
        .pbna-lv-rail { position: relative; z-index: 2; }
        .pbna-node { position: relative; display: block; width: var(--node); height: var(--node); border-radius: 50%; }
        .pbna .pbna-node:focus-visible { border-radius: 50%; }
        .pbna-lv-alt .pbna-node { margin-left: var(--off); }
        .pbna-node svg { display: block; width: 100%; height: 100%; overflow: visible; }

        .pbna-river { position: absolute; z-index: 0; left: calc(var(--node) / 2); top: calc(var(--node) / 2); width: var(--off); height: 100%; overflow: visible; fill: none; pointer-events: none; }
        .pbna-river-bank { stroke: var(--bank); stroke-width: 19; stroke-linecap: round; opacity: .75; }
        .pbna-river-water { stroke: var(--water); stroke-width: 16.500; stroke-linecap: round; }
        .pbna-river-ripple { stroke: rgba(255,255,255,.9); stroke-width: 1.200; stroke-dasharray: 3 13; stroke-linecap: round; }
        .pbna-river-lit { clip-path: inset(-20px -60px 110% -60px); transition: clip-path 1.300s cubic-bezier(.4,0,.2,1) .25s; }
        .pbna-river-lit.on { clip-path: inset(-20px -60px -20px -60px); }
        .pbna-river-glow { stroke: rgba(240,205,120,.55); stroke-width: 16.500; stroke-linecap: round; }
        .pbna-river-gold { stroke: #C99A3C; stroke-width: 2; stroke-dasharray: 1 7; stroke-linecap: round; }

        /* the lotus node, as a bud and in bloom */
        .pbna-ln-halo { fill: none; stroke: var(--goldink); stroke-width: 1; opacity: 0; }
        .pbna-ln-pad { fill: var(--p2); stroke: var(--line); stroke-width: 1; }
        .pbna-ln-l1 path, .pbna-ln-l2 path, .pbna-ln-l3 path { stroke: var(--goldink); stroke-width: .9; transition: fill .8s ease, stroke .8s ease; }
        .pbna-ln-l1, .pbna-ln-l2, .pbna-ln-l3 { transition: transform 1s cubic-bezier(.3,1.5,.5,1), opacity .6s ease; }
        .pbna-ln-l3 path { fill: #F6E3AE; } .pbna-ln-l2 path { fill: #FBEFCB; } .pbna-ln-l1 path { fill: #E9BE6C; }
        .pbna-ln-l2 { transition-delay: .12s; } .pbna-ln-l1 { transition-delay: .24s; }
        .pbna-ln-core { fill: var(--ink); stroke: #F0D98C; stroke-width: 1.200; transition: fill .6s ease; }
        .pbna-ln-num { font-family: 'Cormorant Garamond', Georgia, serif; font-size: 16px; font-weight: 600; fill: #FBF3DC; font-variant-numeric: lining-nums; }

        .is-locked .pbna-ln-l3, .is-ready .pbna-ln-l3 { transform: scale(.5) rotate(-38deg); }
        .is-locked .pbna-ln-l2, .is-ready .pbna-ln-l2 { transform: scale(.56) rotate(-20deg); }
        .is-locked .pbna-ln-l1, .is-ready .pbna-ln-l1 { transform: scale(.72); }
        .is-locked .pbna-ln-l1 path, .is-locked .pbna-ln-l2 path, .is-locked .pbna-ln-l3 path { fill: var(--p1); stroke: var(--muted); }
        .is-locked .pbna-ln-core { fill: var(--muted); stroke: var(--p2); }
        .is-locked .pbna-node { opacity: .8; }
        .is-ready .pbna-ln-halo { opacity: .7; }
        .is-open .pbna-node { filter: drop-shadow(0 6px 14px rgba(190,140,40,.45)); }

        .pbna-xp-pop { position: absolute; left: 50%; top: -6px; transform: translate(-50%, -100%); white-space: nowrap; font-size: 12px; font-weight: 700; letter-spacing: .08em; color: var(--amber); opacity: 0; pointer-events: none; }

        .pbna-lv-card { position: relative; z-index: 1; padding: 14px 16px 15px; border-radius: 16px; border: 1px solid var(--hair); background: color-mix(in srgb, var(--p2) 55%, transparent); transition: background .6s ease, border-color .6s ease, box-shadow .6s ease; cursor: pointer; }
        .is-locked .pbna-lv-card { cursor: default; }
        .is-ready .pbna-lv-card { border-color: var(--line); background: var(--card); }
        .is-open .pbna-lv-card { border-color: var(--gold); background: var(--p2); box-shadow: 0 18px 36px -26px rgba(10,22,40,.5); cursor: default; }
        .pbna-lv-kicker { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; font-size: 11.500px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--goldink); }
        .pbna-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 99px; font-size: 10.500px; letter-spacing: .1em; color: var(--muted); background: rgba(10,22,40,.06); }
        .pbna-chip-ready { color: #fff; background: var(--amber); }
        .pbna-chip-open { color: var(--ink); background: rgba(196,168,90,.3); }
        .pbna-lv-name { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 25px; line-height: 1.1; color: var(--ink); margin-top: 5px; }
        .is-locked .pbna-lv-name { color: var(--muted); }
        .pbna-fold { display: grid; grid-template-rows: 0fr; visibility: hidden; opacity: 0; transition: grid-template-rows .7s cubic-bezier(.3,.8,.3,1), opacity .6s ease .15s, visibility 0s linear .7s; }
        .pbna-fold > div { overflow: hidden; min-height: 0; }
        .is-open > .pbna-lv-card .pbna-fold, .is-open > .pbna-fold { grid-template-rows: 1fr; visibility: visible; opacity: 1; transition-delay: 0s, .15s, 0s; }
        .pbna-lv-body { font-size: 15px; line-height: 1.58; margin-top: 8px; color: var(--body); }
        .pbna-badge { display: inline-flex; align-items: center; gap: 10px; margin-top: 12px; padding: 6px 16px 6px 6px; border-radius: 99px; background: linear-gradient(120deg, #FBEFC9, #F1D58E); border: 1px solid #C9A64E; color: #0A1628; box-shadow: 0 1px 0 rgba(255,255,255,.8) inset; }
        .pbna-badge-ic { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; background: #0A1628; color: #F0D98C; flex: none; }
        .pbna-badge small { display: block; font-size: 9.500px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #6B5215; line-height: 1.2; }
        .pbna-badge span:last-child { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 18px; line-height: 1.1; }

        .pbna-lake { min-height: 0; padding-bottom: 0; align-items: center; }
        .pbna-lake-bloom { position: relative; width: 104px; height: 104px; margin-left: calc(var(--off) + var(--node) / 2 - 52px); border-radius: 50%; background: radial-gradient(circle, var(--water) 0 58%, transparent 60%); }
        .pbna-lake-rays { position: absolute; inset: -34px; width: auto; height: auto; color: var(--goldink); opacity: .28; transition: opacity 1.200s ease; }
        .pbna-lake-lotus { position: absolute; inset: 14px; overflow: visible; }
        .pbna-lake-lotus .pbna-ln-pad, .pbna-lake-lotus .pbna-ln-halo { display: none; }
        .pbna-lake-lotus .pbna-ln-l3 { transform: scale(.5) rotate(-38deg); } .pbna-lake-lotus .pbna-ln-l2 { transform: scale(.56) rotate(-20deg); } .pbna-lake-lotus .pbna-ln-l1 { transform: scale(.72); }
        .pbna-lake-lotus path { fill: var(--p1); }
        .pbna-lake-lotus .pbna-ln-core { fill: var(--goldink); }
        .is-done .pbna-lake-lotus .pbna-ln-l1, .is-done .pbna-lake-lotus .pbna-ln-l2, .is-done .pbna-lake-lotus .pbna-ln-l3 { transform: none; transition-delay: 1.300s; }
        .is-done .pbna-lake-lotus .pbna-ln-l3 path { fill: #F6E3AE; } .is-done .pbna-lake-lotus .pbna-ln-l2 path { fill: #FBEFCB; } .is-done .pbna-lake-lotus .pbna-ln-l1 path { fill: #E9BE6C; }
        .is-done .pbna-lake-rays { opacity: .95; color: #C99A3C; transition-delay: 1.300s; }
        .is-done .pbna-lake-bloom { background: radial-gradient(circle, #FFF3CF 0 40%, rgba(240,205,120,.55) 58%, transparent 72%); box-shadow: 0 0 60px 18px rgba(240,205,120,.55); transition: box-shadow 1.200s ease 1.300s, background 1.200s ease 1.300s; }
        .pbna-lake-text { padding-left: 16px; font-size: 15px; line-height: 1.55; color: var(--muted); }
        .pbna-lake-title { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 24px; color: var(--ink); line-height: 1.15; margin-bottom: 4px; }
        .is-done .pbna-lake-text { color: var(--body); }
        .is-done .pbna-lake-title { color: var(--goldink); }
        .pbna-link-btn { margin-top: 8px; font-size: 13px; font-weight: 600; color: var(--goldink); text-decoration: underline; text-underline-offset: 3px; min-height: 32px; }
        .pbna-game-foot { margin-top: 44px; text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 23px; color: var(--ink); }

        /* story */
        .pbna-sec-story { padding: 64px 0 56px; }
        .pbna-story { position: relative; padding-left: 26px; }
        .pbna-story::before { content: ''; position: absolute; left: 5px; top: 14px; bottom: 26px; width: 1px; background: linear-gradient(180deg, transparent, var(--goldink) 8%, var(--goldink) 88%, var(--amber)); opacity: .55; }
        .pbna-sl { position: relative; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 500; font-size: clamp(25px, 6.4vw, 31px); line-height: 1.2; color: var(--ink); margin-bottom: 30px; margin-left: var(--in, 0px); text-wrap: balance; }
        .pbna-sl::before { content: ''; position: absolute; top: .56em; left: calc(-24px - var(--in, 0px)); width: 7px; height: 7px; border-radius: 50%; background: var(--p0); border: 1px solid var(--goldink); }
        .pbna-sl::after { content: ''; position: absolute; top: calc(.56em + 3px); left: calc(-16px - var(--in, 0px)); width: calc(8px + var(--in, 0px)); height: 1px; background: var(--goldink); opacity: .5; }
        .pbna-sl-1 { --in: 34px; } .pbna-sl-2 { --in: 14px; } .pbna-sl-3 { --in: 48px; } .pbna-sl-4 { --in: 22px; }
        .pbna-sl-5 { font-weight: 600; font-size: clamp(31px, 8vw, 40px); margin: 44px 0 0; color: var(--goldink); }
        .pbna-look-beige .pbna-sl-5 { background: linear-gradient(100deg, #7A5A12, #B8902F 45%, #8A6A1F); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .pbna-sl-5::before { width: 11px; height: 11px; left: -26px; background: var(--amber); border-color: var(--amber); box-shadow: 0 0 0 5px rgba(184,92,42,.16); }
        .pbna-sl-5::after { display: none; }

        /* prose pieces */
        .pbna-dropcap::first-letter { float: left; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 74px; line-height: .78; padding: 6px 10px 0 0; color: var(--amber); }
        .pbna-pull { position: relative; margin-top: 30px; padding: 24px 6px; text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: clamp(25px, 6.2vw, 30px); line-height: 1.2; color: var(--ink); text-wrap: balance; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .pbna-pull::before, .pbna-pull::after { content: ''; position: absolute; left: 50%; width: 9px; height: 9px; margin-left: -4.500px; transform: rotate(45deg); background: var(--p0); border: 1px solid var(--goldink); }
        .pbna-pull::before { top: -5px; } .pbna-pull::after { bottom: -5px; }

        .pbna-plate { position: relative; padding: 38px 26px 34px; border-radius: 24px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 30px 60px -40px rgba(10,22,40,.45); }
        .pbna-plate::before { content: ''; position: absolute; inset: 7px; border: 1px solid var(--hair); border-radius: 18px; pointer-events: none; }
        .pbna-plate::after { content: ''; position: absolute; left: 50%; top: -6px; width: 11px; height: 11px; margin-left: -5.500px; transform: rotate(45deg); background: var(--gold); box-shadow: 0 0 0 4px var(--p0); }

        .pbna-walk li { display: grid; grid-template-columns: 46px 1fr; align-items: baseline; gap: 4px; padding: 15px 0; border-bottom: 1px solid var(--hair); font-size: 17px; line-height: 1.45; color: var(--ink); }
        .pbna-walk li:last-child { border-bottom: 0; }
        .pbna-walk-n { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 24px; color: var(--amber); }

        /* diagrams */
        .pbna-caption-lg { font-size: 17px; line-height: 1.65; color: var(--body); max-width: 460px; margin: 22px auto 0; }
        .pbna-dia { margin: 8px auto 0; }
        .pbna-dia svg { display: block; width: 100%; height: auto; overflow: visible; }
        .pbna-mas { max-width: 440px; color: var(--goldink); }
        .pbna-mas-face { fill: var(--goldink); stroke: var(--goldink); stroke-width: 1; stroke-linejoin: round; }
        .pbna-mas-t0 .pbna-mas-face { fill-opacity: .12; } .pbna-mas-t1 .pbna-mas-face { fill-opacity: .2; }
        .pbna-mas-t2 .pbna-mas-face { fill-opacity: .3; } .pbna-mas-t3 .pbna-mas-face { fill-opacity: .42; }
        .pbna-mas-t4 .pbna-mas-face { fill: #E3B74E; fill-opacity: 1; stroke: #8A6A1F; filter: drop-shadow(0 0 10px rgba(240,200,100,.9)); }
        .pbna-mas-lead { fill: none; stroke: var(--goldink); stroke-width: 1; stroke-dasharray: 1 4; stroke-linecap: round; }
        .pbna-mas-dot { fill: var(--goldink); }
        .pbna-mas text { font-family: 'DM Sans', system-ui, sans-serif; font-size: 13.500px; font-weight: 500; fill: var(--ink); }
        .pbna-mas-t4 text { font-weight: 700; fill: var(--amber); }
        .pbna-mas-t4 .pbna-mas-dot { fill: var(--amber); }

        .pbna-iki { max-width: 420px; color: var(--goldink); }
        .pbna-iki-ring { opacity: .6; }
        .pbna-iki-c { mix-blend-mode: multiply; }
        .pbna-iki-c.pbna-iki-love { fill: rgba(222,138,96,.36); } .pbna-iki-c.pbna-iki-good { fill: rgba(224,186,84,.42); }
        .pbna-iki-c.pbna-iki-need { fill: rgba(112,170,140,.38); } .pbna-iki-c.pbna-iki-earn { fill: rgba(92,122,178,.3); }
        .pbna-iki-o { fill: none; stroke: var(--goldink); stroke-width: 1; opacity: .75; }
        .pbna-iki-glow { fill: #FFF8E0; stroke: #C9A04A; stroke-width: 1; filter: drop-shadow(0 0 12px rgba(245,210,120,.95)); }
        .pbna-iki-word { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 700; font-size: 23px; fill: #0A1628; }
        .pbna-iki-label { font-family: 'DM Sans', system-ui, sans-serif; font-size: 13.500px; font-weight: 600; fill: var(--ink); }

        .pbna-quote { margin: 0; padding: 12px 0 4px; text-align: center; }
        .pbna-quote-mark { display: block; margin: 0 auto 18px; color: var(--gold); }
        .pbna-quote blockquote { margin: 0; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(30px, 7.8vw, 42px); line-height: 1.12; letter-spacing: -.01em; color: var(--ink); text-wrap: balance; }
        .pbna-quote em { font-style: italic; font-weight: 600; color: var(--amber); }
        .pbna-quote figcaption { margin-top: 22px; font-size: 12.500px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); }
        .pbna-quote figcaption::before { content: ''; display: block; width: 44px; height: 1px; margin: 0 auto 14px; background: var(--goldink); }

        .pbna-body .pbna-aside { font-size: 15px; line-height: 1.65; color: var(--muted); padding-left: 16px; border-left: 2px solid var(--gold); margin-top: 22px; }
        .pbna-pillars { display: grid; gap: 14px; }
        .pbna-pillar { display: grid; grid-template-columns: 68px 1fr; gap: 16px; align-items: center; padding: 18px 20px 18px 16px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 20px 40px -32px rgba(10,22,40,.4); }
        .pbna-pillar-ic { width: 68px; height: 68px; border-radius: 50%; display: grid; place-items: center; color: var(--goldink); background: radial-gradient(circle at 35% 30%, #fff, rgba(196,168,90,.24)); border: 1px solid var(--line); }
        .pbna-pillar h3 { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 27px; line-height: 1.05; color: var(--ink); }
        .pbna-pillar p { font-size: 15.500px; line-height: 1.5; margin-top: 4px; }
        .pbna-arch { margin: 52px auto 0; max-width: 400px; padding: 7px; border: 1px solid var(--gold); border-radius: 240px 240px 20px 20px; background: var(--p2); box-shadow: 0 30px 60px -36px rgba(10,22,40,.6); }
        .pbna-arch img { display: block; width: 100%; aspect-ratio: 4 / 4.400; object-fit: cover; object-position: 50% 60%; border-radius: 233px 233px 14px 14px; }
        .pbna-lv-img { margin-top: 10px; aspect-ratio: 16 / 10; border-radius: 12px; overflow: hidden; background: #0A1628; border: 1px solid var(--gold); }
        .pbna-lv-img img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.24); }

        /* pyramid */
        .pbna-pyr { margin: 26px auto 0; max-width: 430px; color: var(--goldink); }
        .pbna-pyr svg { display: block; width: 100%; height: auto; overflow: visible; }
        .pbna-pyr-face { stroke: none; }
        .pbna-pyr-edge { fill: none; stroke: rgba(255,255,255,.35); stroke-width: 1; }
        .pbna-pyr-t0 .pbna-pyr-face { fill: var(--t0); }
        .pbna-pyr-t1 .pbna-pyr-face { fill: var(--t1); }
        .pbna-pyr-t2 .pbna-pyr-face { fill: var(--t2); }
        .pbna-pyr-t3 .pbna-pyr-face { fill: var(--t3); }
        .pbna-pyr-t4 .pbna-pyr-face { fill: #E3BD62; }
        .pbna-pyr-t4 .pbna-pyr-edge { stroke: #8A6A1F; }
        .pbna-pyr text { font-family: 'DM Sans', system-ui, sans-serif; font-size: 13.500px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; fill: #FBF3DC; }
        .pbna-pyr-t4 text { fill: #0A1628; }

        /* quiz */
        .pbna-quiz { position: relative; margin-top: 8px; padding: 22px 18px 24px; border-radius: 26px; background: var(--panel); color: #DCE4EF; border: 1px solid rgba(240,217,140,.5); box-shadow: 0 40px 70px -40px rgba(10,22,40,.75), 0 0 0 6px rgba(196,168,90,.12); overflow: hidden; }
        .pbna-quiz::before { content: ''; position: absolute; inset: 0; background: radial-gradient(70% 45% at 50% 0%, rgba(240,205,120,.2), transparent 70%); pointer-events: none; }
        .pbna-quiz-corner { position: absolute; width: 22px; height: 22px; border: 1px solid rgba(240,217,140,.6); pointer-events: none; }
        .pbna-quiz-corner.c1 { left: 9px; top: 9px; border-right: 0; border-bottom: 0; border-top-left-radius: 14px; }
        .pbna-quiz-corner.c2 { right: 9px; top: 9px; border-left: 0; border-bottom: 0; border-top-right-radius: 14px; }
        .pbna-quiz-corner.c3 { left: 9px; bottom: 9px; border-right: 0; border-top: 0; border-bottom-left-radius: 14px; }
        .pbna-quiz-corner.c4 { right: 9px; bottom: 9px; border-left: 0; border-top: 0; border-bottom-right-radius: 14px; }
        .pbna-quiz-hud { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; padding: 0 8px 16px; border-bottom: 1px solid rgba(240,217,140,.22); }
        .pbna-quiz-stat { display: flex; flex-direction: column; font-size: 10.500px; }
        .pbna-quiz-stat small { font-size: inherit; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: #9FB0C6; }
        .pbna-quiz-stat b { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 32px; line-height: 1; color: #F0D98C; font-variant-numeric: lining-nums; }
        .pbna-quiz-stat-r { text-align: right; align-items: flex-end; }
        .pbna-quiz-stat b.is-hot { color: #F2A65A; text-shadow: 0 0 18px rgba(242,166,90,.7); }
        .pbna-pips { display: flex; gap: 8px; }
        .pbna-pip { width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgba(240,217,140,.55); transition: background .4s ease, transform .4s ease, border-color .4s; }
        .pbna-pip.is-now { transform: scale(1.25); background: rgba(240,217,140,.25); box-shadow: 0 0 0 4px rgba(240,217,140,.14); }
        .pbna-pip.is-right { background: #F0D98C; border-color: #F0D98C; }
        .pbna-pip.is-wrong { background: #B85C2A; border-color: #D98357; }
        .pbna-round { position: relative; }
        .pbna-q-count { margin-top: 18px; font-size: 11px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: #9FB0C6; text-align: center; }
        .pbna-q-text { margin: 8px 4px 20px; text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: clamp(23px, 5.8vw, 27px); line-height: 1.2; color: #FBF3DC; text-wrap: balance; }
        .pbna-bubbles { display: grid; gap: 12px; padding: 0 2px; }
        .pbna .pbna-bub { position: relative; display: block; width: calc(100% - 18px); text-align: left; border-radius: 99px; }
        .pbna .pbna-bub:nth-child(even) { margin-left: 18px; }
        .pbna .pbna-bub:focus-visible { outline-color: #F0D98C; border-radius: 99px; }
        .pbna-bub-in { position: relative; z-index: 1; display: flex; align-items: center; gap: 13px; min-height: 58px; padding: 7px 20px 7px 7px; border-radius: 99px; border: 1px solid rgba(240,217,140,.6); background: radial-gradient(120% 140% at 12% 0%, rgba(255,255,255,.2), rgba(255,255,255,.05) 46%, rgba(240,217,140,.1)); box-shadow: inset 0 1px 0 rgba(255,255,255,.3), inset 0 -10px 18px -12px rgba(240,217,140,.4), 0 10px 22px -14px rgba(0,0,0,.7); transition: transform .35s cubic-bezier(.3,1.4,.5,1), opacity .4s ease, background .35s ease, border-color .35s ease, box-shadow .35s ease; }
        .pbna-bub:hover:enabled .pbna-bub-in { border-color: #F0D98C; background: radial-gradient(120% 140% at 12% 0%, rgba(255,255,255,.3), rgba(255,255,255,.09) 46%, rgba(240,217,140,.2)); }
        .pbna-bub:active:enabled .pbna-bub-in { transform: scale(.97); }
        .pbna-bub-letter { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 22px; color: #0A1628; background: radial-gradient(circle at 34% 28%, #FFF7DA, #F0D98C 55%, #C9A04A); box-shadow: 0 2px 8px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.8); transition: background .3s ease; }
        .pbna-bub-text { font-size: 16px; line-height: 1.25; color: #F5EEDC; font-weight: 500; }
        .pbna-bub:disabled { cursor: default; }
        .pbna-bub.is-flat .pbna-bub-in { transform: scale(.93); opacity: .38; box-shadow: none; }
        .pbna-bub.is-right .pbna-bub-in { border-color: #FFF1BD; background: linear-gradient(120deg, #F6E3A4, #E5BE5E 55%, #F3DB95); box-shadow: 0 0 0 4px rgba(240,217,140,.22), 0 0 34px rgba(240,205,120,.55); }
        .pbna-bub.is-right .pbna-bub-text { color: #0A1628; font-weight: 700; }
        .pbna-bub.is-right .pbna-bub-letter { background: #0A1628; color: #F0D98C; box-shadow: none; }
        .pbna-bub.is-wrong .pbna-bub-in { border-color: #E08C5E; background: rgba(184,92,42,.3); box-shadow: none; }
        .pbna-bub.is-wrong .pbna-bub-letter { background: #B85C2A; color: #fff; box-shadow: none; }
        .pbna-bub.is-wrong .pbna-bub-text { text-decoration: line-through; text-decoration-color: rgba(255,255,255,.5); }
        .pbna-pop-ring { position: absolute; inset: 0; border-radius: 99px; border: 2px solid #F0D98C; opacity: 0; pointer-events: none; }
        .is-wrong .pbna-pop-ring { border-color: #E08C5E; }
        .pbna-spray { position: absolute; left: 50%; top: 50%; width: 0; height: 0; z-index: 2; pointer-events: none; }
        .pbna-spray i { position: absolute; left: 0; top: 0; border-radius: 50%; background: #FFE9A8; box-shadow: 0 0 8px 2px rgba(255,220,130,.8); opacity: 0; }
        .pbna-spray i:nth-child(3n) { background: #F2A65A; border-radius: 1px; }
        .pbna-after { min-height: 8px; }
        .pbna-verdict { margin-top: 20px; text-align: center; font-size: 12px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #F0D98C; }
        .pbna-note { margin: 8px 6px 0; text-align: center; font-size: 15.500px; line-height: 1.6; color: #DCE4EF; text-wrap: pretty; }
        .pbna-next, .pbna-ghost { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 18px auto 0; min-height: 50px; padding: 0 28px; border-radius: 99px; font-size: 15.500px; font-weight: 700; letter-spacing: .02em; }
        .pbna .pbna-next { color: #0A1628; background: linear-gradient(120deg, #F6E3A4, #E5BE5E); box-shadow: 0 12px 26px -12px rgba(240,205,120,.8); transition: transform .2s ease; }
        .pbna .pbna-next:hover { transform: translateY(-2px); }
        .pbna .pbna-next:focus-visible, .pbna .pbna-ghost:focus-visible { outline-color: #F0D98C; border-radius: 99px; }
        .pbna .pbna-ghost { color: #F0D98C; border: 1px solid rgba(240,217,140,.6); min-height: 44px; font-weight: 600; }
        .pbna-result { position: relative; text-align: center; padding: 20px 6px 0; }
        .pbna-result-lotus { display: block; width: 112px; height: 112px; margin: 0 auto 6px; overflow: visible; filter: drop-shadow(0 0 22px rgba(240,205,120,.6)); }
        .pbna-result-lotus .pbna-ln-pad { fill: none; stroke: rgba(240,217,140,.4); }
        .pbna-result-lotus .pbna-ln-halo { opacity: .5; stroke: #F0D98C; }
        .pbna-result-lotus .pbna-ln-core { fill: #F0D98C; stroke: #0A1628; }
        .pbna-result-k { font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #9FB0C6; }
        .pbna-result-rank { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 54px; line-height: 1; margin-top: 4px; background: linear-gradient(100deg, #F6E3A4, #E5BE5E 50%, #FFF1C6); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .pbna-result-score { margin-top: 8px; font-size: 14px; color: #B9C6D8; }
        .pbna-result-line { margin: 18px auto 0; max-width: 400px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 22px; line-height: 1.3; color: #FBF3DC; text-wrap: balance; }
        .pbna-result .pbna-stores { margin-top: 22px; }

        /* placeholders */
        .pbna-ph { position: relative; padding: 34px 20px 26px; text-align: center; border: 1.500px dashed var(--amber); border-radius: 18px; color: var(--amber); font-size: 15px; line-height: 1.55; background: rgba(184,92,42,.05); }
        .pbna-ph-tag { position: absolute; top: -11px; left: 18px; padding: 2px 10px; font-size: 10.500px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #fff; background: var(--amber); border-radius: 99px; }
        .pbna-video { aspect-ratio: 16 / 9; display: grid; place-items: center; border-radius: 20px; color: #F0D98C; background: var(--panel); border: 1px solid var(--gold); box-shadow: 0 0 0 6px rgba(196,168,90,.14), 0 30px 60px -36px rgba(10,22,40,.6); }

        /* plans */
        .pbna-in-wide { max-width: 560px; }
        @media (min-width: 820px) { .pbna-in-wide { max-width: 800px; } }
        .pbna-tiers { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 8px; align-items: start; }
        .pbna-tier { position: relative; overflow: hidden; padding: 32px 26px; border-radius: 18px; border: 1px solid var(--line); background: linear-gradient(145deg, var(--p2) 0%, color-mix(in srgb, var(--p2) 70%, var(--p1)) 100%); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 24px 46px -34px rgba(10,22,40,.45); transition: transform .3s ease, border-color .3s ease; }
        .pbna-tier:hover { transform: translateY(-3px); border-color: var(--gold); }
        .pbna-tier-featured { border-color: #C4A85A; background: linear-gradient(150deg, #FFFCF1 0%, #FBF1D2 55%, #F6E4B2 100%); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 0 0 5px rgba(196,168,90,.14), 0 30px 56px -34px rgba(138,106,31,.6); }
        .pbna-look-green .pbna-tier-featured { background: linear-gradient(150deg, #FFFEF4 0%, #F7F3D4 55%, #EEE7B4 100%); }
        .pbna-tier-art { position: absolute; right: -96px; top: -96px; width: 260px; height: 260px; color: #8A6A1F; opacity: .3; pointer-events: none; }
        .pbna-tier-name { position: relative; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 34px; line-height: 1; color: var(--ink); margin-bottom: 14px; }
        .pbna-tier-featured .pbna-tier-name { color: #0A1628; }
        .pbna-price { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-size: 46px; line-height: 1; color: var(--goldink); }
        .pbna-price-note { font-size: 13px; letter-spacing: .04em; color: var(--muted); margin-top: 8px; }
        .pbna-plus-heading { font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 24px; line-height: 1.2; color: #7A5A12; }
        .pbna-list { margin-top: 20px; padding-top: 18px; border-top: 1px solid var(--hair); display: grid; gap: 10px; }
        .pbna-tier-featured .pbna-list { border-color: rgba(138,106,31,.3); }
        .pbna-list li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; font-size: 15.500px; line-height: 1.4; color: var(--ink); }
        .pbna-tier-featured .pbna-list li { color: #0A1628; }
        .pbna-list svg { width: 22px; height: 22px; padding: 5px; border-radius: 50%; color: var(--goldink); background: rgba(196,168,90,.22); }
        .pbna-tier-featured .pbna-list svg { color: #F6E3A4; background: #0A1628; }
        .pbna-pricing { max-width: 560px; margin: 34px auto 0; text-align: center; }
        .pbna-pricing p { font-size: 16.500px; line-height: 1.7; text-wrap: pretty; }
        .pbna-pricing .pbna-pricing-2 { margin-top: 24px; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-weight: 600; font-size: 22px; line-height: 1.3; color: var(--ink); text-wrap: balance; }
        .pbna-minis { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 20px; }
        .pbna-mini { display: block; line-height: 0; transition: transform .2s ease; }
        .pbna-mini:hover { transform: translateY(-2px); }
        .pbna-mini img { display: block; height: 40px; width: auto; }
        .pbna-mini-play img { height: 59.700px; margin: -9.700px; }
        .pbna-manual { max-width: 560px; margin: 30px auto 0; padding-top: 26px; border-top: 1px solid var(--line); text-align: center; font-family: 'Cormorant Garamond', Georgia, serif; font-style: italic; font-size: 22px; line-height: 1.3; color: var(--ink); text-wrap: balance; }

        /* faq */
        .pbna-faq { border-top: 1px solid var(--line); }
        .pbna-faq-item { border-bottom: 1px solid var(--line); }
        .pbna .pbna-faq-q { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; text-align: left; min-height: 64px; padding: 14px 2px; font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 23px; line-height: 1.2; color: var(--ink); }
        .pbna-faq-plus { flex: none; width: 32px; height: 32px; padding: 8px; border-radius: 50%; border: 1px solid var(--line); color: var(--goldink); transition: transform .35s ease, background .35s ease, color .35s ease; }
        .is-open .pbna-faq-plus { transform: rotate(45deg); background: var(--ink); color: #F0D98C; }
        .pbna-faq-a { font-size: 16.500px; line-height: 1.68; padding: 0 44px 20px 2px; text-wrap: pretty; }

        /* final */
        .pbna-final { text-align: center; padding: 96px 0 90px; }
        .pbna-final::before { content: ''; position: absolute; z-index: -1; left: 50%; top: 50%; width: 620px; height: 420px; margin: -210px 0 0 -310px; background: radial-gradient(closest-side, rgba(255,246,214,.95), var(--glow) 55%, transparent); }
        .pbna-m-final { top: 50%; margin-top: -300px; opacity: calc(var(--art-op) * 1.25); }
        @media (min-width: 900px) { .pbna-m-final { margin-top: -360px; } }
        .pbna-final-h { font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 500; font-style: italic; font-size: clamp(40px, 10.5vw, 58px); line-height: 1.02; letter-spacing: -.012em; color: var(--ink); text-wrap: balance; }
        .pbna-final .pbna-stores { margin-top: 32px; }

        /* references */
        .pbna-refs { padding: 10px 0 40px; }
        .pbna-refs .pbna-in { border-top: 1px solid var(--line); padding-top: 26px; }
        .pbna-refs li, .pbna-refs-note { font-size: 12.500px; line-height: 1.6; color: var(--muted); }
        .pbna-refs li { padding-left: 2em; text-indent: -2em; margin-bottom: 8px; overflow-wrap: anywhere; }
        .pbna-refs a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
        .pbna-refs-note { margin-top: 14px; }
        .pbna-dusk { height: 190px; background: linear-gradient(180deg, rgba(10,22,40,0) 0%, rgba(10,22,40,.08) 22%, rgba(10,22,40,.4) 55%, rgba(10,22,40,.82) 82%, #0A1628 100%); }

        @media (min-width: 700px) {
          .pbna-sec { padding: 60px 0 44px; }
          .pbna-game { --node: 88px; --off: 64px; }
          .pbna-body p { font-size: 17.500px; }
        }
        @media (max-width: 380px) {
          .pbna-in { padding: 0 18px; }
          .pbna-game { --node: 68px; --off: 40px; }
          .pbna-lv-name { font-size: 23px; }
        }

        /* motion: only for people who have not asked for less of it */
        @media (prefers-reduced-motion: no-preference) {
          .pbna-spin-a { animation: pbna-spin 260s linear infinite; }
          .pbna-spin-b { animation: pbna-spin 320s linear infinite reverse; }
          .pbna-breathe { animation: pbna-breathe 16s ease-in-out infinite; }
          .pbna-dawn-glow { animation: pbna-swell 12s ease-in-out infinite; }
          .pbna-look-green .pbna-ray { animation: pbna-ray 13s ease-in-out infinite; }
          .pbna-look-green .pbna-ray.r2 { animation-delay: -4s; } .pbna-look-green .pbna-ray.r3 { animation-delay: -8s; } .pbna-look-green .pbna-ray.r4 { animation-delay: -2s; }
          .pbna-motes i { animation: pbna-mote 18s ease-in-out infinite; }
          .pbna-div { animation: pbna-glimmer 9s ease-in-out infinite; }
          .pbna-xp-fill::after { animation: pbna-sheen 3.200s linear infinite; }
          .is-ready .pbna-ln-halo { animation: pbna-halo 2.200s ease-out infinite; transform-origin: 0 0; }
          .is-ready .pbna-node { animation: pbna-bob 3.600s ease-in-out infinite; }
          .pbna-xp-pop { animation: pbna-xp-pop 1.700s ease-out .2s both; }
          .pbna-hud-hint.is-nudge { animation: pbna-shake .5s ease; }
          .is-done .pbna-lake-rays { animation: pbna-spin 60s linear infinite; }
          .pbna-bub { animation: pbna-float 5.200s ease-in-out infinite; }
          .pbna-bub:nth-child(2) { animation-duration: 6.100s; animation-delay: -1.400s; }
          .pbna-bub:nth-child(3) { animation-duration: 5.600s; animation-delay: -2.800s; }
          .pbna-bub:nth-child(4) { animation-duration: 6.600s; animation-delay: -.700s; }
          .pbna-bub .pbna-bub-letter { animation: pbna-pulse 2.600s ease-in-out infinite; }
          .pbna-bub:nth-child(2) .pbna-bub-letter { animation-delay: -.6s; } .pbna-bub:nth-child(3) .pbna-bub-letter { animation-delay: -1.200s; } .pbna-bub:nth-child(4) .pbna-bub-letter { animation-delay: -1.800s; }
          .is-answered .pbna-bub, .is-answered .pbna-bub .pbna-bub-letter { animation: none; }
          .pbna-bub.is-burst .pbna-bub-in { animation: pbna-pop .6s cubic-bezier(.3,1.5,.5,1); }
          .pbna-bub.is-shown .pbna-bub-in { animation: pbna-pop .6s cubic-bezier(.3,1.5,.5,1) .35s both; }
          .pbna-bub.is-wrong .pbna-bub-in { animation: pbna-shake .5s ease; }
          .pbna-pop-ring { animation: pbna-ring .7s ease-out both; }
          .pbna-spray i { animation: pbna-spray 1.150s cubic-bezier(.15,.7,.3,1) both; }
          .pbna-tick { display: inline-block; animation: pbna-tick .5s cubic-bezier(.3,1.6,.5,1); }
          .pbna-round-in { animation: pbna-rise .55s ease both; }
          .pbna-after > * { animation: pbna-rise .5s ease both; }
          .pbna-after > *:nth-child(2) { animation-delay: .08s; } .pbna-after > *:nth-child(3) { animation-delay: .16s; }
          .pbna-result > * { animation: pbna-rise .6s ease both; }
          .pbna-result > *:nth-child(2) { animation-delay: .1s; } .pbna-result > *:nth-child(3) { animation-delay: .2s; } .pbna-result > *:nth-child(4) { animation-delay: .3s; }
          .pbna-result > *:nth-child(5) { animation-delay: .4s; } .pbna-result > *:nth-child(6) { animation-delay: .5s; } .pbna-result > *:nth-child(7) { animation-delay: .6s; }
          .pbna-result-lotus .pbna-ln-halo { animation: pbna-halo 2.600s ease-out infinite; transform-origin: 0 0; }

          /* scroll reveal, armed by JS */
          .pbna-js .pbna-r { opacity: 0; transform: translateY(18px); transition: opacity .9s ease, transform .9s cubic-bezier(.2,.7,.2,1); }
          .pbna-js .pbna-r.in { opacity: 1; transform: none; }
          .pbna-js .pbna-sl.pbna-r { transform: translateX(-14px); }
          .pbna-js .pbna-sl.pbna-r.in { transform: none; }
          .pbna-js .pbna-pyr-t { opacity: 0; transform: translateY(26px); transition: opacity .7s ease, transform .8s cubic-bezier(.2,.9,.3,1.2); }
          .pbna-js .pbna-pyr.in .pbna-pyr-t { opacity: 1; transform: none; }
          .pbna-js .pbna-mas-t { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .8s cubic-bezier(.2,.9,.3,1.2); }
          .pbna-js .pbna-mas.in .pbna-mas-t { opacity: 1; transform: none; }
          .pbna-js .pbna-mas-crown { opacity: 0; transition: opacity 1s ease 1s; }
          .pbna-js .pbna-mas.in .pbna-mas-crown { opacity: 1; }
          .pbna-mas.in .pbna-mas-crown { animation: pbna-glimmer 5s ease-in-out 2s infinite; }
          .pbna-js .pbna-iki-c, .pbna-js .pbna-iki-o { opacity: 0; transition: opacity .9s ease, transform 1.300s cubic-bezier(.2,.8,.2,1); }
          .pbna-js .pbna-iki-love { transform: translateY(-54px); } .pbna-js .pbna-iki-earn { transform: translateY(54px); }
          .pbna-js .pbna-iki-good { transform: translateX(-54px); } .pbna-js .pbna-iki-need { transform: translateX(54px); }
          .pbna-js .pbna-iki.in .pbna-iki-c, .pbna-js .pbna-iki.in .pbna-iki-o { opacity: 1; transform: none; }
          .pbna-js .pbna-iki.in .pbna-iki-o { opacity: .75; }
          .pbna-js .pbna-iki-heart, .pbna-js .pbna-iki-label { opacity: 0; transition: opacity .9s ease 1.100s; }
          .pbna-js .pbna-iki.in .pbna-iki-heart, .pbna-js .pbna-iki.in .pbna-iki-label { opacity: 1; }
          .pbna-js .pbna-pyr-crown { opacity: 0; transition: opacity 1s ease 1.100s; }
          .pbna-js .pbna-pyr.in .pbna-pyr-crown { opacity: 1; }
        }
        @keyframes pbna-spin { to { transform: rotate(360deg); } }
        @keyframes pbna-breathe { 0%, 100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.045) rotate(4deg); } }
        @keyframes pbna-glimmer { 0%, 100% { opacity: 1; } 50% { opacity: .55; } }
        @keyframes pbna-swell { 0%, 100% { transform: scale(1); opacity: .9; } 50% { transform: scale(1.08); opacity: 1; } }
        @keyframes pbna-ray { 0%, 100% { opacity: .22; } 50% { opacity: .62; } }
        @keyframes pbna-mote { 0%, 100% { transform: translate(0, 0); opacity: .25; } 30% { opacity: .9; } 50% { transform: translate(22px, -70px); opacity: .7; } 80% { opacity: .9; } }
        @keyframes pbna-sheen { from { background-position: 160% 0; } to { background-position: -60% 0; } }
        @keyframes pbna-halo { 0% { transform: scale(.82); opacity: .9; } 100% { transform: scale(1.16); opacity: 0; } }
        @keyframes pbna-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        @keyframes pbna-xp-pop { 0% { opacity: 0; transform: translate(-50%, -40%); } 25% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -190%); } }
        @keyframes pbna-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-7px); } 40% { transform: translateX(6px); } 60% { transform: translateX(-4px); } 80% { transform: translateX(3px); } }
        @keyframes pbna-float { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(3px, -5px); } }
        @keyframes pbna-pulse { 0%, 100% { box-shadow: 0 2px 8px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 0 rgba(240,217,140,.5); } 60% { box-shadow: 0 2px 8px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 9px rgba(240,217,140,0); } }
        @keyframes pbna-pop { 0% { transform: scale(1); } 35% { transform: scale(1.09); } 65% { transform: scale(.97); } 100% { transform: scale(1); } }
        @keyframes pbna-ring { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(1.14, 1.7); } }
        @keyframes pbna-spray { 0% { opacity: 1; transform: translate(0, 0) scale(.6); } 55% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) scale(.45); } }
        @keyframes pbna-tick { 0% { transform: scale(1.5); } 100% { transform: scale(1); } }
        @keyframes pbna-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
};

export default PBNewA;
