import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// /purposebased/new/c and /purposebased/new/c/green: version C of the redesigned landing page.
// Theme: engraved rosettes and cartography. Guilloche mandalas like banknote or watch-dial
// engraving, and the five levels drawn as an antique map with seals that stamp open.
// Self-contained: every drawing is inline SVG, every class starts with pbnc-.
// Hidden from search (noindex). Prices are never typed here: they come from the store.

type Look = 'beige' | 'green';

// The "why we built it" video section renders nothing until Lui has the video.
const SHOW_VIDEO: boolean = false;

// TODO(Lui): confirm against store prices
const PRICE_HIGHEST_WEEK = '\u20AC4';
// TODO(Lui): confirm against store prices
const PRICE_LOWEST_WEEK = '\u20AC1.15';

// ---------- copy ----------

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

const LEVELS = [
  { roman: 'I', name: 'Know thyself', img: '/images/how-it-works/step-1-realization.webp', pos: '50% 38%', body: 'Short reading questions build a picture of your talents, your values and what drives you.', reward: 'your reading', short: 'Reading' },
  { roman: 'II', name: 'Explore paths', img: '/images/how-it-works/step-2-search.webp', pos: '50% 55%', body: 'Browse careers, react to each one and see how well it fits.', reward: 'your shortlist', short: 'Shortlist' },
  { roman: 'III', name: 'Walk the path', img: '/images/how-it-works/step-3-discovery.webp', pos: '50% 40%', body: 'Missions turn a direction into a small real-world test, so you try it before you commit.', reward: 'your first mission', short: 'Mission' },
  { roman: 'IV', name: 'Follow your purpose', img: '/images/how-it-works/step-4-conquest.webp', pos: '50% 45%', body: 'Path stages, an action plan and a weekly review keep you moving.', reward: 'your action plan', short: 'Plan' },
  { roman: 'V', name: 'Build a legacy', img: '/images/how-it-works/step-5-tend.webp', pos: '50% 55%', body: 'Work done with excellence outlives the person who did it.', reward: 'your legacy', short: 'Legacy' },
];

const STORY = [
  'At school they said you could be anything.',
  'So you tried a bit of everything.',
  'A degree. A job. Another job. A course on the side.',
  'You were good at all of it. None of it felt like yours.',
  'Then someone asks what you actually want to do, and you’ve got no answer.',
  'That silence is where this starts.',
];

const PYRAMID = ['Fulfilment', 'Purpose', 'Excellence', 'Focus', 'Talent']; // top to bottom

const TAKEAWAYS = [
  'A clear reading of your talents and what drives you',
  'A short list of careers that fit you, and why',
  'A first real-world test of the direction you like most',
  'A plan for the next stage, week by week',
  'A journal of what you learned about yourself on the way',
];

// Feature lists as on the live page's tier cards.
const BASED = ['Reading questions', 'Card summaries', 'Browse careers', 'Pay ladder', '5 reactions a day', 'One-line head start', 'Lessons and quizzes', 'One active mission', 'Journal', 'Share cards', 'Reminders'];
const BLISSED = ['Deeper profile', 'Top five directions', 'Fit numbers', 'Edit your criteria', 'Day-to-day check', 'Path stages and action plan', 'Full \u201Cwhat we learned\u201D', 'Weekly review', 'No waiting between cards', 'Several missions', 'Unlimited reactions with the ruled-out list', 'Head start in detail'];

const MASLOW = ['Self-actualisation', 'Esteem', 'Belonging', 'Safety', 'Physiological']; // top to bottom

const IKIGAI = [
  { lines: ['What you', 'love'], cx: 210, cy: 146, tx: 210, ty: 82, cls: 'a' },
  { lines: ['What you\u2019re', 'good at'], cx: 146, cy: 210, tx: 91, ty: 205, cls: 'b' },
  { lines: ['What the', 'world needs'], cx: 274, cy: 210, tx: 329, ty: 205, cls: 'c' },
  { lines: ['What you can be', 'rewarded for'], cx: 210, cy: 274, tx: 210, ty: 326, cls: 'd' },
];

const PILLARS = [
  { name: 'Depth', body: 'Short reading questions build a picture of who you are, not a one-size answer.', icon: 'M12 3 3 8l9 5 9-5-9-5ZM3 12.500l9 5 9-5M3 17l9 5 9-5' },
  { name: 'Direction', body: 'Career directions that grow out of your own answers.', icon: 'M12 22V2M12 4h7l2.500 2.500L19 9h-7M12 11.500H5.500L3 14l2.500 2.500H12' },
  { name: 'Practice', body: 'Missions turn ideas into small real-world tests you can act on.', icon: 'M2.500 21 9 10l4 6 2-3 6.500 8ZM9 10V3m0 0 5.500 2L9 7' },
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

// ---------- engraving geometry ----------

const f = (n: number) => String(Math.round(n * 10) / 10);

// Closed wavy ring, r = R + a cos(n t + phase). Several phases laid over each other
// braid into a guilloche band.
const wave = (R: number, a: number, n: number, phase = 0, steps = 480) => {
  let d = '';
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = R + a * Math.cos(n * t + phase);
    d += `${i ? 'L' : 'M'}${f(r * Math.cos(t))},${f(r * Math.sin(t))}`;
  }
  return `${d}Z`;
};

// Rose-engine curve (hypotrochoid) scaled to an outer radius. lobes and turns must share
// no factor: 16 and 5, 24 and 7, 12 and 5.
const rose = (size: number, lobes: number, turns: number, depth: number) => {
  const R = lobes;
  const r = turns;
  const dd = depth * r;
  const s = size / (R - r + dd);
  const steps = turns * 150;
  let d = '';
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = (R - r) * Math.cos(t) + dd * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - dd * Math.sin(((R - r) / r) * t);
    d += `${i ? 'L' : 'M'}${f(x * s)},${f(y * s)}`;
  }
  return `${d}Z`;
};

const petal = (r1: number, r2: number, w: number) =>
  `M0,${-r1} Q${w},${-(r1 + r2) / 2} 0,${-r2} Q${-w},${-(r1 + r2) / 2} 0,${-r1}Z`;

// A leaf: outline, midrib and three pairs of veins.
const leaf = (r1: number, r2: number, w: number) => {
  const len = r2 - r1;
  let d = `M0,${-r1} C${w},${-(r1 + len * 0.3)} ${w * 0.8},${-(r1 + len * 0.75)} 0,${-r2} C${-w * 0.8},${-(r1 + len * 0.75)} ${-w},${-(r1 + len * 0.3)} 0,${-r1}Z M0,${-r1} L0,${-r2}`;
  [0.3, 0.5, 0.7].forEach((p) => {
    const y = -(r1 + len * p);
    const v = w * 0.5 * (1 - Math.abs(p - 0.45));
    d += ` M0,${f(y)} L${f(v)},${f(y - len * 0.1)} M0,${f(y)} L${f(-v)},${f(y - len * 0.1)}`;
  });
  return d;
};

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Rep: React.FC<{ n: number; d: string; offset?: number }> = ({ n, d, offset = 0 }) => (
  <>
    {range(n).map((i) => <path key={i} d={d} transform={`rotate(${f((360 / n) * i + offset)})`} />)}
  </>
);

const Beads: React.FC<{ n: number; r: number; size: number; offset?: number }> = ({ n, r, size, offset = 0 }) => (
  <>
    {range(n).map((i) => <circle key={i} r={size} cx="0" cy={-r} transform={`rotate(${f((360 / n) * i + offset)})`} />)}
  </>
);

const Rings: React.FC<{ rs: number[] }> = ({ rs }) => <>{rs.map((r) => <circle key={r} r={r} />)}</>;

const G_OUT = wave(246, 20, 16);
const G_MID = wave(166, 24, 12);
const G_IN = wave(92, 12, 8);
const ROSE16 = rose(124, 16, 5, 1.7);
const ROSE24 = rose(288, 24, 7, 1.6);
const ROSE16B = rose(196, 16, 5, 1.25);
const ROSE12 = rose(104, 12, 5, 1.6);
const DIAL_WAVE = wave(184, 12, 24);
const VINE = wave(232, 10, 12);
const SEAL_EDGE = wave(30, 1.8, 16, 0, 192);
const STAT_A = wave(118, 9, 24, 0, 480);
const STAT_B = wave(96, 7, 16, 0, 320);
const IKI_RING = wave(93.5, 2, 24, 0, 384);
const IKI_SEAL = wave(33, 1.6, 16, 0, 192);

type ArtProps = { className?: string };
const SvgArt: React.FC<ArtProps & { children: React.ReactNode }> = ({ className, children }) => (
  <svg viewBox="-300 -300 600 600" className={className} aria-hidden="true" focusable="false">{children}</svg>
);

// 1. Guilloche: braided wave bands, 16 and 12-fold, around a rose-engine centre.
const Guilloche: React.FC<ArtProps> = ({ className }) => (
  <SvgArt className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="0.8">
      <Rep n={8} d={G_OUT} offset={0} />
      <Rings rs={[272, 277, 292]} />
      <Rep n={6} d={G_MID} />
      <Rings rs={[196, 200, 136]} />
      <Rep n={4} d={G_IN} />
    </g>
    <g fill="none" className="pbnc-ink2" strokeWidth="0.8">
      <path d={ROSE16} />
      <Rings rs={[70, 22, 12]} />
      <Rep n={16} d={petal(24, 68, 7)} />
      <Rep n={96} d="M0,-277 L0,-292" />
    </g>
    <g fill="currentColor"><Beads n={48} r={284.5} size={2} offset={3.75} /><Beads n={16} r={46} size={1.6} offset={11.25} /></g>
  </SvgArt>
);

// 2. Dial: tick tracks, bead rings and 24 petals, like the face of a fine watch.
const Dial: React.FC<ArtProps> = ({ className }) => (
  <SvgArt className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="0.8">
      <Rings rs={[294, 280, 266, 204, 160, 82]} />
      <Rep n={120} d="M0,-280 L0,-287" />
      <Rep n={24} d="M0,-280 L0,-294" />
      <Rep n={24} d={petal(206, 264, 22)} />
      <Rep n={24} d={petal(214, 256, 10)} />
      <Rep n={24} d={petal(206, 240, 14)} offset={7.5} />
      <Rep n={12} d={petal(84, 158, 26)} />
      <Rep n={12} d={petal(92, 150, 12)} />
      <Rep n={12} d={petal(84, 128, 16)} offset={15} />
    </g>
    <g fill="none" className="pbnc-ink2" strokeWidth="0.8">
      <Rep n={4} d={DIAL_WAVE} offset={0} />
      <path d={DIAL_WAVE} transform="rotate(7.5)" />
      <path d={ROSE12} transform="scale(0.74)" />
      <Rings rs={[14, 6]} />
    </g>
    <g fill="currentColor"><Beads n={72} r={273} size={1.7} /><Beads n={24} r={166} size={1.8} offset={7.5} /></g>
  </SvgArt>
);

// 3. Rose engine: nested 24 and 16-lobe curves cut on a lathe.
const RoseEngine: React.FC<ArtProps> = ({ className }) => (
  <SvgArt className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="0.7">
      <path d={ROSE24} />
      <Rings rs={[296, 292]} />
      <Rep n={16} d={petal(18, 62, 9)} />
      <Rings rs={[66, 14]} />
    </g>
    <g fill="none" className="pbnc-ink2" strokeWidth="0.7">
      <path d={ROSE16B} />
      <path d={ROSE16B} transform="rotate(11.25) scale(0.62)" />
    </g>
    <g fill="currentColor"><Beads n={24} r={74} size={1.6} /></g>
  </SvgArt>
);

// 4. Leaf rosette: 12 veined leaves inside 24, with a vine band.
const LeafRosette: React.FC<ArtProps> = ({ className }) => (
  <SvgArt className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="0.8">
      <Rep n={12} d={leaf(52, 206, 44)} />
      <Rep n={12} d={leaf(96, 180, 18)} offset={15} />
      <Rep n={24} d={leaf(222, 290, 20)} offset={7.5} />
      <Rings rs={[294, 50, 44]} />
      <Rep n={8} d={petal(10, 42, 12)} />
    </g>
    <g fill="none" className="pbnc-ink2" strokeWidth="0.8">
      <Rep n={3} d={VINE} />
      <Rep n={2} d={VINE} offset={15} />
      <Rings rs={[214, 10]} />
    </g>
    <g fill="currentColor"><Beads n={24} r={214} size={2.2} /><Beads n={12} r={30} size={1.5} offset={15} /></g>
  </SvgArt>
);

// 5. Lace: eight long ellipses turned through 16 positions, with scalloped edge.
const Lace: React.FC<ArtProps> = ({ className }) => (
  <SvgArt className={className}>
    <g fill="none" stroke="currentColor" strokeWidth="0.75">
      {range(8).map((i) => <ellipse key={i} rx="262" ry="96" transform={`rotate(${22.5 * i})`} />)}
      {range(8).map((i) => <ellipse key={i} rx="262" ry="52" transform={`rotate(${22.5 * i + 11.25})`} />)}
      <Rings rs={[266, 294]} />
      <Rep n={32} d="M-27.5,-266 A27.5,27.5 0 0 1 27.5,-266" />
    </g>
    <g fill="none" className="pbnc-ink2" strokeWidth="0.75">
      {range(8).map((i) => <ellipse key={i} rx="120" ry="40" transform={`rotate(${22.5 * i})`} />)}
      <Rings rs={[124, 34, 8]} />
      <Rep n={16} d={petal(10, 32, 5)} />
    </g>
    <g fill="currentColor"><Beads n={32} r={280} size={2} offset={5.625} /></g>
  </SvgArt>
);

// A small rosette used as a divider and bullet.
const Fleuron: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="0.9">
      <circle r="10.5" /><Rep n={8} d={petal(2, 9.5, 2.6)} /><circle r="2" fill="currentColor" />
    </g>
  </svg>
);

const Divider: React.FC = () => (
  <div className="pbnc-divider" aria-hidden="true"><span /><Fleuron className="pbnc-divider-f" /><span /></div>
);

// ---------- small icons ----------

const ShieldLock: React.FC = () => (
  <svg viewBox="0 0 32 36" className="pbnc-shield" aria-hidden="true" focusable="false">
    <path d="M16 1.5 29.5 6v10.5c0 8.4-5.6 14.6-13.5 18C8.100 31.100 2.500 24.900 2.500 16.500V6Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M16 5 26.200 8.400v8.100c0 6.500-4.200 11.400-10.200 14.200" fill="none" stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
    <rect x="10.500" y="15.500" width="11" height="8.500" rx="1.600" fill="currentColor" />
    <path d="M12.800 15.500v-2.300a3.200 3.200 0 0 1 6.400 0v2.300" fill="none" stroke="currentColor" strokeWidth="1.600" />
  </svg>
);

const REWARD_ICONS: React.ReactNode[] = [
  // reading: an open book
  <path key="1" d="M12 6.500C10 5 7 4.600 4 5.200v12.500c3-.6 6-.2 8 1.300 2-1.500 5-1.900 8-1.300V5.200c-3-.6-6-.2-8 1.300Zm0 0V19" />,
  // shortlist: three ticked lines
  <path key="2" d="m4 6.500 1.500 1.500L8 5.500M11 7h9M4 12l1.500 1.500L8 11m3 1.500h9M4 17.500 5.500 19 8 16.500m3 1.500h6" />,
  // mission: a flag on a hill
  <path key="3" d="M7 20V4m0 1.500c4-2 6 2 10 0v7c-4 2-6-2-10 0M3.500 20h10" />,
  // action plan: a folded map with a route
  <path key="4" d="M4 6.500 9 4.500l6 2 5-2v13l-5 2-6-2-5 2Zm5-2v13m6-11v13M6.500 13c1.500-1.500 3 .5 4.500-1" />,
  // legacy: a laurel wreath
  <path key="5" d="M12 20c-5-1-8-5-7.500-11M12 20c5-1 8-5 7.500-11M5 15c1.500-.5 2.500-.2 3.500 1M4.500 11c1.500 0 2.500.6 3 2M19 15c-1.500-.5-2.500-.2-3.500 1M19.500 11c-1.500 0-2.500.6-3 2M10 7.500l2-2.500 2 2.500-2 2.500Z" />,
];

const RewardIcon: React.FC<{ k: number }> = ({ k }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {REWARD_ICONS[k]}
  </svg>
);

const prefersReduced = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- the stat ----------

const Stat: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(58);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || !('IntersectionObserver' in window)) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1700);
        setN(Math.round(58 * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="pbnc-stat pbnc-r" ref={ref}>
      <div className="pbnc-stat-medal">
        <svg viewBox="-135 -135 270 270" className="pbnc-stat-ring" aria-hidden="true" focusable="false">
          <g fill="none" stroke="currentColor" strokeWidth="0.8">
            <Rep n={6} d={STAT_A} />
            <circle r="132" /><circle r="104" />
          </g>
          <g fill="none" className="pbnc-ink2" strokeWidth="0.8">
            <Rep n={4} d={STAT_B} /><circle r="86" />
          </g>
        </svg>
        <p className="pbnc-stat-num" aria-label="58%"><span aria-hidden="true">{n}</span><small aria-hidden="true">%</small></p>
      </div>
      <p className="pbnc-stat-text">of young adults in the US said they had little or no purpose or meaning in their lives in the past month.</p>
      <p className="pbnc-stat-src">Making Caring Common, Harvard Graduate School of Education, 2023</p>
    </div>
  );
};

// ---------- the level map ----------

const NODES = [
  { x: 100, y: 104, lx: 148, anchor: 'start' as const },
  { x: 298, y: 214, lx: 250, anchor: 'end' as const },
  { x: 104, y: 334, lx: 152, anchor: 'start' as const },
  { x: 296, y: 452, lx: 248, anchor: 'end' as const },
  { x: 200, y: 574, lx: 200, anchor: 'middle' as const },
];

const ROUTE = [
  'M34,34 C52,50 66,66 100,104',
  'M100,104 C140,160 262,132 298,214',
  'M298,214 C326,286 156,262 104,334',
  'M104,334 C62,398 246,382 296,452',
  'M296,452 C326,516 244,532 200,574',
];

const MOUNTAINS: [number, number, number][] = [
  [300, 70, 1.25], [332, 86, 1], [270, 92, 0.9], [318, 112, 0.8], [352, 60, 0.8],
  [44, 232, 1.1], [72, 250, 0.9], [30, 262, 0.8],
  [350, 344, 1.1], [326, 366, 0.9], [366, 376, 0.8],
];
const TREES: [number, number][] = [
  [196, 300], [210, 312], [224, 298], [238, 314], [206, 326], [230, 328],
  [44, 420], [58, 434], [72, 418], [50, 448], [80, 440],
  [176, 60], [190, 72], [204, 58],
];

const LevelMap: React.FC = () => {
  const [unlocked, setUnlocked] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [stamp, setStamp] = useState<number | null>(null);
  const [nudge, setNudge] = useState<number | null>(null);
  const complete = unlocked === LEVELS.length;

  const tap = (k: number) => {
    if (k < unlocked) { setSel(k); setNudge(null); setStamp(null); return; }
    if (k === unlocked) { setUnlocked(k + 1); setSel(k); setStamp(k); setNudge(null); return; }
    setNudge(k);
  };
  const onKey = (e: React.KeyboardEvent, k: number) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(k); }
  };

  const level = sel != null ? LEVELS[sel] : null;

  return (
    <div className="pbnc-game-wrap pbnc-r">
    <div className={`pbnc-game${complete ? ' is-complete' : ''}`}>
      <div className="pbnc-xp">
        <div className="pbnc-xp-top">
          <span className="pbnc-xp-label">Progress</span>
          <span className="pbnc-xp-count" aria-live="polite">{unlocked} of 5 levels &middot; {unlocked * 100} XP</span>
        </div>
        <div className="pbnc-xp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={unlocked} aria-label="Levels unlocked">
          <span className="pbnc-xp-fill" style={{ width: `${(unlocked / 5) * 100}%` }} />
          <span className="pbnc-xp-ticks" aria-hidden="true">{range(4).map((i) => <i key={i} />)}</span>
        </div>
      </div>

      <div className="pbnc-map-frame">
        <svg viewBox="0 0 400 664" className="pbnc-map" role="group" aria-label="Map of the five levels">
          <defs>
            <radialGradient id="pbnc-seal-gold" cx="38%" cy="32%" r="75%">
              <stop offset="0" stopColor="#F3E2A6" /><stop offset="0.55" stopColor="#D2B463" /><stop offset="1" stopColor="#A9883A" />
            </radialGradient>
            <radialGradient id="pbnc-final-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#F0D98C" stopOpacity="0.85" /><stop offset="1" stopColor="#F0D98C" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* neatline with graticule ticks */}
          <g className="pbnc-map-ink" fill="none" strokeWidth="1">
            <rect x="6" y="6" width="388" height="652" rx="2" />
            <rect x="14" y="14" width="372" height="636" rx="1" strokeWidth="0.6" />
            {range(24).map((i) => <path key={`t${i}`} d={`M${22 + i * 15.5},6 v8 M${22 + i * 15.5},650 v8`} strokeWidth="0.6" />)}
            {range(41).map((i) => <path key={`s${i}`} d={`M6,${22 + i * 15.55} h8 M386,${22 + i * 15.55} h8`} strokeWidth="0.6" />)}
          </g>

          {/* colour washes under the engraving */}
          <g className="pbnc-map-wash" stroke="none">
            <path className="pbnc-wash-hill" d="M150,170 C190,150 240,166 236,196 C232,226 178,236 150,220 C128,206 126,182 150,170Z" />
            <path className="pbnc-wash-hill" d="M176,470 C212,448 262,470 250,500 C240,524 196,528 174,512 C156,498 158,480 176,470Z" />
          </g>

          {/* engraved land: contours, hills, woods, water */}
          <g className="pbnc-map-land" fill="none" strokeWidth="0.9" strokeLinecap="round">
            <path d="M150,170 C190,150 240,166 236,196 C232,226 178,236 150,220 C128,206 126,182 150,170Z" />
            <path d="M160,180 C188,166 222,176 220,196 C218,214 180,222 162,212 C148,202 146,188 160,180Z" />
            <path d="M172,190 C188,182 206,186 206,197 C205,207 184,210 174,205 C167,200 166,194 172,190Z" />
            <path d="M176,470 C212,448 262,470 250,500 C240,524 196,528 174,512 C156,498 158,480 176,470Z" />
            <path d="M186,480 C210,466 240,480 234,498 C228,512 200,514 186,504 C176,496 176,486 186,480Z" />
            <path d="M40,150 C70,140 96,160 120,150 M36,160 C70,150 96,170 124,160" />
            <path d="M300,560 C320,548 350,566 384,552 M296,574 C322,562 350,580 384,566 M300,588 C322,576 352,594 384,580 M310,602 C330,592 354,606 384,594 M326,616 C342,608 360,620 384,610" />
            <path d="M22,540 C40,530 56,546 76,536 M22,554 C42,544 58,560 84,550 M22,568 C44,558 62,574 92,564 M22,582 C46,572 66,588 100,578 M22,596 C48,586 70,602 108,594 M22,610 C50,600 76,616 118,610" />
            {MOUNTAINS.map(([x, y, s], i) => (
              <path key={`m${i}`} transform={`translate(${x},${y}) scale(${s})`} d="M-14,6 Q-6,-10 0,-13 Q7,-8 15,6 M2,-9 l3,10 M5,-6 l4,9 M8,-2 l4,6 M-1,-11 l1,8" />
            ))}
            {TREES.map(([x, y], i) => (
              <path key={`w${i}`} transform={`translate(${x},${y})`} d="M0,5 v-4 M-4,1 Q0,-9 4,1 Q0,3 -4,1Z" />
            ))}
          </g>

          {/* the route */}
          {ROUTE.map((d, k) => (
            <path key={k} d={d} fill="none" className={`pbnc-route${unlocked > k ? ' is-walked' : ''}`} />
          ))}
          <g className="pbnc-map-ink" fill="none" strokeWidth="1"><circle cx="34" cy="34" r="3.500" /><circle cx="34" cy="34" r="0.800" fill="currentColor" /></g>

          {/* final glow */}
          <g className="pbnc-final" aria-hidden="true" transform="translate(200,574)">
            <circle r="74" fill="url(#pbnc-final-glow)" />
            <g className="pbnc-final-rays" fill="none" strokeWidth="0.8">
              {range(32).map((i) => <path key={i} d={i % 2 ? 'M0,-40 L0,-52' : 'M0,-40 L0,-62'} transform={`rotate(${11.25 * i})`} />)}
            </g>
          </g>

          {/* seals */}
          {NODES.map((p, k) => {
            const open = k < unlocked;
            const next = k === unlocked;
            const cls = `pbnc-node${open ? ' is-open' : next ? ' is-next' : ' is-locked'}${sel === k ? ' is-sel' : ''}${stamp === k ? ' is-stamp' : ''}${nudge === k ? ' is-nudge' : ''}`;
            const ly = k === 4 ? 50 : -6;
            return (
              <g key={k} transform={`translate(${p.x},${p.y})`}>
                <g
                  className={cls}
                  role="button"
                  tabIndex={0}
                  aria-label={`Level ${k + 1}, ${LEVELS[k].name}. ${open ? 'Open' : next ? 'Tap to unlock' : 'Locked'}`}
                  onClick={() => tap(k)}
                  onKeyDown={(e) => onKey(e, k)}
                >
                  <circle r="44" className="pbnc-node-hit" />
                  <circle r="34" className="pbnc-node-halo" />
                  <circle r="30" className="pbnc-node-ripple" />
                  <g className="pbnc-seal-size"><g className="pbnc-seal">
                    <path d={SEAL_EDGE} className="pbnc-seal-body" />
                    <circle r="24.500" className="pbnc-seal-ring" />
                    <g className="pbnc-seal-beads">{range(24).map((i) => <circle key={i} r="0.700" cx="0" cy="-21.200" transform={`rotate(${15 * i})`} />)}</g>
                    <circle r="18" className="pbnc-seal-ring" />
                    <text className="pbnc-seal-num" textAnchor="middle" y="7.500">{LEVELS[k].roman}</text>
                  </g></g>
                </g>
                <g className={`pbnc-node-label${open ? ' is-open' : ''}`} aria-hidden="true">
                  <text x={p.lx - p.x} y={ly} textAnchor={p.anchor} className="pbnc-nl-k">LEVEL {k + 1}</text>
                  <text x={p.lx - p.x} y={ly + 20} textAnchor={p.anchor} className="pbnc-nl-n">{LEVELS[k].name}</text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pbnc-level-card" aria-live="polite">
        {level && sel != null ? (
          <div key={sel} className="pbnc-level-in">
            <div className="pbnc-level-img"><img src={level.img} alt="" loading="lazy" width={800} height={711} style={{ objectPosition: level.pos }} /></div>
            <p className="pbnc-level-k">Level {sel + 1}</p>
            <h3 className="pbnc-level-name">{level.name}</h3>
            <p className="pbnc-level-body">{level.body}</p>
            <p className="pbnc-reward">
              <span className="pbnc-reward-badge"><RewardIcon k={sel} /></span>
              <span><b>Reward:</b> {level.reward}</span>
            </p>
            {complete ? (
              <p className="pbnc-level-done">All five seals are open. The map&rsquo;s yours. The walking starts in the app.</p>
            ) : sel === unlocked - 1 ? (
              <button type="button" className="pbnc-btn" onClick={() => tap(unlocked)}>Unlock level {unlocked + 1}</button>
            ) : null}
          </div>
        ) : (
          <div className="pbnc-level-in">
            <div className="pbnc-level-img pbnc-level-img-start"><img src="/images/features/odyssey.webp" alt="" loading="lazy" width={900} height={506} /></div>
            <p className="pbnc-level-k">Start here</p>
            <h3 className="pbnc-level-name">Tap the first seal to begin.</h3>
            <p className="pbnc-level-body">Each seal you open stamps the map and adds its reward to your collection.</p>
            <button type="button" className="pbnc-btn" onClick={() => tap(0)}>Unlock level 1</button>
          </div>
        )}
        {nudge != null && !complete && (
          <p className="pbnc-nudge">Still sealed. Open level {unlocked + 1} first.</p>
        )}
      </div>

      <ul className="pbnc-tray" aria-label="Rewards collected">
        {LEVELS.map((l, k) => (
          <li key={k} className={k < unlocked ? 'is-won' : ''}>
            <span className="pbnc-tray-badge"><RewardIcon k={k} /></span>
            <span className="pbnc-tray-name">{l.short}</span>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
};

// ---------- the pyramid ----------

const Pyramid: React.FC = () => {
  const top = 46;
  const step = 55;
  const h = 51;
  const hw = (y: number) => 66 + (y - top) * 0.458;
  return (
    <div className="pbnc-pyr pbnc-r">
      <svg viewBox="0 0 400 336" role="img" aria-label="Pyramid, from the base up: Talent, Focus, Excellence, Purpose, Fulfilment">
        <defs>
          {range(5).map((i) => (
            <pattern key={i} id={`pbnc-hatch-${i}`} width={3 + i * 1.3} height={3 + i * 1.3} patternUnits="userSpaceOnUse" patternTransform={`rotate(${i % 2 ? -45 : 45})`}>
              <path d={`M0,0 V${3 + i * 1.3}`} className="pbnc-hatch-line" />
            </pattern>
          ))}
        </defs>
        <g className="pbnc-pyr-rays" fill="none" strokeWidth="0.8">
          {range(17).map((i) => {
            const a = ((-80 + i * 10) * Math.PI) / 180;
            const r1 = 10;
            const r2 = i % 2 ? 22 : 34;
            return <path key={i} d={`M${f(200 + r1 * Math.sin(a))},${f(40 - r1 * Math.cos(a))} L${f(200 + r2 * Math.sin(a))},${f(40 - r2 * Math.cos(a))}`} />;
          })}
        </g>
        {PYRAMID.map((name, i) => {
          const y0 = top + step * i;
          const y1 = y0 + h;
          const a = hw(y0);
          const b = hw(y1);
          const d = `M${f(200 - a)},${y0} L${f(200 + a)},${y0} L${f(200 + b)},${y1} L${f(200 - b)},${y1}Z`;
          return (
            <g key={name} className={`pbnc-tier pbnc-tier-${i}`} style={{ transitionDelay: `${(4 - i) * 170 + 150}ms` }}>
              <path d={d} className="pbnc-tier-base" />
              <path d={d} fill={`url(#pbnc-hatch-${i})`} className="pbnc-tier-hatch" />
              <path d={`M${f(200 - a + 5)},${y0 + 4} L${f(200 + a - 5)},${y0 + 4}`} className="pbnc-tier-hi" />
              <text x="200" y={y0 + h / 2 + 7} textAnchor="middle" className="pbnc-tier-label">{name}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ---------- Maslow's pyramid ----------

const Maslow: React.FC = () => {
  const ax = 148;
  const top = 40;
  const step = 54;
  const h = 50.5;
  const hw = (y: number) => ((y - top) / (step * 5)) * 130;
  return (
    <figure className="pbnc-fig pbnc-maslow pbnc-r">
      <svg viewBox="0 0 440 330" role="img" aria-label="Maslow's pyramid, from the base up: Physiological, Safety, Belonging, Esteem, Self-actualisation">
        <defs>
          {range(5).map((i) => (
            <pattern key={i} id={`pbnc-mh-${i}`} width={2.6 + i * 1.2} height={2.6 + i * 1.2} patternUnits="userSpaceOnUse" patternTransform={`rotate(${i % 2 ? 45 : -45})`}>
              <path d={`M0,0 V${2.6 + i * 1.2}`} className="pbnc-hatch-line" />
            </pattern>
          ))}
        </defs>
        <g className="pbnc-pyr-rays" fill="none" strokeWidth="0.8">
          {range(17).map((i) => {
            const a = ((-80 + i * 10) * Math.PI) / 180;
            const r1 = 8;
            const r2 = i % 2 ? 18 : 28;
            return <path key={i} d={`M${f(ax + r1 * Math.sin(a))},${f(top - 2 - r1 * Math.cos(a))} L${f(ax + r2 * Math.sin(a))},${f(top - 2 - r2 * Math.cos(a))}`} />;
          })}
        </g>
        {MASLOW.map((name, i) => {
          const y0 = top + step * i;
          const y1 = y0 + h;
          const a = hw(y0);
          const b = hw(y1);
          const ym = (y0 + y1) / 2 + (i === 0 ? 8 : 0);
          const d = `M${f(ax - a)},${f(y0)} L${f(ax + a)},${f(y0)} L${f(ax + b)},${f(y1)} L${f(ax - b)},${f(y1)}Z`;
          const edge = ax + hw(ym);
          return (
            <g key={name} className={`pbnc-tier pbnc-mtier-${i}`} style={{ transitionDelay: `${(4 - i) * 170 + 150}ms` }}>
              <path d={d} className="pbnc-tier-base" />
              <path d={d} fill={`url(#pbnc-mh-${i})`} className="pbnc-tier-hatch" />
              <path d={`M${f(edge + 5)},${f(ym)} L292,${f(ym)}`} className="pbnc-leader" />
              <circle cx={f(edge + 5)} cy={f(ym)} r="2" className="pbnc-leader-dot" />
              <text x="300" y={f(ym + 5.5)} className="pbnc-m-label">{name}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>Once the basics are covered, the top of the pyramid is what&rsquo;s left: becoming who you&rsquo;re capable of being. That&rsquo;s where purpose lives.</figcaption>
    </figure>
  );
};

// ---------- Ikigai ----------

const Ikigai: React.FC = () => (
  <figure className="pbnc-fig pbnc-ikigai pbnc-r">
    <svg viewBox="30 30 360 360" role="img" aria-label="Ikigai: four overlapping circles. What you love, what you're good at, what the world needs, what you can be rewarded for. Ikigai sits where all four meet.">
      {IKIGAI.map((c) => (
        <g key={c.cls} className={`pbnc-iki pbnc-iki-${c.cls}`} style={{ '--dx': `${(c.cx - 210) * 0.7}px`, '--dy': `${(c.cy - 210) * 0.7}px` } as React.CSSProperties}>
          <g transform={`translate(${c.cx},${c.cy})`}>
            <circle r="100" className="pbnc-iki-fill" />
            <circle r="100" className="pbnc-iki-line" />
            <path d={IKI_RING} className="pbnc-iki-eng" />
            <circle r="88" className="pbnc-iki-eng" strokeDasharray="1 3" />
          </g>
        </g>
      ))}
      {IKIGAI.map((c) => (
        <text key={c.cls} className="pbnc-iki-label" textAnchor="middle">
          {c.lines.map((l, k) => <tspan key={k} x={c.tx} y={c.ty + k * 18}>{l}</tspan>)}
        </text>
      ))}
      <g className="pbnc-iki-core" transform="translate(210,210)">
        <g className="pbnc-iki-core-in">
          <circle r="46" className="pbnc-iki-glow" />
          <path d={IKI_SEAL} className="pbnc-iki-seal" />
          <circle r="27.500" className="pbnc-iki-seal-ring" />
          <text textAnchor="middle" y="5.500" className="pbnc-iki-word">Ikigai</text>
        </g>
      </g>
    </svg>
    <figcaption>The Japanese idea of a reason for being sits where all four meet. PurposeBased helps you find that spot.</figcaption>
  </figure>
);

// ---------- the quiz ----------

const RANKS = ['Seeker', 'Seeker', 'Explorer', 'Explorer', 'Sage', 'Oracle'];
const LETTERS = ['A', 'B', 'C', 'D'];

const Quiz: React.FC = () => {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [marks, setMarks] = useState<(boolean | null)[]>(QUIZ.map(() => null));
  const done = i >= QUIZ.length;
  const item = QUIZ[Math.min(i, QUIZ.length - 1)];

  const pick = (oi: number) => {
    if (picked != null) return;
    const ok = oi === item.answer;
    setPicked(oi);
    setMarks((m) => m.map((v, k) => (k === i ? ok : v)));
    if (ok) {
      setScore((s) => s + 1);
      setStreak((s) => { const n = s + 1; setBest((b) => Math.max(b, n)); return n; });
    } else setStreak(0);
  };
  const next = () => { setPicked(null); setI((k) => k + 1); };
  const again = () => { setI(0); setPicked(null); setScore(0); setStreak(0); setBest(0); setMarks(QUIZ.map(() => null)); };

  return (
    <div className="pbnc-quiz pbnc-r">
      <Guilloche className="pbnc-quiz-art" />
      <div className="pbnc-hud">
        <div className="pbnc-hud-cell">
          <span className="pbnc-hud-k">Score</span>
          <span className="pbnc-hud-v" key={`s${score}`}>{score}<small> / {QUIZ.length}</small></span>
        </div>
        <div className="pbnc-pips" aria-label={`Question ${Math.min(i + 1, QUIZ.length)} of ${QUIZ.length}`}>
          {marks.map((m, k) => (
            <span key={k} className={m === true ? 'is-ok' : m === false ? 'is-no' : k === i ? 'is-now' : ''} />
          ))}
        </div>
        <div className="pbnc-hud-cell pbnc-hud-right">
          <span className="pbnc-hud-k">Streak</span>
          <span className={`pbnc-hud-v${streak > 1 ? ' is-hot' : ''}`} key={`k${streak}`}>
            <svg viewBox="0 0 16 20" className="pbnc-flame" aria-hidden="true" focusable="false"><path d="M8 1c1 4 5 5.500 5 10.500A5 5 0 0 1 3 11.500C3 9.500 4 8 5 7c.3 1.500 1 2.300 2 2.500C6.500 6.500 7 3.500 8 1Z" fill="currentColor" /></svg>
            {streak}
          </span>
        </div>
      </div>

      {!done ? (
        <div key={i} className="pbnc-qwrap">
          <p className="pbnc-q-count">Question {i + 1}</p>
          <p className="pbnc-q-text">{item.q}</p>
          <div className={`pbnc-bubs${picked != null ? ' is-answered' : ''}`}>
            {item.options.map((o, oi) => {
              let cls = 'pbnc-bub';
              if (picked != null) {
                if (oi === item.answer) cls += picked === oi ? ' is-right is-burst' : ' is-right is-lit';
                else if (oi === picked) cls += ' is-wrong';
                else cls += ' is-flat';
              }
              return (
                <button key={oi} type="button" className={cls} disabled={picked != null} onClick={() => pick(oi)} style={{ animationDelay: `${oi * -1.3}s` }}>
                  <span className="pbnc-bub-letter">{LETTERS[oi]}</span>
                  <span className="pbnc-bub-text">{o}</span>
                  {picked === oi && oi === item.answer && (
                    <span className="pbnc-spray" aria-hidden="true">
                      {range(16).map((p) => (
                        <i key={p} style={{ '--a': `${p * 22.5 + (p % 2 ? 8 : -6)}deg`, '--d': `${46 + ((p * 37) % 44)}px`, '--s': `${4 + (p % 3) * 2}px`, left: `${12 + ((p * 53) % 76)}%` } as React.CSSProperties} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {picked != null && (
            <div className="pbnc-q-after">
              <p className="pbnc-q-verdict">{picked === item.answer ? (streak > 1 ? `Right. ${streak} in a row.` : 'Right.') : 'Not this time.'}</p>
              <p className="pbnc-q-note">{item.note}</p>
              <button type="button" className="pbnc-btn pbnc-btn-gold" onClick={next}>
                {i + 1 < QUIZ.length ? 'Next question' : 'See your rank'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="pbnc-result">
          <div className="pbnc-result-seal">
            <RoseEngine className="pbnc-result-art" />
            <span className="pbnc-result-score">{score}<small>/{QUIZ.length}</small></span>
          </div>
          <p className="pbnc-q-count">Your rank</p>
          <p className="pbnc-result-rank">{RANKS[score]}</p>
          <p className="pbnc-result-meta">Best streak: {best}</p>
          <p className="pbnc-result-line">Knowing the quotes is easy. Knowing yourself takes a little longer, and that&rsquo;s what the app&rsquo;s for.</p>
          <StoreButtons className="pbnc-stores" style={{ justifyContent: 'center' }} />
          <button type="button" className="pbnc-link-btn" onClick={again}>Play again</button>
        </div>
      )}
      <p className="pbnc-quiz-foot">The quiz runs in your browser. Nothing is sent anywhere.</p>
    </div>
  );
};

// ---------- small pieces ----------

const FaqItem: React.FC<{ q: string; a: string; id: string }> = ({ q, a, id }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pbnc-faq-item${open ? ' is-open' : ''}`}>
      <button type="button" className="pbnc-faq-q" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{q}</span>
        <span className="pbnc-faq-plus" aria-hidden="true" />
      </button>
      <div className="pbnc-faq-a" id={id} hidden={!open}><p>{a}</p></div>
    </div>
  );
};

const Check: React.FC = () => (
  <svg viewBox="0 0 16 16" className="pbnc-check" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="7.200" fill="none" stroke="currentColor" strokeWidth="0.900" /><path d="m4.700 8.300 2.200 2.200 4.400-4.800" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// ---------- page ----------

const PBNewC: React.FC = () => {
  const params = useParams();
  const look: Look = params.look === 'green' ? 'green' : 'beige';
  const rootRef = useRef<HTMLDivElement>(null);

  usePageSeo({
    title: 'PurposeBased: from knowing yourself to an epic life, on purpose',
    description: 'Know yourself, find your direction and pursue it with excellence.',
    canonical: 'https://www.humanbased.org/purposebased/new',
    robots: 'noindex,nofollow',
  });

  // Scroll reveal. Content is hidden only once JS runs, so prerendered HTML shows everything.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    root.classList.add('pbnc-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    root.querySelectorAll('.pbnc-r').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [look]);

  // Gentle parallax for the background engravings.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReduced()) return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; root.style.setProperty('--pbnc-sy', String(window.scrollY)); });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  const green = look === 'green';
  // Different engravings in different places; the green look leans on the leaf rosette.
  const A1 = green ? LeafRosette : Guilloche;
  const A2 = green ? RoseEngine : Dial;
  const A3 = green ? Lace : RoseEngine;
  const A4 = green ? Dial : Lace;
  const A5 = green ? LeafRosette : Guilloche;
  const A6 = green ? Guilloche : LeafRosette;

  const art = (C: React.FC<ArtProps>, pos: string, spin: string) => (
    <div className={`pbnc-art ${pos}`} aria-hidden="true"><C className={`pbnc-spin ${spin}`} /></div>
  );

  return (
    <div ref={rootRef} className={`pbnc-page pbnc-look-${look}`}>
      <div className="pbnc-grain" aria-hidden="true" />
      {green && <div className="pbnc-rays" aria-hidden="true"><span /><span /><span /></div>}

      {/* 1. HERO */}
      <section className="pbnc-sec pbnc-hero">
        <div className="pbnc-hero-bg" aria-hidden="true" />
        <div className="pbnc-col">
          <p className="pbnc-eyebrow">Know thyself and thrive</p>
          <h1 className="pbnc-h1">From Know Thyself to an epic life, on purpose.</h1>
          <p className="pbnc-lead">A life of meaning comes from pursuing excellence with purpose. That&rsquo;s exactly what PurposeBased helps you find.</p>
          <StoreButtons className="pbnc-stores" style={{ justifyContent: 'center' }} />
          <div className="pbnc-privacy">
            <ShieldLock />
            <p><strong>Totally private. No account.</strong> We don&rsquo;t sell or see your information.</p>
          </div>
          <p className="pbnc-small pbnc-center">Free to start.</p>
        </div>
      </section>

      {/* 2. VIDEO: hidden until SHOW_VIDEO is true */}
      {SHOW_VIDEO && (
        <section className="pbnc-sec pbnc-tight">
          <div className="pbnc-col">
            <h2 className="pbnc-h3 pbnc-center">Watch: why we built it</h2>
            <div className="pbnc-video">
              {/* TODO(Lui): put the video here (16:9). */}
              <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.200" /><path d="M20 16.500v15l12-7.500Z" fill="currentColor" /></svg>
            </div>
          </div>
        </section>
      )}

      {/* 3. DIAGRAMS AND NUMBERS */}
      <section className="pbnc-sec">
        {art(A2, 'pbnc-art-r', 'pbnc-spin-b')}
        {art(A3, 'pbnc-art-l pbnc-art-mid', 'pbnc-spin-c')}
        <div className="pbnc-col">
          <Stat />
          <Divider />
          <Maslow />
          <Divider />
          <Ikigai />
          <figure className="pbnc-quote pbnc-r">
            <svg viewBox="0 0 44 32" className="pbnc-quote-mark" aria-hidden="true" focusable="false"><path d="M2 30V18C2 9 7 3 16 2v6c-4 1-6 4-6 8h6v14Zm24 0V18c0-9 5-15 14-16v6c-4 1-6 4-6 8h6v14Z" fill="currentColor" /></svg>
            <blockquote>People with a stronger sense of purpose went on to earn more and build more wealth over nine years.</blockquote>
            <figcaption>Hill, Turiano, Mroczek and Burrow, 2016</figcaption>
          </figure>
        </div>
      </section>

      {/* 3b. THE FIVE LEVELS */}
      <section className="pbnc-sec pbnc-band">
        <div className="pbnc-col">
          <p className="pbnc-label pbnc-center">The five levels</p>
          <h2 className="pbnc-h2 pbnc-center pbnc-r">Your path, in five levels.</h2>
          <LevelMap />
          <p className="pbnc-system-line pbnc-r">One system. Five levels. <em>Start with the first.</em></p>
        </div>
      </section>

      {/* 4. THE PROBLEM */}
      <section className="pbnc-sec">
        {art(A4, 'pbnc-art-r', 'pbnc-spin-b')}
        <div className="pbnc-col">
          <p className="pbnc-label">The problem</p>
          <h2 className="pbnc-h2 pbnc-r">Most will spend more time doing grocery lists than planning for life.</h2>
          <div className="pbnc-body pbnc-r">
            <p>Career here. Relationships there. Money somewhere else. Each part gets attention on its own, and the pattern connecting them stays invisible. Purpose isn&rsquo;t a feeling you wait for. It&rsquo;s a structure you can read.</p>
            <p className="pbnc-aside">Every technological revolution rewrites the list of jobs, and this one&rsquo;s moving faster than any before it. The careers your parents trusted are being redrawn while you&rsquo;re still choosing yours.</p>
          </div>
        </div>
      </section>

      {/* 5. THE SOLUTION */}
      <section className="pbnc-sec pbnc-band">
        <div className="pbnc-col">
          <p className="pbnc-label">The solution</p>
          <h2 className="pbnc-h2 pbnc-r">Know yourself. Then move.</h2>
          <div className="pbnc-pillars">
            {PILLARS.map((pl, k) => (
              <div key={pl.name} className="pbnc-card pbnc-pillar pbnc-r" style={{ transitionDelay: `${k * 110}ms` }}>
                <span className="pbnc-pillar-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round"><path d={pl.icon} /></svg>
                </span>
                <div>
                  <h3 className="pbnc-pillar-name">{pl.name}</h3>
                  <p>{pl.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="pbnc-pull pbnc-r">Not another test. A map of your world, and a path to apply it in the real world.</p>
        </div>
      </section>

      {/* 6. STORY */}
      <section className="pbnc-sec pbnc-story-sec">
        {art(A1, 'pbnc-art-l', 'pbnc-spin-c')}
        <div className="pbnc-col">
          <div className="pbnc-story">
            <span className="pbnc-thread" aria-hidden="true" />
            {STORY.map((line, k) => (
              <p key={k} className={`pbnc-story-line pbnc-story-${k} pbnc-r${k === STORY.length - 1 ? ' pbnc-story-last' : ''}`}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE QUIZ */}
      <section className="pbnc-sec">
        <div className="pbnc-col">
          <p className="pbnc-label pbnc-center">Play</p>
          <h2 className="pbnc-h2 pbnc-center pbnc-r">How well do you know the oldest advice there is?</h2>
          <Quiz />
        </div>
      </section>

      {/* HUMANBASED */}
      <section className="pbnc-sec">
        {art(A6, 'pbnc-art-r', 'pbnc-spin-b')}
        <div className="pbnc-col">
          <p className="pbnc-label">Who we are</p>
          <h2 className="pbnc-h2 pbnc-r">Technology at the service of humanity.</h2>
          <div className="pbnc-body pbnc-r">
            <p>PurposeBased is made by HumanBased in Copenhagen. We build for two problems we meet every day: people who don&rsquo;t know themselves well enough to know what to do in life, and communication that quietly wears down the relations we care about.</p>
            <p>PurposeBased answers the first. BasedTalk, coming soon, answers the second. We want to be the proverbial shoulders others can stand on.</p>
          </div>
        </div>
      </section>

      {/* SOCIAL ENTERPRISE */}
      <section className="pbnc-sec pbnc-tight">
        <div className="pbnc-col">
          <div className="pbnc-card pbnc-charter pbnc-r">
            <Fleuron className="pbnc-charter-f" />
            <h2 className="pbnc-h2">A social enterprise, not an app factory.</h2>
            <p>Our profit serves the mission: helping humanity through this technological transition, purposefully. That&rsquo;s why the free plan stays free, why prices follow the size of each economy, why there&rsquo;s a scholarship fund, and why your answers never leave your phone.</p>
          </div>
        </div>
      </section>

      {/* 8 and 9. THE APP, WHAT DO YOU GET? */}
      <section className="pbnc-sec pbnc-band">
        <div className="pbnc-col">
          <p className="pbnc-label">The app</p>
          <h2 className="pbnc-h2 pbnc-r">Free to find your purpose</h2>
          <div className="pbnc-body pbnc-r">
            <p>The free plan has more than enough to help you find your purpose. Premium features are there if you want to go further, and they support our work.</p>
          </div>
          <h3 className="pbnc-h3 pbnc-get-h pbnc-r">What do you get?</h3>
          <ol className="pbnc-take">
            {TAKEAWAYS.map((t, k) => (
              <li key={k} className="pbnc-r" style={{ transitionDelay: `${k * 70}ms` }}>
                <span className="pbnc-take-n" aria-hidden="true">{LEVELS[k].roman}</span>
                <span>{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. PYRAMID */}
      <section className="pbnc-sec">
        {art(A5, 'pbnc-art-l', 'pbnc-spin-c')}
        <div className="pbnc-col">
          <h2 className="pbnc-h2 pbnc-r">Is it just about finding a career?</h2>
          <div className="pbnc-body pbnc-r">
            <p>No. A career is where it starts to show. Fulfilment is built in layers, and most advice jumps straight to the top.</p>
          </div>
          <Pyramid />
          <div className="pbnc-body pbnc-r">
            <p><b>Talent</b> is what you have. <b>Focus</b> is choosing one thing. <b>Excellence</b> is getting very good at it. <b>Purpose</b> is putting it to work for others. <b>Fulfilment</b> is what that feels like.</p>
          </div>
        </div>
      </section>

      {/* 11. REVIEWS placeholder */}
      <section className="pbnc-sec pbnc-tight">
        <div className="pbnc-col">
          <h3 className="pbnc-h3 pbnc-center">What people say</h3>
          <div className="pbnc-placeholder">Placeholder: real reviews go here (name and text, sent by Lui). No invented quotes.</div>
        </div>
      </section>

      {/* 12. PLANS */}
      <section className="pbnc-sec">
        {art(A2, 'pbnc-art-r pbnc-art-mid', 'pbnc-spin-b')}
        <div className="pbnc-col pbnc-col-wide">
          <h2 className="pbnc-h2 pbnc-center pbnc-r">Choose your plan</h2>
          <div className="pbnc-tiers">
            <div className="pbnc-card pbnc-tier-card pbnc-r">
              <h3 className="pbnc-tier-name">Based</h3>
              <div className="pbnc-price">Free</div>
              <p className="pbnc-price-note">Free, always</p>
              <ul className="pbnc-list">{BASED.map((t) => <li key={t}><Check />{t}</li>)}</ul>
              <Link to="/purposebased/get" className="pbnc-btn pbnc-btn-ghost pbnc-btn-full">Get the app</Link>
            </div>
            <div className="pbnc-card pbnc-tier-card pbnc-tier-featured pbnc-r">
              <h3 className="pbnc-tier-name">Blissed</h3>
              <p className="pbnc-plus-heading">Everything in Based, plus:</p>
              <ul className="pbnc-list">{BLISSED.map((t) => <li key={t}><Check />{t}</li>)}</ul>
              <Link to="/purposebased/get" className="pbnc-btn pbnc-btn-full">Get the app</Link>
            </div>
          </div>
          <div className="pbnc-pricing pbnc-r">
            <p>Prices depend on your country. We&rsquo;ve made them lower in smaller economies so everyone can afford it. The highest is around {PRICE_HIGHEST_WEEK} a week, and our offers stack: take the yearly plan and qualify as a student, senior or unemployed, and the whole premium app comes to as little as about {PRICE_LOWEST_WEEK} a week. <b>Just press your store to see your price.</b></p>
            <div className="pbnc-plan-stores">
              <Link to="/purposebased/get" aria-label="See your price on the App Store">
                <img src="/images/badges/download-on-the-app-store-black.svg" alt="Download on the App Store" height={40} />
              </Link>
              <Link to="/purposebased/get" aria-label="See your price on Google Play" className="pbnc-mini-play">
                <img src="/images/badges/get-it-on-google-play.svg" alt="Get it on Google Play" height={60} />
              </Link>
            </div>
            <p className="pbnc-pricing-soft">And if even that&rsquo;s too much right now, keep your money. Write to us: our <a href="/purposebased#scholarship">scholarship fund</a> is there for exactly this.</p>
          </div>
          <p className="pbnc-manual pbnc-r">Every plan comes with a user&rsquo;s manual, so you get the most out of the app from day one.</p>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="pbnc-sec pbnc-band">
        <div className="pbnc-col">
          <p className="pbnc-label">Questions</p>
          <div className="pbnc-faq">
            {FAQ.map((item, k) => <FaqItem key={item.q} q={item.q} a={item.a} id={`pbnc-faq-${k}`} />)}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="pbnc-sec pbnc-final-sec">
        <div className="pbnc-art pbnc-art-c" aria-hidden="true"><A2 className="pbnc-spin pbnc-spin-b" /></div>
        <div className="pbnc-col">
          <h2 className="pbnc-h2 pbnc-final-h pbnc-center pbnc-r">Today might be the day you find your purpose</h2>
          <StoreButtons className="pbnc-stores" style={{ justifyContent: 'center' }} />
        </div>
      </section>

      {/* REFERENCES */}
      <section className="pbnc-sec pbnc-refs-sec">
        <div className="pbnc-col">
          <p className="pbnc-label">References</p>
          <div className="pbnc-refs">
            <p>Durant, W. (1926). <em>The story of philosophy</em>. Simon &amp; Schuster.</p>
            <p>Frankl, V. E. (2006). <em>Man&rsquo;s search for meaning</em> (I. Lasch, Trans.). Beacon Press. (Original work published 1946)</p>
            <p>Hill, P. L., Turiano, N. A., Mroczek, D. K., &amp; Burrow, A. L. (2016). The value of a purposeful life: Sense of purpose predicts greater income and net worth. <em>Journal of Research in Personality, 65</em>, 38-42.</p>
            <p>Making Caring Common. (2023). <em>On edge: Understanding and preventing young adults&rsquo; mental health challenges</em>. Harvard Graduate School of Education. <a href="https://mcc.gse.harvard.edu/reports/on-edge" target="_blank" rel="noopener noreferrer">https://mcc.gse.harvard.edu/reports/on-edge</a></p>
            <p>Maslow, A. H. (1943). A theory of human motivation. <em>Psychological Review, 50</em>(4), 370-396.</p>
            <p>Nietzsche, F. (1997). <em>Twilight of the idols</em> (R. Polt, Trans.). Hackett. (Original work published 1889)</p>
            <p>Pausanias. (1935). <em>Description of Greece</em> (W. H. S. Jones, Trans.; Vol. 4, Book 10.24.1). Harvard University Press. (Original work written ca. 150 CE)</p>
            <p className="pbnc-refs-note">Note: &ldquo;The two most important days in your life&rdquo; is widely attributed to Mark Twain; no original source has been found.</p>
          </div>
        </div>
      </section>


      <style href="pb-new-c" precedence="pb">{`
        .pbnc-page {
          --bg: #FBF7EE; --bg2: #F4EBD8; --card: #FFFDF8;
          --ink: #0A1628; --body: #2C3850; --mute: #5B6478;
          --gold: #C4A85A; --gold-d: #8A6A1F; --amber: #B85C2A;
          --line: rgba(138,106,31,.30); --hair: rgba(10,22,40,.13);
          --art-a: #A98A3C; --art-b: #0A1628; --art-o: .42;
          --stage-1: #0A1628; --stage-2: #13294A;
          --dawn: linear-gradient(to bottom, rgba(10,22,40,0) 0, #0A1628 40px, #101F37 150px, #2A2F45 214px, #7A5F52 258px, #D9A56A 300px, #F0D3A0 338px, #F8EBD0 384px, var(--bg) 450px,
            var(--bg) calc(100% - 230px), #EBD9B6 calc(100% - 180px), #B79C86 calc(100% - 130px), #4E5670 calc(100% - 80px), #14263F calc(100% - 40px), #0A1628 calc(100% - 8px), #0A1628 100%);
          position: relative; isolation: isolate; overflow: hidden;
          background: var(--dawn);
          color: var(--body);
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 17px; line-height: 1.62;
          -webkit-font-smoothing: antialiased;
        }
        .pbnc-look-green {
          --bg: #EEF4EE; --bg2: #DDE9DF; --card: rgba(255,255,255,.58);
          --ink: #0E2A22; --body: #24423A; --mute: #4C665C;
          --gold: #B99A48; --gold-d: #76590F; --amber: #2F6B50;
          --line: rgba(47,107,80,.30); --hair: rgba(14,42,34,.14);
          --art-a: #3E7D62; --art-b: #9C7C28; --art-o: .42;
          --stage-1: #0C2A24; --stage-2: #14443A;
          --dawn: linear-gradient(to bottom, rgba(10,22,40,0) 0, #0A1628 40px, #101F37 150px, #26323F 214px, #6E6A55 258px, #D2B278 300px, #E6DDB4 338px, #E9F0DF 384px, var(--bg) 450px,
            var(--bg) calc(100% - 230px), #CFE3D3 calc(100% - 180px), #7FA897 calc(100% - 130px), #2B5557 calc(100% - 80px), #0E2436 calc(100% - 40px), #0A1628 calc(100% - 8px), #0A1628 100%);
        }
        :where(.pbnc-page) *, :where(.pbnc-page) *::before, :where(.pbnc-page) *::after { box-sizing: border-box; }
        :where(.pbnc-page) :where(p, h1, h2, h3, ul, ol) { margin: 0; padding: 0; }
        :where(.pbnc-page) :where(ul, ol) { list-style: none; }
        :where(.pbnc-page) a { color: var(--gold-d); text-underline-offset: 3px; }
        :where(.pbnc-page) :where(b, strong) { color: var(--ink); font-weight: 600; }

        /* paper grain (beige) and glass light (green) */
        .pbnc-grain { position: absolute; inset: 400px 0 200px; z-index: -1; pointer-events: none; opacity: .5; mix-blend-mode: multiply;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .38 0 0 0 0 .2 0 0 0 .55 -.12'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
          -webkit-mask-image: linear-gradient(to bottom, transparent, #000 120px, #000 calc(100% - 120px), transparent); mask-image: linear-gradient(to bottom, transparent, #000 120px, #000 calc(100% - 120px), transparent); }
        .pbnc-look-green .pbnc-grain { opacity: 1; mix-blend-mode: normal; background-image:
          radial-gradient(520px 420px at 12% 6%, rgba(255,255,255,.85), transparent 70%),
          radial-gradient(480px 520px at 96% 17%, rgba(255,252,224,.6), transparent 70%),
          radial-gradient(560px 560px at 0% 36%, rgba(196,226,205,.9), transparent 70%),
          radial-gradient(520px 520px at 100% 55%, rgba(255,255,255,.8), transparent 70%),
          radial-gradient(560px 520px at 6% 74%, rgba(255,250,220,.55), transparent 70%),
          radial-gradient(520px 520px at 96% 92%, rgba(200,228,208,.9), transparent 70%); }
        .pbnc-rays { position: absolute; top: 330px; left: 50%; width: 1400px; height: 1500px; margin-left: -700px; z-index: -1; pointer-events: none; overflow: hidden;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 16%, #000 50%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 16%, #000 50%, transparent 100%); }
        .pbnc-rays span { position: absolute; top: -200px; left: 50%; width: 150px; height: 1900px; margin-left: -75px; transform-origin: 50% 0;
          background: linear-gradient(to right, transparent, rgba(255,255,255,.75) 45%, rgba(255,250,214,.6) 55%, transparent); filter: blur(14px); animation: pbnc-ray 17s ease-in-out infinite alternate; }
        .pbnc-rays span:nth-child(1) { --r0: -27deg; --r1: -20deg; }
        .pbnc-rays span:nth-child(2) { --r0: 6deg; --r1: 13deg; width: 230px; animation-duration: 23s; opacity: .75; }
        .pbnc-rays span:nth-child(3) { --r0: 31deg; --r1: 24deg; width: 110px; animation-duration: 20s; }
        @keyframes pbnc-ray { from { transform: rotate(var(--r0)); opacity: .5; } to { transform: rotate(var(--r1)); opacity: 1; } }

        /* layout */
        .pbnc-sec { position: relative; padding: 58px 20px; }
        .pbnc-tight { padding-top: 22px; padding-bottom: 34px; }
        .pbnc-col { position: relative; z-index: 1; max-width: 560px; margin: 0 auto; }
        .pbnc-center { text-align: center; }
        .pbnc-band::before { content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background: linear-gradient(to bottom, transparent, var(--bg2) 90px, var(--bg2) calc(100% - 90px), transparent); opacity: .85; }
        .pbnc-look-green .pbnc-band::before { opacity: .6; }

        /* background engravings */
        .pbnc-art { position: absolute; z-index: 0; width: 620px; height: 620px; pointer-events: none; color: var(--art-a); opacity: var(--art-o);
          transform: translate3d(0, calc(var(--pbnc-sy, 0) * var(--pf, -0.03) * 1px), 0); will-change: transform; }
        .pbnc-art svg { display: block; width: 100%; height: 100%; }
        .pbnc-ink2 { stroke: var(--art-b); }
        .pbnc-art svg g { stroke-width: 1.05; }
        .pbnc-art .pbnc-ink2 { opacity: .55; }
        .pbnc-art-r { right: -310px; top: 40px; --pf: -0.035; }
        .pbnc-art-l { left: -330px; top: 10px; --pf: 0.03; }
        .pbnc-art-low { top: auto; bottom: -260px; }
        .pbnc-art-mid { top: 46%; }
        .pbnc-art-c { left: 50%; top: 50%; margin: -310px 0 0 -310px; opacity: calc(var(--art-o) * 1.1); --pf: 0; }
        .pbnc-spin { animation: pbnc-spin 240s linear infinite; transform-origin: 50% 50%; }
        .pbnc-spin-b { animation: pbnc-spin 300s linear infinite reverse; }
        .pbnc-spin-c { animation: pbnc-breathe 16s ease-in-out infinite alternate; }
        @keyframes pbnc-spin { to { transform: rotate(360deg); } }
        @keyframes pbnc-breathe { from { transform: rotate(-5deg) scale(.96); } to { transform: rotate(5deg) scale(1.03); } }
        @media (min-width: 900px) {
          .pbnc-art { width: 760px; height: 760px; }
          .pbnc-art-r { right: calc(50% - 760px); }
          .pbnc-art-l { left: calc(50% - 780px); }
          .pbnc-art-c { margin: -380px 0 0 -380px; }
        }

        /* type */
        .pbnc-eyebrow, .pbnc-label { font-size: 12px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--gold-d); }
        .pbnc-label { margin-bottom: 12px; display: flex; align-items: center; gap: 10px; }
        .pbnc-label::before { content: ''; width: 26px; height: 1px; background: currentColor; opacity: .7; }
        .pbnc-label.pbnc-center { justify-content: center; }
        .pbnc-label.pbnc-center::after { content: ''; width: 26px; height: 1px; background: currentColor; opacity: .7; }
        .pbnc-h1, .pbnc-h2, .pbnc-h3 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; color: var(--ink); font-weight: 600; text-wrap: balance; }
        .pbnc-h1 { font-size: clamp(40px, 10.4vw, 54px); line-height: 1.02; letter-spacing: -.012em; margin-top: 14px; }
        .pbnc-h2 { font-size: clamp(31px, 7.8vw, 40px); line-height: 1.08; letter-spacing: -.008em; }
        .pbnc-h3 { font-size: 26px; line-height: 1.15; }
        .pbnc-look-beige .pbnc-h1, .pbnc-look-beige .pbnc-h2 { text-shadow: 0 1px 0 rgba(255,255,255,.9); }
        .pbnc-lead { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 23px; line-height: 1.3; font-style: italic; font-weight: 500; color: var(--body); margin-top: 16px; text-wrap: balance; }
        .pbnc-body { margin-top: 18px; display: grid; gap: 14px; }
        .pbnc-small { font-size: 14px; color: var(--mute); margin-top: 14px; }
        .pbnc-gap { margin-top: 34px; }

        /* reveal */
        .pbnc-js .pbnc-r { opacity: 0; transform: translateY(16px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1); }
        .pbnc-js .pbnc-r.in { opacity: 1; transform: none; }

        /* divider */
        .pbnc-divider { display: flex; align-items: center; gap: 14px; margin: 44px auto 40px; max-width: 300px; color: var(--gold-d); }
        .pbnc-divider span { flex: 1; height: 1px; background: linear-gradient(to right, transparent, currentColor); opacity: .6; }
        .pbnc-divider span:last-child { transform: scaleX(-1); }
        .pbnc-divider-f { width: 22px; height: 22px; }

        /* cards */
        .pbnc-card { position: relative; background: var(--card); border: 1px solid var(--line); border-radius: 6px; padding: 28px 24px;
          box-shadow: inset 0 1px 0 #fff, 0 0 0 4px var(--card), 0 0 0 5px var(--line), 0 24px 44px -30px rgba(90,60,10,.5); }
        .pbnc-look-green .pbnc-card { border-radius: 22px; border-color: rgba(255,255,255,.9); overflow: hidden;
          -webkit-backdrop-filter: blur(12px) saturate(1.25); backdrop-filter: blur(12px) saturate(1.25);
          box-shadow: inset 0 1px 0 #fff, inset 0 -18px 36px -26px rgba(47,107,80,.35), 0 0 0 1px rgba(47,107,80,.16), 0 26px 50px -30px rgba(14,60,44,.45); }
        .pbnc-look-green .pbnc-card::after { content: ''; position: absolute; top: -40%; bottom: -40%; left: -60%; width: 46%; pointer-events: none;
          background: linear-gradient(100deg, transparent, rgba(255,255,255,.7), transparent); transform: rotate(8deg); animation: pbnc-sheen 9s ease-in-out infinite; }
        @keyframes pbnc-sheen { 0%, 55% { left: -60%; } 100% { left: 130%; } }

        /* 1. hero */
        .pbnc-hero { padding-top: 306px; padding-bottom: 34px; text-align: center; }
        .pbnc-hero-bg { position: absolute; top: 0; left: 50%; width: min(100%, 1920px); height: 372px; transform: translateX(-50%); z-index: 0; pointer-events: none;
          background: url('/images/purposebased/hero-bg.webp') 66% 50% / cover no-repeat;
          --fy: linear-gradient(to bottom, transparent 0, rgba(0,0,0,.25) 22px, rgba(0,0,0,.8) 54px, #000 84px, #000 52%, rgba(0,0,0,.82) 62%, rgba(0,0,0,.5) 74%, rgba(0,0,0,.2) 87%, transparent 100%);
          --fx: linear-gradient(to right, transparent 0, #000 9%, #000 91%, transparent 100%);
          -webkit-mask-image: var(--fy); mask-image: var(--fy); }
        @media (min-width: 700px) { .pbnc-hero-bg { height: 470px; background-position: 50% 42%; } }
        @media (min-width: 1500px) { .pbnc-hero-bg { -webkit-mask-image: var(--fy), var(--fx); mask-image: var(--fy), var(--fx); -webkit-mask-composite: source-in; mask-composite: intersect; } }
          filter: drop-shadow(0 0 16px rgba(228,196,110,.45)); }
        .pbnc-hero .pbnc-eyebrow { color: var(--ink); opacity: .82; }
        .pbnc-stores { margin-top: 24px; }
        .pbnc-page .pbnc-stores.pbsb-row { --bh: clamp(40px, 14vw, 62px); gap: 16px; }
        @media (max-width: 480px) { .pbnc-page .pbnc-stores.pbsb-row { flex-direction: row; flex-wrap: nowrap; justify-content: center; gap: 12px; --bh: clamp(38px, 11.6vw, 52px); } }
        .pbnc-privacy { display: flex; align-items: center; gap: 14px; text-align: left; margin: 26px auto 0; max-width: 430px; padding: 15px 18px; border-radius: 6px;
          background: var(--card); border: 1px solid var(--line); color: var(--body); font-size: 15.5px; line-height: 1.4;
          box-shadow: inset 0 1px 0 #fff, 0 0 0 4px var(--bg), 0 0 0 5px var(--line), 0 18px 34px -26px rgba(90,60,10,.55); }
        .pbnc-look-green .pbnc-privacy { border-radius: 18px; border-color: rgba(255,255,255,.95); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
          box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(47,107,80,.18), 0 18px 34px -24px rgba(14,60,44,.45); }
        .pbnc-privacy strong { display: block; font-size: 16.5px; }
        .pbnc-shield { flex: none; width: 34px; height: 38px; color: var(--gold-d); }

        /* 2. stat */
        .pbnc-stat { text-align: center; }
        .pbnc-stat-medal { position: relative; width: 250px; height: 250px; margin: 0 auto 8px; display: grid; place-items: center; }
        .pbnc-stat-ring { position: absolute; inset: 0; width: 100%; height: 100%; color: var(--gold); --art-b: var(--ink); animation: pbnc-spin 160s linear infinite; }
        .pbnc-stat-ring .pbnc-ink2 { opacity: .4; }
        .pbnc-look-green .pbnc-stat-ring { color: var(--art-a); --art-b: var(--gold-d); }
        .pbnc-stat-num { position: relative; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-weight: 600; font-size: 92px; line-height: 1; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; letter-spacing: -.02em; }
        .pbnc-stat-num small { font-size: 44px; color: var(--amber); margin-left: 2px; }
        .pbnc-stat-text { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 24px; line-height: 1.25; color: var(--ink); font-weight: 500; max-width: 400px; margin: 0 auto; text-wrap: balance; }
        .pbnc-stat-src { font-size: 12.5px; color: var(--mute); margin-top: 12px; letter-spacing: .02em; }

        /* 2. level game */
        .pbnc-game-wrap { margin-top: 26px; }
        .pbnc-xp-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; font-weight: 600; color: var(--gold-d); }
        .pbnc-xp-count { color: var(--ink); letter-spacing: .08em; font-variant-numeric: tabular-nums; }
        .pbnc-xp-bar { position: relative; height: 12px; margin-top: 8px; border-radius: 99px; background: rgba(10,22,40,.08); border: 1px solid var(--line); overflow: hidden; box-shadow: inset 0 1px 2px rgba(10,22,40,.12); }
        .pbnc-xp-fill { position: absolute; inset: 0 auto 0 0; border-radius: 99px; background: linear-gradient(90deg, #A9883A, #E8D08A 60%, #C4A85A); transition: width .9s cubic-bezier(.2,.8,.2,1); box-shadow: 0 0 12px rgba(196,168,90,.8); }
        .pbnc-xp-fill::after { content: ''; position: absolute; inset: 0; background: repeating-linear-gradient(115deg, transparent 0 8px, rgba(255,255,255,.35) 8px 10px); }
        .pbnc-xp-ticks { position: absolute; inset: 0; display: flex; justify-content: space-evenly; }
        .pbnc-xp-ticks i { width: 1px; background: rgba(10,22,40,.22); }
        .pbnc-map-frame { position: relative; margin-top: 16px; border-radius: 6px; background: radial-gradient(120% 90% at 50% 40%, #FFFEFA 30%, #F6EAD0 100%); border: 1px solid var(--line);
          box-shadow: inset 0 1px 0 #fff, inset 0 0 60px rgba(196,168,90,.2), 0 0 0 4px var(--bg), 0 0 0 5px var(--line), 0 30px 50px -34px rgba(90,60,10,.6); transition: box-shadow 1s ease; }
        .pbnc-look-green .pbnc-map-frame { background: radial-gradient(120% 90% at 50% 40%, rgba(255,255,255,.85) 30%, rgba(206,230,214,.8) 100%); border-radius: 20px; border-color: rgba(255,255,255,.95); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
          box-shadow: inset 0 1px 0 #fff, inset 0 0 60px rgba(120,180,150,.22), 0 0 0 1px rgba(47,107,80,.18), 0 30px 50px -32px rgba(14,60,44,.5); }
        .pbnc-game.is-complete .pbnc-map-frame { box-shadow: inset 0 1px 0 #fff, inset 0 0 80px rgba(228,196,110,.4), 0 0 0 4px var(--bg), 0 0 0 5px var(--gold), 0 0 46px rgba(228,196,110,.6); }
        .pbnc-map { display: block; width: 100%; height: auto; overflow: visible; }
        .pbnc-map-ink { stroke: var(--ink); color: var(--ink); opacity: .5; }
        .pbnc-map-land { stroke: var(--ink); opacity: .62; }
        .pbnc-seal-size { transform: scale(1.14); transform-origin: 0 0; }
        .pbnc-wash-hill { fill: rgba(196,168,90,.2); }
        .pbnc-wash-sea { fill: rgba(64,104,150,.13); }
        .pbnc-look-green .pbnc-wash-hill { fill: rgba(92,160,122,.2); }
        .pbnc-look-green .pbnc-wash-sea { fill: rgba(60,130,150,.14); }
        .pbnc-look-green .pbnc-map-land { stroke: #1F5A44; opacity: .72; }
        .pbnc-route { stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: .1 7; stroke-linecap: round; opacity: .5; transition: stroke .6s ease, opacity .6s ease, stroke-width .6s ease; }
        .pbnc-route.is-walked { stroke: var(--amber); stroke-width: 2.4; stroke-dasharray: 7 5; opacity: 1; }
        .pbnc-look-green .pbnc-route.is-walked { stroke: var(--gold-d); }
        .pbnc-node { cursor: pointer; outline: none; -webkit-tap-highlight-color: transparent; }
        .pbnc-node-hit { fill: transparent; }
        .pbnc-node-halo { fill: none; stroke: var(--gold); stroke-width: 1.5; opacity: 0; transform-origin: 0 0; }
        .pbnc-node-ripple { fill: none; stroke: var(--gold); stroke-width: 2; opacity: 0; transform-origin: 0 0; }
        .pbnc-node:focus-visible .pbnc-node-halo { opacity: 1; stroke: var(--amber); stroke-width: 2.5; }
        .pbnc-seal { transform-origin: 0 0; transition: transform .25s ease; }
        .pbnc-node:hover .pbnc-seal { transform: scale(1.05); }
        .pbnc-seal-body { fill: #FFFDF8; stroke: var(--ink); stroke-width: 1; stroke-opacity: .7; filter: drop-shadow(0 2px 3px rgba(10,22,40,.18)); transition: fill .4s ease; }
        .pbnc-look-green .pbnc-seal-body { fill: #F4F9F4; }
        .pbnc-seal-ring { fill: none; stroke: var(--ink); stroke-width: .7; stroke-opacity: .4; stroke-dasharray: 2 2.5; }
        .pbnc-seal-beads { fill: var(--ink); opacity: .35; }
        .pbnc-seal-num { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 21px; font-weight: 600; fill: var(--ink); opacity: .6; letter-spacing: .02em; }
        .pbnc-node.is-next .pbnc-seal-body { stroke: var(--gold-d); stroke-opacity: 1; stroke-width: 1.4; }
        .pbnc-node.is-next .pbnc-seal-num { opacity: .9; }
        .pbnc-node.is-next .pbnc-node-halo { animation: pbnc-halo 2.2s ease-out infinite; }
        .pbnc-node.is-next .pbnc-seal { animation: pbnc-invite 2.2s ease-in-out infinite; }
        @keyframes pbnc-halo { 0% { opacity: .9; transform: scale(.9); } 100% { opacity: 0; transform: scale(1.5); } }
        @keyframes pbnc-invite { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
        .pbnc-node.is-open .pbnc-seal-body { fill: url(#pbnc-seal-gold); stroke: #7A5E18; stroke-opacity: 1; stroke-width: 1.2; filter: drop-shadow(0 3px 4px rgba(90,60,10,.45)); }
        .pbnc-node.is-open .pbnc-seal-ring { stroke: #5E4710; stroke-opacity: .8; stroke-dasharray: none; }
        .pbnc-node.is-open .pbnc-seal-beads { fill: #5E4710; opacity: .8; }
        .pbnc-node.is-open .pbnc-seal-num { fill: #0A1628; opacity: 1; }
        .pbnc-node.is-sel .pbnc-node-halo { opacity: 1; stroke: var(--amber); stroke-width: 1.6; stroke-dasharray: 3 3; }
        .pbnc-node.is-stamp .pbnc-seal { animation: pbnc-stamp .62s cubic-bezier(.2,1.5,.4,1) both; }
        .pbnc-node.is-stamp .pbnc-node-ripple { animation: pbnc-ripple .9s ease-out .22s both; }
        @keyframes pbnc-stamp { 0% { transform: scale(2) rotate(-18deg); opacity: 0; } 45% { transform: scale(.88) rotate(2deg); opacity: 1; } 70% { transform: scale(1.06) rotate(-1deg); } 100% { transform: scale(1) rotate(0); } }
        @keyframes pbnc-ripple { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(2.1); } }
        .pbnc-node.is-nudge .pbnc-seal { animation: pbnc-shake .4s ease both; }
        @keyframes pbnc-shake { 20% { transform: translateX(-4px); } 40% { transform: translateX(4px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(2px); } }
        .pbnc-node-label text { paint-order: stroke; stroke: var(--card); stroke-width: 5px; stroke-linejoin: round; }
        .pbnc-look-green .pbnc-node-label text { stroke: #F1F7F1; }
        .pbnc-nl-k { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 9.5px; font-weight: 700; letter-spacing: .2em; fill: var(--gold-d); }
        .pbnc-nl-n { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 21px; font-style: italic; font-weight: 600; fill: var(--ink); }
        .pbnc-node-label { opacity: .85; transition: opacity .5s ease; }
        .pbnc-node-label.is-open { opacity: 1; }
        .pbnc-final { opacity: 0; transition: opacity 1.2s ease .3s; pointer-events: none; }
        .pbnc-final-rays { stroke: var(--gold-d); transform-origin: 0 0; }
        .pbnc-game.is-complete .pbnc-final { opacity: 1; }
        .pbnc-game.is-complete .pbnc-final-rays { animation: pbnc-spin 40s linear infinite; }
        .pbnc-level-card { margin-top: 18px; padding: 22px 22px 24px; overflow: hidden; border-radius: 6px; background: var(--card); border: 1px solid var(--line); min-height: 460px;
          box-shadow: inset 0 1px 0 #fff, 0 18px 36px -28px rgba(90,60,10,.5); }
        .pbnc-look-green .pbnc-level-card { border-radius: 20px; border-color: rgba(255,255,255,.95); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(47,107,80,.18), 0 18px 36px -26px rgba(14,60,44,.45); }
        .pbnc-level-in { animation: pbnc-rise .5s ease both; }
        @keyframes pbnc-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .pbnc-level-k { font-size: 11.5px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--gold-d); }
        .pbnc-level-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 29px; line-height: 1.1; font-weight: 600; color: var(--ink); margin-top: 4px; }
        .pbnc-level-body { margin-top: 8px; font-size: 16.5px; }
        .pbnc-reward { display: flex; align-items: center; gap: 12px; margin-top: 14px; font-size: 16px; color: var(--ink); }
        .pbnc-reward-badge, .pbnc-tray-badge { flex: none; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; color: #0A1628;
          background: radial-gradient(circle at 36% 30%, #F3E2A6, #D2B463 58%, #A9883A); box-shadow: inset 0 0 0 1.5px rgba(94,71,16,.7), inset 0 0 0 4px rgba(255,255,255,.28), 0 3px 8px -2px rgba(90,60,10,.6); }
        .pbnc-reward-badge svg, .pbnc-tray-badge svg { width: 22px; height: 22px; }
        .pbnc-level-done { margin-top: 16px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-style: italic; font-size: 21px; line-height: 1.3; color: var(--gold-d); font-weight: 600; }
        .pbnc-nudge { margin-top: 12px; font-size: 14px; color: var(--amber); font-weight: 500; animation: pbnc-rise .4s ease both; }
        .pbnc-btn { margin-top: 18px; display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 0 26px; border-radius: 99px; cursor: pointer;
          font: 600 15px 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; letter-spacing: .04em; color: #FBF7EE; background: var(--ink); border: 1px solid var(--ink);
          box-shadow: inset 0 0 0 3px var(--ink), inset 0 0 0 4px rgba(228,196,110,.7), 0 10px 20px -12px rgba(10,22,40,.8); transition: transform .2s ease, box-shadow .2s ease; }
        .pbnc-btn:hover { transform: translateY(-2px); }
        .pbnc-btn:focus-visible, .pbnc-bub:focus-visible, .pbnc-faq-q:focus-visible, .pbnc-link-btn:focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; }
        .pbnc-tray { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-top: 18px; }
        .pbnc-tray li { display: grid; justify-items: center; gap: 6px; font-size: 11.5px; letter-spacing: .06em; color: var(--mute); text-align: center; }
        .pbnc-tray-badge { background: transparent; box-shadow: inset 0 0 0 1px var(--line); color: var(--mute); opacity: .7; transition: all .5s ease; }
        .pbnc-tray li.is-won { color: var(--ink); font-weight: 600; }
        .pbnc-tray li.is-won .pbnc-tray-badge { opacity: 1; color: #0A1628; background: radial-gradient(circle at 36% 30%, #F3E2A6, #D2B463 58%, #A9883A);
          box-shadow: inset 0 0 0 1.5px rgba(94,71,16,.7), inset 0 0 0 4px rgba(255,255,255,.28), 0 3px 8px -2px rgba(90,60,10,.6); animation: pbnc-won .6s cubic-bezier(.2,1.6,.4,1) both; }
        @keyframes pbnc-won { from { transform: scale(.5) rotate(-30deg); } to { transform: none; } }
        .pbnc-system-line { margin-top: 30px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 25px; line-height: 1.25; color: var(--ink); font-weight: 600; }
        .pbnc-system-line em { color: var(--gold-d); display: block; }

        .pbnc-level-img { margin: -8px -8px 16px; border-radius: 4px; overflow: hidden; aspect-ratio: 16 / 9; background: #0A1628; box-shadow: 0 0 0 1px var(--gold), 0 0 0 4px var(--card), 0 0 0 5px var(--line); }
        .pbnc-look-green .pbnc-level-img { border-radius: 14px; box-shadow: 0 0 0 1px rgba(255,255,255,.9), 0 10px 24px -14px rgba(14,60,44,.6); }
        .pbnc-level-img img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.24); animation: pbnc-img .9s ease both; }
        .pbnc-level-img-start img { transform: none; animation: none; }
        @keyframes pbnc-img { from { opacity: 0; transform: scale(1.34); } to { opacity: 1; transform: scale(1.24); } }

        /* 3. diagrams */
        .pbnc-fig { margin: 0; }
        .pbnc-fig svg { display: block; width: 100%; height: auto; overflow: visible; }
        .pbnc-fig figcaption { margin: 18px auto 0; max-width: 430px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 22px; line-height: 1.28; font-weight: 500; color: var(--ink); text-wrap: balance; }
        .pbnc-leader { stroke: var(--gold-d); stroke-width: .9; stroke-dasharray: 1.5 3; fill: none; }
        .pbnc-leader-dot { fill: var(--gold-d); }
        .pbnc-m-label { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 18.5px; font-weight: 600; fill: var(--ink); }
        .pbnc-page .pbnc-mtier-0 .pbnc-tier-base { fill: #D9BE73; stroke: #7A5E18; stroke-opacity: 1; }
        .pbnc-mtier-0 .pbnc-tier-hatch { opacity: .5; }
        .pbnc-mtier-0 .pbnc-m-label { fill: var(--gold-d); font-style: italic; font-weight: 700; }
        .pbnc-js .pbnc-maslow .pbnc-tier { opacity: 0; transform: translateY(26px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.9,.3,1.2); }
        .pbnc-js .pbnc-maslow.in .pbnc-tier { opacity: 1; transform: none; }
        .pbnc-js .pbnc-maslow .pbnc-pyr-rays { opacity: 0; transition: opacity 1s ease 1.2s; }
        .pbnc-js .pbnc-maslow.in .pbnc-pyr-rays { opacity: 1; }
        .pbnc-ikigai svg { max-width: 430px; margin: 0 auto; }
        .pbnc-iki-fill { stroke: none; }
        .pbnc-iki-line { fill: none; stroke: var(--ink); stroke-width: 1; stroke-opacity: .7; }
        .pbnc-iki-eng { fill: none; stroke: var(--ink); stroke-width: .6; stroke-opacity: .4; }
        .pbnc-iki-a .pbnc-iki-fill { fill: rgba(196,168,90,.26); }
        .pbnc-iki-b .pbnc-iki-fill { fill: rgba(184,92,42,.17); }
        .pbnc-iki-c .pbnc-iki-fill { fill: rgba(40,80,140,.15); }
        .pbnc-iki-d .pbnc-iki-fill { fill: rgba(60,130,100,.17); }
        .pbnc-iki-label { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 16px; font-weight: 700; fill: var(--ink); }
        .pbnc-iki-glow { fill: rgba(240,217,140,.55); filter: blur(8px); }
        .pbnc-iki-seal { fill: #DCC176; stroke: #7A5E18; stroke-width: 1.2; }
        .pbnc-iki-seal-ring { fill: none; stroke: #5E4710; stroke-width: .7; stroke-dasharray: 1.5 2; }
        .pbnc-iki-word { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 18px; font-style: italic; font-weight: 700; fill: #0A1628; }
        .pbnc-iki-core-in { transform-origin: 0 0; }
        .pbnc-js .pbnc-ikigai .pbnc-iki { opacity: 0; transform: translate(var(--dx), var(--dy)); transition: opacity 1s ease, transform 1.5s cubic-bezier(.2,.8,.2,1); }
        .pbnc-js .pbnc-ikigai.in .pbnc-iki { opacity: 1; transform: none; }
        .pbnc-js .pbnc-ikigai .pbnc-iki-label { opacity: 0; transition: opacity .8s ease .9s; }
        .pbnc-js .pbnc-ikigai.in .pbnc-iki-label { opacity: 1; }
        .pbnc-js .pbnc-ikigai .pbnc-iki-core-in { opacity: 0; transform: scale(.3) rotate(-40deg); transition: opacity .6s ease 1.3s, transform .9s cubic-bezier(.2,1.5,.4,1) 1.3s; }
        .pbnc-js .pbnc-ikigai.in .pbnc-iki-core-in { opacity: 1; transform: none; }
        .pbnc-quote { position: relative; margin: 56px 0 0; padding: 34px 6px 30px; text-align: center; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .pbnc-quote::before, .pbnc-quote::after { content: ''; position: absolute; left: 0; right: 0; height: 1px; background: var(--line); }
        .pbnc-quote::before { top: 4px; } .pbnc-quote::after { bottom: 4px; }
        .pbnc-quote-mark { width: 40px; height: 29px; color: var(--gold); }
        .pbnc-quote blockquote { margin: 12px 0 0; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: clamp(30px, 7.6vw, 38px); line-height: 1.12; font-weight: 600; font-style: italic; color: var(--ink); text-wrap: balance; }
        .pbnc-quote figcaption { margin-top: 16px; font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; font-weight: 600; color: var(--gold-d); }

        /* 4, 5 */
        .pbnc-aside { font-size: 15px; line-height: 1.6; color: var(--mute); padding-left: 16px; border-left: 1px solid var(--gold); }
        .pbnc-pillars { display: grid; gap: 22px; margin-top: 26px; }
        .pbnc-pillar { display: flex; gap: 18px; align-items: flex-start; padding: 22px 22px; }
        .pbnc-pillar-icon { flex: none; display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; color: var(--gold-d); background: var(--bg); box-shadow: inset 0 0 0 1px var(--gold-d), inset 0 0 0 4px var(--bg), inset 0 0 0 5px var(--line); }
        .pbnc-pillar-icon svg { width: 26px; height: 26px; }
        .pbnc-pillar-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 27px; line-height: 1.1; font-weight: 600; color: var(--ink); margin-bottom: 4px; }
        .pbnc-video { margin-top: 14px; aspect-ratio: 16 / 9; display: grid; place-items: center; border-radius: 8px; background: #0A1628; color: var(--gold); box-shadow: 0 0 0 1px var(--gold), 0 0 0 5px var(--bg), 0 0 0 6px var(--line); }
        .pbnc-video svg { width: 56px; height: 56px; }

        /* 3. story */
        .pbnc-story-sec { padding-top: 40px; padding-bottom: 70px; }
        .pbnc-story { position: relative; padding: 8px 0 8px 30px; }
        .pbnc-thread { position: absolute; left: 6px; top: 0; bottom: 0; width: 1px; background: linear-gradient(to bottom, transparent, var(--gold-d) 8%, var(--gold-d) 88%, var(--gold)); opacity: .55; }
        .pbnc-story-line { position: relative; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-style: italic; font-weight: 500; font-size: clamp(25px, 6.2vw, 31px); line-height: 1.18; color: var(--ink); padding: 15px 0; text-indent: -.42em; text-wrap: balance; }
        .pbnc-story-line::before { content: ''; position: absolute; left: -28px; top: calc(15px + .52em); width: 9px; height: 9px; border-radius: 50%; background: var(--bg); border: 1px solid var(--gold-d); text-indent: 0; }
        .pbnc-story-line::after { content: ''; position: absolute; left: -18px; top: calc(15px + .52em + 4px); height: 1px; background: var(--gold-d); opacity: .5; }
        .pbnc-story-1 { margin-left: 26px; } .pbnc-story-1::after { width: 34px; }
        .pbnc-story-2 { margin-left: 10px; } .pbnc-story-2::after { width: 18px; }
        .pbnc-story-3 { margin-left: 40px; } .pbnc-story-3::after { width: 48px; }
        .pbnc-story-4 { margin-left: 18px; } .pbnc-story-4::after { width: 26px; }
        .pbnc-story-0::after { width: 8px; } .pbnc-story-5::after { width: 8px; }
        .pbnc-story-1::before, .pbnc-story-2::before, .pbnc-story-3::before, .pbnc-story-4::before { left: -28px; }
        .pbnc-story-1::before { left: -54px; } .pbnc-story-1::after { left: -44px; }
        .pbnc-story-2::before { left: -38px; } .pbnc-story-2::after { left: -28px; }
        .pbnc-story-3::before { left: -68px; } .pbnc-story-3::after { left: -58px; }
        .pbnc-story-4::before { left: -46px; } .pbnc-story-4::after { left: -36px; }
        .pbnc-story-last { margin-top: 14px; font-size: clamp(31px, 7.8vw, 40px); font-weight: 600; color: var(--gold-d); }
        .pbnc-story-last::before { background: var(--gold); border-color: var(--gold-d); box-shadow: 0 0 0 4px rgba(196,168,90,.28), 0 0 18px rgba(196,168,90,.9); }
        .pbnc-js .pbnc-story-line.pbnc-r { transform: translateX(-14px); transition-duration: 1.1s; }
        .pbnc-js .pbnc-story-line.pbnc-r.in { transform: none; }

        /* 5. pull quote */
        .pbnc-pull { margin-top: 26px; padding: 4px 0 4px 20px; border-left: 2px solid var(--gold); font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 27px; line-height: 1.2; font-weight: 600; font-style: italic; color: var(--ink); text-wrap: balance; }

        /* 6. pyramid */
        .pbnc-pyr { margin: 26px auto 6px; max-width: 440px; }
        .pbnc-pyr svg { display: block; width: 100%; height: auto; overflow: visible; }
        .pbnc-hatch-line { stroke: var(--ink); stroke-width: .7; opacity: .34; }
        .pbnc-tier-base { fill: var(--card); stroke: var(--ink); stroke-width: 1; stroke-opacity: .75; }
        .pbnc-look-green .pbnc-tier-base { fill: #F6FAF6; }
        .pbnc-tier-hi { stroke: var(--gold); stroke-width: 1; opacity: .9; }
        .pbnc-tier-label { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 22px; font-weight: 700; fill: var(--ink); letter-spacing: .04em; paint-order: stroke; stroke: var(--card); stroke-width: 7px; stroke-linejoin: round; }
        .pbnc-look-green .pbnc-tier-label { stroke: #F6FAF6; }
        .pbnc-page .pbnc-tier-0 .pbnc-tier-base { fill: #D9BE73; stroke: #7A5E18; stroke-opacity: 1; }
        .pbnc-tier-0 .pbnc-tier-hatch { opacity: .5; }
        .pbnc-page .pbnc-tier-0 .pbnc-tier-label { stroke: #E3CB86; fill: #0A1628; font-size: 20px; }
        .pbnc-tier-0 .pbnc-tier-hi { stroke: #fff; }
        .pbnc-pyr-rays { stroke: var(--gold-d); }
        .pbnc-js .pbnc-pyr .pbnc-tier { opacity: 0; transform: translateY(26px); transition: opacity .7s ease, transform .7s cubic-bezier(.2,.9,.3,1.2); }
        .pbnc-js .pbnc-pyr.in .pbnc-tier { opacity: 1; transform: none; }
        .pbnc-js .pbnc-pyr .pbnc-pyr-rays { opacity: 0; transition: opacity 1s ease 1.2s; }
        .pbnc-js .pbnc-pyr.in .pbnc-pyr-rays { opacity: 1; }

        /* 7. quiz */
        .pbnc-quiz { position: relative; margin-top: 26px; padding: 20px 18px 18px; border-radius: 22px; overflow: hidden; color: #E9E2CF;
          background: radial-gradient(120% 80% at 50% 0%, var(--stage-2), var(--stage-1) 70%);
          box-shadow: inset 0 0 0 1px rgba(228,196,110,.55), inset 0 0 0 5px var(--stage-1), inset 0 0 0 6px rgba(228,196,110,.28), 0 34px 60px -34px rgba(10,22,40,.85); }
        .pbnc-quiz-art { position: absolute; width: 560px; height: 560px; left: 50%; top: 50%; margin: -280px 0 0 -280px; color: #E4C46E; --art-b: #9FB4D6; opacity: .12; pointer-events: none; animation: pbnc-spin 200s linear infinite; }
        .pbnc-quiz > *:not(.pbnc-quiz-art) { position: relative; }
        .pbnc-hud { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 10px; padding: 4px 6px 16px; border-bottom: 1px solid rgba(228,196,110,.25); }
        .pbnc-hud-cell { display: grid; gap: 1px; }
        .pbnc-hud-right { justify-items: end; }
        .pbnc-hud-k { font-size: 10.5px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #C9B273; }
        .pbnc-hud-v { display: inline-flex; align-items: baseline; gap: 5px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 30px; font-weight: 600; line-height: 1; color: #FBF7EE; font-variant-numeric: lining-nums tabular-nums; animation: pbnc-tick .4s ease; }
        .pbnc-hud-v small { font-size: 16px; color: #A9B4C8; }
        @keyframes pbnc-tick { 0% { transform: scale(1.35); color: #F0D98C; } 100% { transform: none; } }
        .pbnc-flame { width: 14px; height: 18px; color: #6C7890; align-self: center; transition: color .3s ease; }
        .pbnc-hud-v.is-hot .pbnc-flame { color: #F0A65A; filter: drop-shadow(0 0 6px rgba(240,166,90,.9)); }
        .pbnc-pips { display: flex; gap: 8px; }
        .pbnc-pips span { width: 11px; height: 11px; border-radius: 50%; border: 1px solid rgba(228,196,110,.6); transition: all .4s ease; }
        .pbnc-pips .is-now { box-shadow: 0 0 0 3px rgba(228,196,110,.25); background: rgba(228,196,110,.35); }
        .pbnc-pips .is-ok { background: #E4C46E; border-color: #E4C46E; box-shadow: 0 0 10px rgba(228,196,110,.9); }
        .pbnc-pips .is-no { background: #55627C; border-color: #55627C; }
        .pbnc-qwrap { animation: pbnc-rise .5s ease both; padding: 18px 4px 4px; }
        .pbnc-q-count { font-size: 11px; font-weight: 700; letter-spacing: .22em; text-transform: uppercase; color: #C9B273; text-align: center; }
        .pbnc-q-text { margin-top: 8px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 25px; line-height: 1.2; font-weight: 600; color: #FBF7EE; text-wrap: balance; min-height: 3.6em; display: grid; align-items: center; }
        .pbnc-bubs { display: grid; gap: 13px; margin-top: 16px; }
        .pbnc-bub { position: relative; display: flex; align-items: center; gap: 14px; width: 100%; min-height: 62px; padding: 8px 20px 8px 9px; border-radius: 99px; cursor: pointer; text-align: left;
          font: 500 16.5px/1.25 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; color: #FBF7EE;
          background: linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.05)); border: 1px solid rgba(228,196,110,.55);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.35), inset 0 -10px 18px -12px rgba(228,196,110,.5), 0 10px 22px -14px rgba(0,0,0,.8);
          transition: background .3s ease, border-color .3s ease, opacity .4s ease, color .3s ease; -webkit-tap-highlight-color: transparent; }
        .pbnc-bub:not(:disabled) { animation: pbnc-float 5.2s ease-in-out infinite; }
        .pbnc-bub:not(:disabled):nth-child(even) { animation-name: pbnc-float-b; }
        @keyframes pbnc-float { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(3px, -5px); } }
        @keyframes pbnc-float-b { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(-3px, 4px); } }
        .pbnc-bub:not(:disabled):hover { background: linear-gradient(180deg, rgba(255,255,255,.26), rgba(255,255,255,.1)); border-color: #F0D98C; }
        .pbnc-bub:not(:disabled):active { transform: scale(.96); animation: none; }
        .pbnc-bub-letter { position: relative; flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 23px; font-weight: 700; color: #0A1628;
          background: radial-gradient(circle at 36% 30%, #F6E8B4, #D2B463 60%, #A9883A); box-shadow: inset 0 0 0 1.5px rgba(94,71,16,.6), 0 2px 6px rgba(0,0,0,.4); }
        .pbnc-bub-letter::after { content: ''; position: absolute; inset: -5px; border-radius: 50%; border: 1px solid #F0D98C; animation: pbnc-pulse 2.4s ease-out infinite; animation-delay: inherit; }
        @keyframes pbnc-pulse { 0% { opacity: .9; transform: scale(.86); } 100% { opacity: 0; transform: scale(1.5); } }
        .pbnc-bubs.is-answered .pbnc-bub { cursor: default; }
        .pbnc-bubs.is-answered .pbnc-bub-letter::after { animation: none; opacity: 0; }
        .pbnc-bub.is-right { color: #0A1628; font-weight: 600; border-color: #F6E8B4; background: linear-gradient(180deg, #F3E2A6, #D2B463 70%, #BFA04E); box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 0 0 3px rgba(240,217,140,.3), 0 0 34px rgba(240,217,140,.7); }
        .pbnc-bub.is-right .pbnc-bub-letter { background: #0A1628; color: #F0D98C; box-shadow: none; }
        .pbnc-bub.is-burst { animation: pbnc-pop .6s cubic-bezier(.2,1.6,.4,1) both; }
        .pbnc-bub.is-lit { animation: pbnc-lit .9s ease .35s both; }
        .pbnc-bub.is-burst::after { content: ''; position: absolute; inset: -4px; border-radius: 99px; border: 2px solid #F6E8B4; animation: pbnc-ring .7s ease-out both; pointer-events: none; }
        @keyframes pbnc-pop { 0% { transform: scale(1); } 30% { transform: scale(1.09, 1.16); } 55% { transform: scale(.96, .93); } 100% { transform: scale(1); } }
        @keyframes pbnc-ring { 0% { opacity: 1; transform: scale(.96); } 100% { opacity: 0; transform: scale(1.14, 1.7); } }
        @keyframes pbnc-lit { 0% { filter: brightness(.6); transform: scale(.97); } 50% { filter: brightness(1.2); transform: scale(1.03); } 100% { filter: none; transform: none; } }
        .pbnc-bub.is-wrong { animation: pbnc-wrong .5s ease both; border-color: #C97A56; background: rgba(184,92,42,.26); color: #F1C9B4; }
        .pbnc-bub.is-wrong .pbnc-bub-letter { background: #8E4A28; color: #F6DDCF; box-shadow: none; }
        @keyframes pbnc-wrong { 0% { transform: scale(1.06); } 20% { transform: translateX(-8px); } 40% { transform: translateX(8px); } 60% { transform: translateX(-5px); } 80% { transform: translateX(4px); } 100% { transform: none; } }
        .pbnc-bub.is-flat { animation: pbnc-deflate .5s ease both; }
        @keyframes pbnc-deflate { to { transform: scale(.93, .86); opacity: .42; } }
        .pbnc-spray { position: absolute; inset: 0; pointer-events: none; }
        .pbnc-spray i { position: absolute; top: 50%; width: var(--s); height: var(--s); margin: calc(var(--s) / -2); border-radius: 50%; background: #F6E8B4; box-shadow: 0 0 8px #F0D98C; opacity: 0; animation: pbnc-particle .95s cubic-bezier(.1,.7,.3,1) both; }
        .pbnc-spray i:nth-child(3n) { background: #fff; border-radius: 1px; }
        .pbnc-spray i:nth-child(4n) { background: #E8A268; }
        @keyframes pbnc-particle { 0% { opacity: 1; transform: rotate(var(--a)) translateY(0) scale(1); } 100% { opacity: 0; transform: rotate(var(--a)) translateY(calc(var(--d) * -1)) scale(.3); } }
        .pbnc-q-after { margin-top: 20px; text-align: center; animation: pbnc-rise .5s ease .25s both; }
        .pbnc-q-verdict { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 24px; font-style: italic; font-weight: 600; color: #F0D98C; }
        .pbnc-q-note { margin-top: 6px; font-size: 15.5px; line-height: 1.55; color: #D5D9E2; }
        .pbnc-btn-gold { color: #0A1628; background: linear-gradient(180deg, #F3E2A6, #D2B463); border-color: #F6E8B4; box-shadow: inset 0 1px 0 rgba(255,255,255,.8), 0 10px 24px -10px rgba(228,196,110,.7); }
        .pbnc-result { text-align: center; padding: 24px 4px 6px; animation: pbnc-rise .6s ease both; }
        .pbnc-result-seal { position: relative; width: 170px; height: 170px; margin: 0 auto 14px; display: grid; place-items: center; }
        .pbnc-result-art { position: absolute; inset: 0; width: 100%; height: 100%; color: #E4C46E; --art-b: #F6E8B4; animation: pbnc-spin 90s linear infinite; filter: drop-shadow(0 0 12px rgba(228,196,110,.5)); }
        .pbnc-result-art g { stroke-width: 1.6; }
        .pbnc-result-score { position: relative; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 38px; font-weight: 700; color: #FBF7EE; background: var(--stage-1); border-radius: 50%; width: 74px; height: 74px; display: flex; align-items: baseline; justify-content: center; line-height: 74px; box-shadow: 0 0 0 1px rgba(228,196,110,.7); font-variant-numeric: lining-nums; }
        .pbnc-result-score small { font-size: 17px; color: #C9B273; margin-left: 2px; }
        .pbnc-result-rank { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 50px; line-height: 1; font-weight: 600; font-style: italic; margin-top: 4px;
          background: linear-gradient(180deg, #FBF0C8, #D2B463); -webkit-background-clip: text; background-clip: text; color: transparent; padding-bottom: 6px; }
        .pbnc-result-meta { font-size: 12.5px; letter-spacing: .14em; text-transform: uppercase; color: #A9B4C8; margin-top: 4px; }
        .pbnc-result-line { margin: 16px auto 0; max-width: 400px; font-size: 16.5px; color: #E3E6EC; }
        .pbnc-link-btn { margin-top: 18px; background: none; border: 0; cursor: pointer; font: 600 14px 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: #F0D98C; text-decoration: underline; text-underline-offset: 4px; padding: 10px; }
        .pbnc-quiz-foot { margin-top: 18px; text-align: center; font-size: 12.5px; color: #A9B4C8; }

        /* 9. charter card */
        .pbnc-charter { text-align: center; padding: 36px 26px 32px; }
        .pbnc-charter .pbnc-h2 { font-size: clamp(28px, 7vw, 34px); }
        .pbnc-charter p { margin-top: 14px; }
        .pbnc-charter-f { width: 34px; height: 34px; color: var(--gold-d); margin-bottom: 12px; }

        /* 10, 11 */
        .pbnc-qa { margin-top: 20px; padding-left: 18px; border-left: 2px solid var(--gold); }
        .pbnc-qa-q { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 25px; font-weight: 600; font-style: italic; color: var(--ink); line-height: 1.2; }
        .pbnc-qa-a { margin-top: 6px; }
        .pbnc-sec .pbnc-qa + .pbnc-h3 { margin-top: 40px; }
        .pbnc-take { margin-top: 12px; }
        .pbnc-take li { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--hair); color: var(--ink); font-size: 17px; line-height: 1.35; }
        .pbnc-take li:last-child { border-bottom: 0; }
        .pbnc-take-n { flex: none; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 18px; font-weight: 700; color: var(--gold-d);
          border: 1px solid var(--gold-d); box-shadow: inset 0 0 0 3px var(--bg2), inset 0 0 0 4px var(--line); background: var(--card); }

        /* 12. placeholders */
        .pbnc-placeholder { margin-top: 14px; padding: 30px 22px; border: 1.5px dashed var(--gold-d); border-radius: 8px; text-align: center; font-size: 14.5px; color: var(--mute); background: rgba(255,255,255,.35); }
        .pbnc-ph-video { aspect-ratio: 16 / 9; display: grid; place-content: center; justify-items: center; gap: 12px; }
        .pbnc-ph-video svg { width: 48px; height: 48px; color: var(--gold-d); }

        /* 12. tier cards (structure of the live page's .pbh-tiers, light) */
        .pbnc-tiers { display: grid; gap: 36px; margin-top: 28px; align-items: start; }
        .pbnc-tier-card { padding: 30px 26px 28px; }
        .pbnc-tier-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 26px; font-weight: 600; color: var(--ink); line-height: 1.1; margin-bottom: 10px; }
        .pbnc-price { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 46px; font-weight: 600; line-height: 1; color: var(--gold-d); }
        .pbnc-price-note { font-size: 13px; color: var(--mute); margin-top: 6px; }
        .pbnc-plus-heading { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-style: italic; font-weight: 600; font-size: 25px; line-height: 1.2; color: var(--gold-d); }
        .pbnc-list { margin-top: 16px; border-top: 1px solid var(--hair); }
        .pbnc-list li { display: flex; gap: 12px; align-items: flex-start; padding: 9px 0; border-bottom: 1px solid var(--hair); color: var(--ink); font-size: 16px; line-height: 1.35; }
        .pbnc-list .pbnc-check { width: 19px; height: 19px; }
        .pbnc-tier-featured { background: linear-gradient(180deg, #FFF8E2, var(--card) 50%); border-color: var(--gold); box-shadow: inset 0 1px 0 #fff, 0 0 0 4px #FFFBEF, 0 0 0 5px var(--gold), 0 30px 54px -30px rgba(138,106,31,.75); }
        .pbnc-look-green .pbnc-tier-featured { background: linear-gradient(180deg, rgba(255,248,220,.92), rgba(255,255,255,.62) 55%); box-shadow: inset 0 1px 0 #fff, 0 0 0 1.5px var(--gold), 0 30px 54px -30px rgba(118,89,15,.6); }
        .pbnc-btn-full { display: flex; width: 100%; margin-top: 22px; text-decoration: none; }
        :where(.pbnc-page) a.pbnc-btn { color: #FBF7EE; }
        .pbnc-page a.pbnc-btn-ghost, .pbnc-btn-ghost { background: transparent; color: var(--ink); box-shadow: inset 0 0 0 3px transparent, inset 0 0 0 4px var(--line); }
        .pbnc-pricing { margin-top: 38px; text-align: center; }
        .pbnc-pricing > p { max-width: 520px; margin-left: auto; margin-right: auto; }
        .pbnc-pricing-soft { margin-top: 18px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-style: italic; font-size: 22px; line-height: 1.28; font-weight: 500; color: var(--ink); text-wrap: balance; }
        .pbnc-get-h { margin-top: 40px; }
        @media (min-width: 820px) {
          .pbnc-col-wide { max-width: 800px; }
          .pbnc-tiers { grid-template-columns: 1fr 1fr; gap: 40px; }
        }

        /* 13. plans (shared bits) */
        .pbnc-plans { display: grid; gap: 36px; margin-top: 28px; }
        .pbnc-plan-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 38px; line-height: 1; font-weight: 600; color: var(--ink); }
        .pbnc-plan-tag { margin-top: 4px; font-size: 12.5px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--gold-d); }
        .pbnc-plan ul { margin-top: 16px; border-top: 1px solid var(--hair); }
        .pbnc-plan li { display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid var(--hair); color: var(--ink); font-size: 16.5px; line-height: 1.35; }
        .pbnc-check { flex: none; width: 20px; height: 20px; margin-top: 1px; color: var(--gold-d); }
        .pbnc-plan-blissed { background: linear-gradient(180deg, #FFF9E6, var(--card) 55%); border-color: var(--gold); box-shadow: inset 0 1px 0 #fff, 0 0 0 4px #FFFBEF, 0 0 0 5px var(--gold), 0 30px 54px -30px rgba(138,106,31,.75); }
        .pbnc-look-green .pbnc-plan-blissed { background: linear-gradient(180deg, rgba(255,249,224,.9), rgba(255,255,255,.6) 60%); box-shadow: inset 0 1px 0 #fff, 0 0 0 1.5px var(--gold), 0 30px 54px -30px rgba(118,89,15,.6); }
        .pbnc-plan-stores { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 20px; }
        .pbnc-plan-stores a { display: block; line-height: 0; transition: transform .2s ease; }
        .pbnc-plan-stores a:hover { transform: translateY(-2px); }
        .pbnc-plan-stores img { display: block; height: 40px; width: auto; }
        .pbnc-plan-stores .pbnc-mini-play img { height: 59.700px; margin: -9.700px; max-width: none; }
        .pbnc-plan-price { margin-top: 12px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-style: italic; font-size: 20px; font-weight: 600; color: var(--ink); line-height: 1.25; }
        .pbnc-manual { margin-top: 30px; text-align: center; font-size: 16.5px; color: var(--ink); text-wrap: balance; }

        /* 14. faq */
        .pbnc-faq { border-top: 1px solid var(--line); }
        .pbnc-faq-item { border-bottom: 1px solid var(--line); }
        .pbnc-faq-q { display: flex; width: 100%; justify-content: space-between; align-items: center; gap: 16px; padding: 18px 2px; background: none; border: 0; cursor: pointer; text-align: left;
          font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', Georgia, serif; font-size: 23px; line-height: 1.2; font-weight: 600; color: var(--ink); }
        .pbnc-faq-plus { position: relative; flex: none; width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--gold-d); transition: transform .35s ease, background .35s ease; }
        .pbnc-faq-plus::before, .pbnc-faq-plus::after { content: ''; position: absolute; left: 50%; top: 50%; width: 12px; height: 1.5px; margin: -.75px 0 0 -6px; background: var(--gold-d); transition: background .35s ease; }
        .pbnc-faq-plus::after { transform: rotate(90deg); }
        .pbnc-faq-item.is-open .pbnc-faq-plus { transform: rotate(135deg); background: var(--gold-d); }
        .pbnc-faq-item.is-open .pbnc-faq-plus::before, .pbnc-faq-item.is-open .pbnc-faq-plus::after { background: var(--bg); }
        .pbnc-faq-a { padding: 0 44px 20px 2px; animation: pbnc-rise .4s ease both; }

        /* 15. final */
        .pbnc-final-sec { padding-top: 96px; padding-bottom: 96px; text-align: center; overflow: hidden; }
        .pbnc-final-h { font-size: clamp(38px, 9.6vw, 50px); font-style: italic; }
        .pbnc-final-sec .pbnc-stores { margin-top: 30px; }

        /* 16. references */
        .pbnc-refs-sec { padding-top: 20px; padding-bottom: 250px; }
        .pbnc-refs p { font-size: 12.5px; line-height: 1.5; color: var(--mute); padding-left: 2em; text-indent: -2em; margin-top: 7px; overflow-wrap: anywhere; }
        .pbnc-refs a { color: inherit; }
        .pbnc-refs .pbnc-refs-note { padding-left: 0; text-indent: 0; margin-top: 14px; }

        @media (min-width: 700px) {
          .pbnc-sec { padding-top: 76px; padding-bottom: 76px; }
          .pbnc-tight { padding-top: 26px; padding-bottom: 44px; }
          .pbnc-hero { padding-top: 372px; padding-bottom: 40px; }
          .pbnc-refs-sec { padding-top: 20px; padding-bottom: 250px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pbnc-page *, .pbnc-page *::before, .pbnc-page *::after { animation: none !important; transition: none !important; }
          .pbnc-js .pbnc-r, .pbnc-js .pbnc-pyr .pbnc-tier, .pbnc-js .pbnc-pyr .pbnc-pyr-rays, .pbnc-js .pbnc-story-line.pbnc-r { opacity: 1; transform: none; }
          .pbnc-art { transform: none; }
          .pbnc-spray, .pbnc-node-ripple { display: none; }
          .pbnc-bub.is-flat { opacity: .42; }
        }
      `}</style>
    </div>
  );
};

export default PBNewC;
