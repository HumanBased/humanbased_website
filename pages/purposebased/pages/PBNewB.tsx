import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';

// /purposebased/new/b (beige) and /purposebased/new/b/green: version B of the redesigned
// landing page. Theme: lighthouse light. The page opens in the nav's night navy and dawns
// into pale paper; the background symbols are mandalas made of light (rays, ripples, dotted
// rings); the five levels are a coastal path of lamps that ends by lighting the lighthouse.
// Hidden from search (noindex), not linked from anywhere. Prices are never typed here.

type Look = 'beige' | 'green';

// The "why we built it" video section stays hidden until Lui has the video.
const SHOW_VIDEO = false;
// TODO(Lui): confirm against store prices
const PRICE_TOP_PER_WEEK = '€4';
// TODO(Lui): confirm against store prices
const PRICE_LOWEST_PER_WEEK = '€1.15';

// ---------- small geometry helpers ----------

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (v: number) => Math.round(v * 100) / 100;
const polar = (r: number, deg: number): [number, number] => {
  const a = (deg - 90) * (Math.PI / 180);
  return [f(r * Math.cos(a)), f(r * Math.sin(a))];
};
const lens = (r1: number, r2: number, w: number) =>
  `M0,${-r1} Q${w},${-(r1 + r2) / 2} 0,${-r2} Q${-w},${-(r1 + r2) / 2} 0,${-r1}Z`;
// A closed wavy ring: radius R, amplitude a, n lobes. The guilloche line of banknotes.
const wave = (R: number, a: number, n: number, phase = 0) => {
  const steps = n * 12;
  return (
    range(steps + 1)
      .map((i) => {
        const t = (i / steps) * 360;
        const r = R + a * Math.sin(((t * n + phase) * Math.PI) / 180);
        const [x, y] = polar(r, t);
        return `${i ? 'L' : 'M'}${x},${y}`;
      })
      .join('') + 'Z'
  );
};
// Scallops bulging outward between n points on a ring.
const scallop = (R: number, n: number, k: number) =>
  range(n)
    .map((i) => {
      const [x1, y1] = polar(R, (360 / n) * i);
      const [cx, cy] = polar(R * k, (360 / n) * (i + 0.5));
      const [x2, y2] = polar(R, (360 / n) * (i + 1));
      return `M${x1},${y1}Q${cx},${cy} ${x2},${y2}`;
    })
    .join('');
// Small deterministic random, so the art is the same on every render.
const seeded = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const Rep: React.FC<{ n: number; off?: number; children: React.ReactNode }> = ({ n, off = 0, children }) => (
  <>
    {range(n).map((i) => (
      <g key={i} transform={`rotate(${f((360 / n) * i + off)})`}>{children}</g>
    ))}
  </>
);
const Dots: React.FC<{ n: number; r: number; size: number; off?: number }> = ({ n, r, size, off = 0 }) => (
  <g fill="currentColor" stroke="none">
    {range(n).map((i) => {
      const [x, y] = polar(r, (360 / n) * i + off);
      return <circle key={i} cx={x} cy={y} r={size} />;
    })}
  </g>
);

// ---------- mandalas of light (all different) ----------

type MProps = { className?: string };
const MSvg: React.FC<MProps & { children: React.ReactNode }> = ({ className, children }) => (
  <svg viewBox="-300 -300 600 600" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1">
    {children}
  </svg>
);

// 1. A 24-ray burst with dotted rings.
const MBurst24: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    {[22, 60, 64, 150, 222, 228, 292].map((r) => <circle key={r} r={r} />)}
    <Rep n={12}><path d={lens(22, 60, 9)} /></Rep>
    <Rep n={24}><path d="M0,-64L0,-150" /></Rep>
    <Rep n={24} off={7.5}><path d="M0,-96L0,-222" strokeWidth=".7" /></Rep>
    <Rep n={24}><path d={lens(150, 222, 7)} /></Rep>
    <Rep n={96}><path d="M0,-228L0,-238" /></Rep>
    <Dots n={48} r={186} size={1.8} />
    <Dots n={24} r={80} size={1.6} off={7.5} />
    <Dots n={72} r={262} size={2} />
    <path d={scallop(274, 24, 1.07)} />
  </MSvg>
);

// 2. A 32-ray burst, long and short, with 16 petals.
const MBurst32: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    {[14, 40, 120, 124, 204, 254, 290].map((r) => <circle key={r} r={r} />)}
    <Rep n={8}><path d={lens(0, 40, 10)} /></Rep>
    <Rep n={16}><path d="M0,-40L0,-254" /></Rep>
    <Rep n={16} off={11.25}><path d="M0,-40L0,-190" strokeWidth=".7" /></Rep>
    <Rep n={16} off={11.25}><path d={lens(124, 204, 17)} /></Rep>
    <Rep n={32} off={5.625}><path d={lens(204, 254, 8)} /></Rep>
    <Dots n={32} r={268} size={2.2} off={5.625} />
    <Dots n={16} r={84} size={2} />
    <path d={scallop(278, 32, 1.05)} />
  </MSvg>
);

// 3. Ripples: rings widening like light on still water.
const MRipples: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    {range(15).map((k) => {
      const r = f(18 * Math.pow(1.215, k));
      return <circle key={k} r={r} strokeDasharray={k % 3 === 1 ? '1.5 6' : k % 3 === 2 ? '14 5' : undefined} strokeWidth={k % 3 === 0 ? 1.1 : 0.9} />;
    })}
    <Rep n={16}><path d="M0,-6L0,-15" /></Rep>
    <Rep n={12} off={15}><path d="M0,-118L0,-140" /></Rep>
    <Dots n={24} r={160} size={1.7} />
    <Dots n={48} r={236} size={1.7} />
    <Dots n={96} r={284} size={1.3} />
  </MSvg>
);

// 4. A guilloche rosette of 24 turned ovals.
const MGuilloche: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    <g strokeWidth=".75">
      {range(24).map((i) => <ellipse key={i} rx="268" ry="92" transform={`rotate(${7.5 * i})`} />)}
    </g>
    <g strokeWidth=".7">
      {range(16).map((i) => <ellipse key={i} rx="92" ry="34" transform={`rotate(${11.25 * i})`} />)}
    </g>
    <circle r="276" /><circle r="292" />
    <Dots n={48} r={284} size={1.8} />
  </MSvg>
);

// 5. Dotted rings around an eight-petal heart.
const MDotRings: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    <Rep n={8}><path d={lens(0, 44, 12)} /></Rep>
    <Rep n={8} off={22.5}><path d={lens(10, 34, 6)} /></Rep>
    {[52, 152, 258, 292].map((r) => <circle key={r} r={r} />)}
    <Dots n={16} r={70} size={2.4} />
    <Dots n={24} r={96} size={2.1} off={7.5} />
    <Dots n={32} r={124} size={1.9} />
    <Dots n={48} r={176} size={2.1} />
    <Dots n={48} r={202} size={1.6} off={3.75} />
    <Dots n={64} r={232} size={2} />
    <Dots n={96} r={275} size={1.6} />
    <Rep n={16}><path d="M0,-152L0,-166" /></Rep>
    <Rep n={32} off={5.625}><path d="M0,-240L0,-258" /></Rep>
  </MSvg>
);

// 6. Woven wave rings, 12 and 16 lobes.
const MWaves: React.FC<MProps> = (p) => (
  <MSvg {...p}>
    <g strokeWidth=".8">
      <path d={wave(250, 26, 16)} /><path d={wave(250, 26, 16, 180)} />
      <path d={wave(250, 12, 16, 90)} /><path d={wave(250, 12, 16, 270)} />
      <path d={wave(168, 22, 12)} /><path d={wave(168, 22, 12, 180)} />
      <path d={wave(96, 14, 8)} /><path d={wave(96, 14, 8, 180)} />
    </g>
    {[40, 128, 208, 290].map((r) => <circle key={r} r={r} />)}
    <Rep n={24}><path d="M0,-16L0,-40" /></Rep>
    <Dots n={32} r={290} size={2.2} />
    <Dots n={16} r={58} size={1.8} />
  </MSvg>
);

// A mandala placed behind a section. The outer box drifts with the scroll (parallax);
// the drawing inside turns or breathes.
const Bg: React.FC<{ Art: React.FC<MProps>; cls: string; speed?: number; motion?: 'turn' | 'back' | 'breathe' }> = ({ Art, cls, speed = 0.06, motion = 'turn' }) => (
  <div className={`pbnb-m ${cls}`} data-speed={speed} aria-hidden="true">
    <Art className={`pbnb-m-${motion}`} />
  </div>
);

// ---------- the lighthouse ----------

// Fine line art. Drawn around its base at 0,0; the lamp sits at 0,-173.
const Lighthouse: React.FC<{ lit?: boolean; water?: boolean }> = ({ lit = true, water = false }) => (
  <g className={`pbnb-lh${lit ? ' is-lit' : ''}`} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {water && (
      <g className="pbnb-lh-water">
        {[[10, 46], [18, 30], [26, 38], [34, 20], [42, 26], [50, 12]].map(([y, w], k) => (
          <path key={k} d={`M${-w + (k % 2 ? 6 : -4)},${y}h${w * 2}`} opacity={1 - k * 0.14} />
        ))}
      </g>
    )}
    <path className="pbnb-lh-rock" d="M-66,4C-58,-5 -50,-3 -44,-11C-36,-20 -24,-13 -16,-18L20,-18C30,-13 36,-21 46,-11C54,-4 62,-5 70,4Z" />
    <g className="pbnb-lh-fine">
      <path d="M-52,-2l8,-6M-38,-4l7,-7M48,-2l-7,-6M36,-5l-6,-7M-24,-6l5,-6M56,1l-5,-4" />
    </g>
    <path className="pbnb-lh-tower" d="M-30,-18L-28,-28L28,-28L30,-18Z" />
    <path className="pbnb-lh-tower" d="M-25,-28L-15.5,-150L15.5,-150L25,-28Z" />
    <g className="pbnb-lh-fine">
      <path d="M-22.3,-62Q0,-58 22.3,-62M-19.4,-100Q0,-96.5 19.4,-100M-16.8,-134Q0,-131 16.8,-134" />
      {range(4).map((k) => (
        <path key={k} d={`M${f(22 - k * 3.2)},-31L${f(13 - k * 2.6)},-148`} opacity={0.75 - k * 0.17} />
      ))}
    </g>
    <g className="pbnb-lh-amber">
      <path d="M-6,-28L-6,-44A6,6 0 0 1 6,-44L6,-28" />
      <path d="M0,-28L0,-49" strokeWidth=".7" />
      <path d="M-7,-76v-8a3,3 0 0 1 6,0v8z" />
      <path d="M1,-112v-7a2.6,2.6 0 0 1 5.2,0v7z" />
    </g>
    {/* gallery */}
    <path className="pbnb-lh-tower" d="M-15.5,-150L-22,-157L22,-157L15.5,-150Z" />
    <path className="pbnb-lh-tower" d="M-25,-161h50v4h-50z" />
    {/* lantern room */}
    <path className="pbnb-lh-glass" d="M-10,-161h20v-26h-20z" />
    <circle className="pbnb-lh-lamp" cx="0" cy="-173" r="5.2" />
    <g className="pbnb-lh-amber" strokeWidth=".8">
      <path d="M-3.4,-161v-26M3.4,-161v-26M-10,-174h20" />
    </g>
    <g className="pbnb-lh-amber">
      <path d="M-25,-172h50" />
      {range(9).map((k) => <path key={k} d={`M${-24 + k * 6},-161v-11`} strokeWidth=".8" />)}
    </g>
    <path className="pbnb-lh-roof" d="M-13.5,-187h27C12.5,-198 6,-204 0,-205C-6,-204 -12.5,-198 -13.5,-187Z" />
    <circle className="pbnb-lh-roof" cx="0" cy="-208" r="2.6" />
    <path className="pbnb-lh-amber" d="M0,-210.6V-222" />
  </g>
);

// ---------- content ----------

const LEVELS = [
  { name: 'Know thyself', img: '/images/how-it-works/step-1-realization.webp', body: 'Short reading questions build a picture of your talents, your values and what drives you.', reward: 'your reading', x: 118, y: 488, lx: 132, ly: 52, la: 'start' as const },
  { name: 'Explore paths', img: '/images/how-it-works/step-2-search.webp', body: 'Browse careers, react to each one and see how well it fits.', reward: 'your shortlist', x: 286, y: 402, lx: 254, ly: 0, la: 'end' as const },
  { name: 'Walk the path', img: '/images/how-it-works/step-4-conquest.webp', body: 'Missions turn a direction into a small real-world test, so you try it before you commit.', reward: 'your first mission', x: 112, y: 304, lx: 144, ly: 0, la: 'start' as const },
  { name: 'Follow your purpose', img: '/images/how-it-works/step-3-discovery.webp', body: 'Path stages, an action plan and a weekly review keep you moving.', reward: 'your action plan', x: 278, y: 212, lx: 246, ly: 0, la: 'end' as const },
  { name: 'Build a legacy', img: '/images/how-it-works/step-5-tend.webp', body: 'Work done with excellence outlives the person who did it.', reward: 'your legacy', x: 252, y: 128, lx: 152, ly: 0, la: 'end' as const },
];
const SEGS = [
  'M66,566C66,536 88,506 118,488',
  'M118,488C150,440 256,466 286,402',
  'M286,402C312,348 170,352 112,304',
  'M112,304C58,260 232,262 278,212',
  'M278,212C306,176 286,148 252,128',
];
const COAST = 'M400,585C372,548 394,506 364,474C338,446 356,412 340,386C322,356 374,336 368,300C362,268 332,262 332,232C332,200 374,178 358,142C346,112 330,86 290,72C250,58 210,46 170,54C130,62 120,82 84,88C50,94 30,80 0,86';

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
const RANKS = [
  { min: 5, title: 'Oracle', line: 'A perfect score. Delphi would approve.' },
  { min: 4, title: 'Sage', line: 'The old advice sits well with you.' },
  { min: 2, title: 'Explorer', line: 'You know the ground. Now walk it.' },
  { min: 0, title: 'Seeker', line: 'Every path starts with a question.' },
];

const STORY = [
  'At school they said you could be anything.',
  'So you tried a bit of everything.',
  'A degree. A job. Another job. A course on the side.',
  'You were good at all of it. None of it felt like yours.',
  'Then someone asks what you actually want to do, and you’ve got no answer.',
  'That silence is where this starts.',
];

const PYRAMID = ['Fulfilment', 'Purpose', 'Excellence', 'Focus', 'Talent'];

const FAQ = [
  { q: 'Is it free?', a: 'Yes. The free plan has more than enough to help you find your purpose. Blissed adds premium features if you want to go further, and it supports our work. You’ll see its price in the store, in your currency, and it’s lower in countries with smaller economies.' },
  { q: 'Do I need an account?', a: 'No. There’s no account. Your answers stay on your phone. We don’t sell anything, and the only thing we see and keep (for 6 months) is the emails you send us.' },
  { q: 'Is this a personality test?', a: 'No. A test gives you a box. PurposeBased gives you a map of your world and a path to walk in it.' },
  { q: 'Which phones does it run on?', a: 'iPhone and Android. A web version comes later.' },
  { q: 'I already have a career. Is it for me?', a: 'Yes, if you suspect something could fit you better, or you’d like to do what you do with more meaning.' },
  { q: 'What’s the user’s manual?', a: 'A short guide that comes with the app, so you know what each part is for and get the most out of it from day one.' },
  { q: 'What if I can’t afford it?', a: 'Write to us. We run a scholarship fund, and students and seniors get 50% off with proof of status.' },
];

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- small ornaments ----------

const Ripple: React.FC = () => (
  <svg className="pbnb-ripple" viewBox="-70 -14 140 28" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
    <circle r="2.4" fill="currentColor" stroke="none" />
    <ellipse rx="12" ry="4" strokeWidth="1" />
    <ellipse rx="26" ry="7.5" strokeWidth=".9" opacity=".7" />
    <path d="M-44,0A44,11 0 0 1 -20,-9.8M20,9.8A44,11 0 0 0 44,0" strokeWidth=".8" opacity=".5" />
    <path d="M-66,0h12M54,0h12" strokeWidth=".8" opacity=".35" />
  </svg>
);

const Shield: React.FC = () => (
  <svg viewBox="0 0 40 44" className="pbnb-shield" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20,3L35,8.5V20C35,30 28.5,37.5 20,41C11.5,37.5 5,30 5,20V8.5Z" />
    <path d="M20,7.5L31,11.6V20C31,27.6 26.3,33.6 20,36.5" strokeWidth=".8" opacity=".55" />
    <rect x="14" y="20" width="12" height="9.5" rx="1.6" />
    <path d="M16.2,20v-3.2a3.8,3.8 0 0 1 7.6,0V20" />
    <circle cx="20" cy="24.2" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const Tick: React.FC = () => (
  <svg viewBox="-12 -12 24 24" className="pbnb-tick" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
    <circle r="3.2" fill="currentColor" stroke="none" />
    {range(8).map((i) => <path key={i} d="M0,-6.4V-10.4" strokeWidth="1.2" transform={`rotate(${45 * i})`} />)}
  </svg>
);

const BADGES: React.ReactNode[] = [
  <path key="b1" d="M-8,-6C-5,-8 -2,-8 0,-6C2,-8 5,-8 8,-6V7C5,5 2,5 0,7C-2,5 -5,5 -8,7ZM0,-6V7" />,
  <path key="b2" d="M-7,-6h2M-2,-6h9M-7,0h2M-2,0h9M-7,6h2M-2,6h6" />,
  <path key="b3" d="M-5,9V-9M-5,-8C-1,-10 2,-5 7,-7V1C2,3 -1,-2 -5,0" />,
  <path key="b4" d="M-8,7h5v-5h5v-5h5v-5M-8,7h16" />,
  <path key="b5" d="M-3,9L-2,-3h4L3,9ZM-4,-3h8M-2,-3v-4h4v4M0,-7v-2.5M-8,-5l-3,-1M8,-5l3,-1M-8,-9l-2.6,-2.4M8,-9l2.6,-2.4" />,
];

// ---------- the stat ----------

const Stat: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(58);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || reducedMotion()) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, (t - t0) / 1900);
          setN(Math.round(58 * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  const litTicks = Math.round(n / 2);
  return (
    <div className="pbnb-stat pbnb-r" ref={ref}>
      <div className="pbnb-stat-dial">
        <svg viewBox="-120 -120 240 240" aria-hidden="true" fill="none" strokeLinecap="round">
          <circle r="116" className="pbnb-stat-ring" />
          <circle r="76" className="pbnb-stat-ring" strokeDasharray="1.5 5" />
          {range(50).map((i) => (
            <path key={i} d="M0,-84V-108" transform={`rotate(${7.2 * i + 3.6})`} className={i < litTicks ? 'pbnb-stat-tick is-on' : 'pbnb-stat-tick'} />
          ))}
        </svg>
        <p className="pbnb-stat-num" aria-label="58%">
          {n}
          <span>%</span>
        </p>
      </div>
      <p className="pbnb-stat-text">
        of young adults in the US said they had little or no purpose or meaning in their lives in the past month.
      </p>
      <p className="pbnb-stat-src">Making Caring Common, Harvard Graduate School of Education, 2023</p>
    </div>
  );
};

// ---------- the five levels: a coastal path of lamps ----------

const LevelMap: React.FC = () => {
  const [lit, setLit] = useState(0);
  const [open, setOpen] = useState(0);
  const [hint, setHint] = useState('');
  const [nudge, setNudge] = useState(0);
  const done = lit === 5;
  const rnd = seeded(7);
  const stipple = useRef(range(70).map(() => [f(20 + rnd() * 300), f(130 + rnd() * 440), f(0.6 + rnd() * 0.6)])).current;
  const waves = useRef(range(26).map(() => [f(rnd() * 400), f(rnd() * 590), f(8 + rnd() * 9)])).current;

  const tap = (k: number) => {
    if (k <= lit + 1) {
      setLit((l) => Math.max(l, k));
      setOpen(k);
      setHint('');
    } else {
      setHint(`Light lamp ${lit + 1} first. The path is walked in order.`);
      setNudge(k);
      window.setTimeout(() => setNudge(0), 500);
    }
  };
  const onKey = (k: number) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tap(k);
    }
  };
  const lv = open ? LEVELS[open - 1] : null;

  return (
    <div className={`pbnb-map-card pbnb-r${done ? ' is-done' : ''}`}>
      <div className="pbnb-xp">
        <div className="pbnb-xp-top">
          <span>Path lit</span>
          <span className="pbnb-xp-count">{lit} of 5 lamps</span>
        </div>
        <div className="pbnb-xp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={lit} aria-label="Lamps lit">
          <span style={{ width: `${lit * 20}%` }} />
          {range(4).map((i) => <i key={i} style={{ left: `${(i + 1) * 20}%` }} />)}
        </div>
      </div>

      <svg viewBox="0 -36 400 626" className="pbnb-map" role="group" aria-label="The five levels, drawn as a coastal path that climbs to a lighthouse">
        <defs>
          <radialGradient id="pbnb-halo">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".95" />
            <stop offset=".45" stopColor="#F2CE78" stopOpacity=".45" />
            <stop offset="1" stopColor="#F2CE78" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pbnb-mapbeam" x1="1" x2="0">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pbnb-mapbeam2" x1="0" x2="1">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
          </linearGradient>
          <clipPath id="pbnb-seaclip"><path d={`${COAST}L0,-36L400,-36Z`} /></clipPath>
        </defs>

        {/* sea */}
        <path d={`${COAST}L0,-36L400,-36Z`} className="pbnb-map-sea" />
        <g clipPath="url(#pbnb-seaclip)" className="pbnb-map-waves">
          {waves.map(([x, y, w], k) => (
            <path key={k} d={`M${x},${y}q${f(w / 4)},-3 ${f(w / 2)},0t${f(w / 2)},0`} />
          ))}
          <g className="pbnb-map-glow-rings">
            {[40, 62, 88, 118, 152].map((r) => <circle key={r} cx="196" cy="13" r={r} />)}
          </g>
        </g>
        <path d={COAST} className="pbnb-map-coast" />
        <path d={COAST} className="pbnb-map-coast2" transform="translate(5,-5)" clipPath="url(#pbnb-seaclip)" />
        {/* land texture */}
        <g className="pbnb-map-stipple">
          {stipple.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}
        </g>
        <g className="pbnb-map-contour">
          <path d="M20,540C60,520 40,470 70,440C100,410 60,380 50,350" />
          <path d="M196,560C230,540 300,548 330,510" />
          <path d="M170,400C190,380 222,392 232,372" />
          <path d="M150,236C176,224 200,238 222,224" />
          <path d="M30,246C52,226 40,196 66,176C88,160 80,140 104,132" />
        </g>

        {/* the path */}
        {SEGS.map((d, i) => <path key={i} d={d} className="pbnb-map-path" />)}
        {SEGS.map((d, i) => (
          <path key={i} d={d} pathLength={1} className={`pbnb-map-path-lit${lit > i ? ' is-on' : ''}`} />
        ))}
        <circle cx="66" cy="566" r="4" className="pbnb-map-start" />
        <text x="78" y="571" className="pbnb-map-you">You’re here</text>

        {/* the lighthouse on the headland */}
        <g
          className="pbnb-map-lh"
          role="button"
          tabIndex={0}
          aria-label={`Level 5, Build a legacy, ${lit >= 5 ? 'lit' : lit === 4 ? 'ready to light' : 'locked'}`}
          onClick={() => tap(5)}
          onKeyDown={onKey(5)}
        >
          {done && (
            <g className="pbnb-map-beams">
              <circle cx="196" cy="13" r="70" fill="url(#pbnb-halo)" />
              <path d="M196,13L-10,-22L-10,30Z" fill="url(#pbnb-mapbeam)" />
              <path d="M196,13L410,-10L410,44Z" fill="url(#pbnb-mapbeam2)" />
              <g className="pbnb-map-rays" stroke="#E7BE5F" strokeWidth="1" fill="none">
                {range(24).map((i) => <path key={i} d={i % 2 ? 'M0,-12V-19' : 'M0,-12V-26'} transform={`translate(196 13) rotate(${15 * i})`} />)}
              </g>
            </g>
          )}
          <g transform="translate(196,110) scale(.56)">
            <Lighthouse lit={done} />
          </g>
          <rect x="158" y="-18" width="76" height="134" fill="transparent" />
        </g>

        {/* the lamps */}
        {LEVELS.map((l, i) => {
          const k = i + 1;
          const state = k <= lit ? 'lit' : k === lit + 1 ? 'next' : 'locked';
          return (
            <g key={k}>
              <g className={`pbnb-map-label is-${state}`}>
                <text x={l.lx} y={l.y - 7 + (l.ly || 0)} textAnchor={l.la} className="pbnb-map-lvl">Level {k}</text>
                <text x={l.lx} y={l.y + 11 + (l.ly || 0)} textAnchor={l.la} className="pbnb-map-name">{l.name}</text>
              </g>
              <g
                className={`pbnb-node is-${state}${open === k ? ' is-open' : ''}${nudge === k ? ' is-nudge' : ''}`}
                transform={`translate(${l.x},${l.y})`}
                role="button"
                tabIndex={0}
                aria-label={`Level ${k}, ${l.name}, ${state === 'lit' ? 'lit' : state === 'next' ? 'ready to light' : 'locked'}`}
                aria-pressed={open === k}
                onClick={() => tap(k)}
                onKeyDown={onKey(k)}
              >
                <g className="pbnb-node-in">
                  <circle r="40" fill="url(#pbnb-halo)" className="pbnb-node-halo" />
                  <g className="pbnb-node-rays">
                    {range(16).map((r) => <path key={r} d={r % 2 ? 'M0,-25V-29' : 'M0,-25V-33'} transform={`rotate(${22.5 * r})`} />)}
                  </g>
                  <circle r="24" className="pbnb-node-pulse" />
                  <circle r="20" className="pbnb-node-disc" />
                  <circle r="16" className="pbnb-node-ring" />
                  <text y="6.5" textAnchor="middle" className="pbnb-node-num">{k}</text>
                </g>
                <circle r="30" fill="transparent" />
              </g>
            </g>
          );
        })}
      </svg>

      <p className="pbnb-map-hint" role="status" aria-live="polite">{hint}</p>

      <div className="pbnb-level" key={open}>
        {lv ? (
          <>
            <div className="pbnb-level-img"><img src={lv.img} alt="" loading="lazy" width="800" height="800" /></div>
            <p className="pbnb-level-k">Level {open} of 5</p>
            <h3 className="pbnb-level-name">{lv.name}</h3>
            <p className="pbnb-level-body">{lv.body}</p>
            <p className="pbnb-level-reward">
              <svg viewBox="-14 -14 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{BADGES[open - 1]}</svg>
              <span>Reward: <strong>{lv.reward}</strong></span>
            </p>
            {open < 5 ? (
              <button type="button" className="pbnb-btn" onClick={() => tap(open + 1)}>
                {open + 1 > lit ? (open === 4 ? 'Light the lighthouse' : `Light lamp ${open + 1}`) : `Open level ${open + 1}`}
              </button>
            ) : (
              <p className="pbnb-level-final">
                Five lamps lit, and the lighthouse with them. This is the path the app walks with you, one level at a time.
              </p>
            )}
          </>
        ) : (
          <>
            <p className="pbnb-level-k">Five lamps, one lighthouse</p>
            <h3 className="pbnb-level-name">Tap the first lamp to begin.</h3>
            <p className="pbnb-level-body">Each level lights the next stretch of the path and leaves you with a reward.</p>
            <button type="button" className="pbnb-btn" onClick={() => tap(1)}>Light lamp 1</button>
          </>
        )}
      </div>

      <ol className="pbnb-badges" aria-label="Rewards">
        {LEVELS.map((l, i) => (
          <li key={i} className={i < lit ? 'is-on' : ''}>
            <span className="pbnb-badge">
              <svg viewBox="-14 -14 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{BADGES[i]}</svg>
            </span>
            <span className="pbnb-badge-name">{i < lit ? l.reward : `Level ${i + 1}`}</span>
          </li>
        ))}
      </ol>
      {done && (
        <button type="button" className="pbnb-link-btn" onClick={() => { setLit(0); setOpen(0); }}>Walk it again</button>
      )}
    </div>
  );
};

// ---------- the pyramid ----------

const Pyramid: React.FC = () => {
  const hw = (y: number) => 46 + (y - 78) * 0.5;
  return (
    <svg viewBox="0 0 400 372" className="pbnb-pyr pbnb-r" role="img" aria-label="A pyramid of five layers. From the bottom: talent, focus, excellence, purpose, fulfilment.">
      <defs>
        <radialGradient id="pbnb-pyr-glow">
          <stop offset="0" stopColor="#FFE7A6" stopOpacity=".9" />
          <stop offset="1" stopColor="#FFE7A6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="pbnb-pyr-sun">
        <circle cx="200" cy="74" r="74" fill="url(#pbnb-pyr-glow)" />
        <g stroke="currentColor" fill="none" strokeLinecap="round">
          {range(17).map((i) => (
            <path key={i} d={i % 2 ? 'M0,-52V-62' : 'M0,-52V-72'} strokeWidth={i % 2 ? 0.8 : 1.1} transform={`translate(200 80) rotate(${-90 + 11.25 * i})`} />
          ))}
          <path d="M152,80A48,48 0 0 1 248,80" strokeDasharray="1.5 5" />
        </g>
      </g>
      {PYRAMID.map((name, i) => {
        const y = 78 + i * 58;
        const h = 51;
        const a = hw(y);
        const b = hw(y + h);
        return (
          <g key={name} className={`pbnb-pyr-tier pbnb-pyr-t${i}`} style={{ transitionDelay: `${(4 - i) * 0.22 + 0.15}s` }}>
            <path d={`M${200 - a},${y}H${200 + a}L${200 + b},${y + h}H${200 - b}Z`} className="pbnb-pyr-face" />
            <path d={`M${200 - a + 5},${y + 4.5}H${200 + a - 5}L${200 + b - 7.5},${y + h - 4.5}H${200 - b + 7.5}Z`} className="pbnb-pyr-inner" />
            <text x="200" y={y + h / 2 + 6.5} textAnchor="middle" className="pbnb-pyr-name">{name}</text>
            <text x={200 - b - 10} y={y + h / 2 + 4.5} textAnchor="end" className="pbnb-pyr-n">{5 - i}</text>
          </g>
        );
      })}
      <path d="M8,368H392" className="pbnb-pyr-ground" />
    </svg>
  );
};

// ---------- Maslow's pyramid ----------

const MASLOW = ['Self-actualisation', 'Esteem', 'Belonging', 'Safety', 'Physiological'];

const Maslow: React.FC = () => {
  const hw = (y: number) => ((y - 46) * 172) / 300;
  return (
    <svg viewBox="0 0 400 372" className="pbnb-mas pbnb-r" role="img" aria-label="Maslow's pyramid. From the bottom: physiological, safety, belonging, esteem, self-actualisation.">
      <defs>
        <radialGradient id="pbnb-mas-glow">
          <stop offset="0" stopColor="#FFE7A6" stopOpacity=".95" />
          <stop offset="1" stopColor="#FFE7A6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="pbnb-mas-sun">
        <circle cx="200" cy="72" r="86" fill="url(#pbnb-mas-glow)" />
        <g stroke="currentColor" fill="none" strokeLinecap="round">
          {range(32).map((i) => (
            <path key={i} d={i % 2 ? 'M0,-50V-58' : 'M0,-50V-70'} strokeWidth={i % 2 ? 0.8 : 1.1} transform={`translate(200 76) rotate(${11.25 * i})`} />
          ))}
          <circle cx="200" cy="76" r="44" strokeDasharray="1.5 5" />
        </g>
      </g>
      {MASLOW.map((name, i) => {
        const y = 46 + i * 60;
        const h = 54;
        const a = i === 0 ? 0 : hw(y);
        const b = hw(y + h);
        return (
          <g key={name} className={`pbnb-mas-tier pbnb-mas-t${i}`} style={{ transitionDelay: `${(4 - i) * 0.2 + 0.1}s` }}>
            <path d={`M${f(200 - a)},${y}H${f(200 + a)}L${f(200 + b)},${y + h}H${f(200 - b)}Z`} className="pbnb-mas-face" />
            {i > 0 && <text x="200" y={y + h / 2 + 6.5} textAnchor="middle" className="pbnb-mas-name">{name}</text>}
          </g>
        );
      })}
      <g className="pbnb-mas-top" style={{ transitionDelay: '1.2s' }}>
        <path d="M214,74L238,58H246" className="pbnb-mas-lead" />
        <text x="250" y="63" className="pbnb-mas-name pbnb-mas-name-top">{MASLOW[0]}</text>
      </g>
      <path d="M8,356H392" className="pbnb-pyr-ground" />
    </svg>
  );
};

// ---------- Ikigai ----------

const IKIGAI = [
  { cx: 200, cy: 132, tx: 200, ty: 76, lines: ['What you love'], from: '0,-40' },
  { cx: 128, cy: 206, tx: 88, ty: 203, lines: ['What you’re', 'good at'], from: '-40,0' },
  { cx: 272, cy: 206, tx: 312, ty: 203, lines: ['What the', 'world needs'], from: '40,0' },
  { cx: 200, cy: 280, tx: 200, ty: 334, lines: ['What you can be', 'rewarded for'], from: '0,40' },
];

const Ikigai: React.FC = () => (
  <svg viewBox="0 0 400 412" className="pbnb-iki pbnb-r" role="img" aria-label="Four overlapping circles: what you love, what you’re good at, what the world needs, what you can be rewarded for. Ikigai sits where all four meet.">
    <defs>
      <radialGradient id="pbnb-iki-glow">
        <stop offset="0" stopColor="#FFF1BE" stopOpacity="1" />
        <stop offset=".5" stopColor="#F3CF78" stopOpacity=".75" />
        <stop offset="1" stopColor="#F3CF78" stopOpacity="0" />
      </radialGradient>
    </defs>
    {IKIGAI.map((c, i) => (
      <g key={i} className={`pbnb-iki-c pbnb-iki-c${i}`} style={{ ['--from' as string]: c.from.split(',').map((v) => `${v}px`).join(',') , transitionDelay: `${i * 0.18}s` }}>
        <circle cx={c.cx} cy={c.cy} r="100" className="pbnb-iki-disc" />
        <circle cx={c.cx} cy={c.cy} r="93" className="pbnb-iki-dots" />
      </g>
    ))}
    {IKIGAI.map((c, i) => (
      <text key={i} x={c.tx} y={c.ty - (c.lines.length - 1) * 9} textAnchor="middle" className="pbnb-iki-label" style={{ transitionDelay: `${0.5 + i * 0.18}s` }}>
        {c.lines.map((l, k) => <tspan key={k} x={c.tx} dy={k ? 19 : 0}>{l}</tspan>)}
      </text>
    ))}
    <g className="pbnb-iki-core">
      <circle cx="200" cy="206" r="58" fill="url(#pbnb-iki-glow)" />
      <g stroke="currentColor" fill="none" strokeLinecap="round" className="pbnb-iki-rays">
        {range(24).map((i) => <path key={i} d={i % 2 ? 'M0,-33V-37' : 'M0,-33V-42'} strokeWidth=".9" transform={`translate(200 206) rotate(${15 * i})`} />)}
      </g>
      <text x="200" y="213" textAnchor="middle" className="pbnb-iki-name">Ikigai</text>
    </g>
  </svg>
);

const PILLARS = [
  {
    name: 'Depth',
    body: 'Short reading questions build a picture of who you are, not a one-size answer.',
    icon: (
      <>
        <circle r="3" fill="currentColor" stroke="none" />
        <circle r="9" /><circle r="16" strokeDasharray="1.5 4" /><circle r="22" opacity=".5" />
      </>
    ),
  },
  {
    name: 'Direction',
    body: 'Career directions that grow out of your own answers.',
    icon: (
      <>
        <path d="M-3.5,22L-2,-6h4L3.5,22ZM-5,-6h10M-3,-6v-6h6v6M-4,-12C-3,-16 3,-16 4,-12M-5,22h10" />
        <path d="M5,-9L22,-15M5,-9L22,-3M-5,-9L-22,-15M-5,-9L-22,-3" opacity=".6" strokeDasharray="1.5 3.5" />
      </>
    ),
  },
  {
    name: 'Practice',
    body: 'Missions turn ideas into small real-world tests you can act on.',
    icon: (
      <>
        <path d="M-20,20C-8,18 -12,6 0,4C12,2 6,-10 16,-12" strokeDasharray="1.5 4" />
        <path d="M16,-12V-23M16,-23C20,-25 22,-20 26,-22V-15C22,-13 20,-18 16,-16" />
        <circle cx="-20" cy="20" r="2.4" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

// ---------- the quiz ----------

const SPRAY = range(14).map((i) => {
  const a = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1);
  const d = 46 + (i % 3) * 22;
  return { dx: f(Math.cos(a) * d * 1.7), dy: f(Math.sin(a) * d * 0.8), s: 4 + (i % 3) * 2, delay: (i % 4) * 0.03 };
});

const Quiz: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [results, setResults] = useState<(boolean | null)[]>(QUIZ.map(() => null));
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [done, setDone] = useState(false);
  const score = results.filter((r) => r === true).length;
  const item = QUIZ[idx];
  const rank = RANKS.find((r) => score >= r.min) || RANKS[RANKS.length - 1];

  const pick = (oi: number) => {
    if (choice !== null) return;
    const ok = oi === item.answer;
    setChoice(oi);
    setResults((r) => r.map((v, k) => (k === idx ? ok : v)));
    const s = ok ? streak + 1 : 0;
    setStreak(s);
    setBest((b) => Math.max(b, s));
  };
  const next = () => {
    if (idx + 1 < QUIZ.length) {
      setIdx(idx + 1);
      setChoice(null);
    } else setDone(true);
  };
  const again = () => {
    setIdx(0);
    setChoice(null);
    setResults(QUIZ.map(() => null));
    setStreak(0);
    setBest(0);
    setDone(false);
  };

  return (
    <div className="pbnb-quiz pbnb-r">
      <MRipples className="pbnb-quiz-art" />
      <div className="pbnb-hud">
        <div className="pbnb-hud-item">
          <span className="pbnb-hud-k">Score</span>
          <span className="pbnb-hud-v" key={`s${score}`}>{score}</span>
        </div>
        <div className="pbnb-pips" aria-label={`Question ${Math.min(idx + 1, QUIZ.length)} of ${QUIZ.length}`}>
          {results.map((r, k) => (
            <span key={k} className={r === true ? 'is-right' : r === false ? 'is-wrong' : k === idx && !done ? 'is-now' : ''} />
          ))}
        </div>
        <div className={`pbnb-hud-item pbnb-hud-streak${streak > 1 ? ' is-hot' : ''}`}>
          <span className="pbnb-hud-k">Streak</span>
          <span className="pbnb-hud-v" key={`k${streak}`}>
            <svg viewBox="-10 -10 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <circle r="2.6" fill="currentColor" stroke="none" />
              {range(8).map((i) => <path key={i} d="M0,-5.4V-8.6" transform={`rotate(${45 * i})`} />)}
            </svg>
            {streak}
          </span>
        </div>
      </div>

      {!done ? (
        <div className="pbnb-q" key={idx}>
          <p className="pbnb-q-k">Question {idx + 1} of {QUIZ.length}</p>
          <p className="pbnb-q-text">{item.q}</p>
          <div className={`pbnb-bubbles${choice !== null ? ' is-answered' : ''}`}>
            {item.options.map((o, oi) => {
              let cls = 'pbnb-bubble';
              if (choice !== null) {
                if (oi === item.answer) cls += choice === oi ? ' is-gold' : ' is-reveal';
                else cls += choice === oi ? ' is-wrong' : ' is-flat';
              }
              return (
                <button key={oi} type="button" className={cls} style={{ animationDelay: `${oi * -1.3}s` }} disabled={choice !== null} onClick={() => pick(oi)}>
                  <span className="pbnb-bubble-l">{'ABCD'[oi]}</span>
                  <span className="pbnb-bubble-t">{o}</span>
                  {choice === oi && <span className="pbnb-pop" aria-hidden="true" />}
                  {choice === oi && oi === item.answer && (
                    <span className="pbnb-spray" aria-hidden="true">
                      {SPRAY.map((p, k) => (
                        <i key={k} style={{ ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px`, width: p.s, height: p.s, animationDelay: `${p.delay}s` }} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="pbnb-q-after" aria-live="polite">
            {choice !== null && (
              <>
                <p className="pbnb-q-verdict">{choice === item.answer ? (streak > 1 ? `Right. ${streak} in a row.` : 'Right.') : 'Not quite.'}</p>
                <p className="pbnb-q-note">{item.note}</p>
                <button type="button" className="pbnb-btn pbnb-btn-gold" onClick={next}>
                  {idx + 1 < QUIZ.length ? 'Next question' : 'See your rank'}
                </button>
              </>
            )}
            {choice === null && <p className="pbnb-q-idle">Tap a bubble to answer.</p>}
          </div>
        </div>
      ) : (
        <div className="pbnb-result">
          <div className="pbnb-result-medal">
            <MBurst24 />
            <span>{score}<small>of {QUIZ.length}</small></span>
          </div>
          <p className="pbnb-q-k">Your rank</p>
          <p className="pbnb-result-rank">{rank.title}</p>
          <p className="pbnb-result-line">{rank.line} Best streak: {best}.</p>
          <p className="pbnb-result-copy">
            Knowing the quotes is easy. Knowing yourself takes a little longer, and that’s what the app’s for.
          </p>
          <StoreButtons />
          <button type="button" className="pbnb-link-btn" onClick={again}>Play again</button>
        </div>
      )}
      <p className="pbnb-quiz-foot">The quiz runs in your browser. Nothing is sent anywhere.</p>
    </div>
  );
};

const FaqItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`pbnb-faq-item${open ? ' is-open' : ''}`}>
      <button type="button" className="pbnb-faq-q" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{q}</span>
        <svg viewBox="-10 -10 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M-6,0H6" /><path d="M0,-6V6" className="pbnb-faq-v" />
        </svg>
      </button>
      <div className="pbnb-faq-a"><div><p>{a}</p></div></div>
    </div>
  );
};

// ---------- page ----------

const PBNewB: React.FC = () => {
  const params = useParams();
  const look: Look = params.look === 'green' ? 'green' : 'beige';
  const rootRef = useRef<HTMLDivElement>(null);
  usePageSeo({
    title: 'PurposeBased: the plan for a life on purpose',
    description: 'From knowing yourself to an epic life, on purpose.',
    canonical: 'https://www.humanbased.org/purposebased/new/b',
    robots: 'noindex,nofollow',
  });

  // Scroll reveal. Content is hidden only once JS runs, so prerendered HTML shows everything.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) return;
    root.classList.add('pbnb-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    root.querySelectorAll('.pbnb-r').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [look]);

  // Gentle parallax on the background mandalas.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion()) return;
    const items: HTMLElement[] = [];
    root.querySelectorAll<HTMLElement>('.pbnb-m').forEach((el) => items.push(el));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      items.forEach((el) => {
        const host = el.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -400 || r.top > vh + 400) return;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(d * Number(el.dataset.speed || 0.06)).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [look]);

  return (
    <div ref={rootRef} className={`pbnb pbnb-${look}`}>
      <div className="pbnb-shimmer" aria-hidden="true" />

      {/* 1. HERO */}
      <section className="pbnb-hero">
        <div className="pbnb-sky" aria-hidden="true">
          <div className="pbnb-hero-img" />
          <div className="pbnb-hero-veil" />
          <MRipples className="pbnb-hero-rings" />
        </div>
        <div className="pbnb-col pbnb-hero-col">
          <p className="pbnb-eyebrow">Know thyself and thrive</p>
          <h1 className="pbnb-h1">From Know Thyself to an epic life, on purpose.</h1>
          <p className="pbnb-lead">
            A life of meaning comes from pursuing excellence with purpose. That’s exactly what PurposeBased helps you find.
          </p>
          <StoreButtons className="pbnb-stores" />
          <div className="pbnb-privacy">
            <Shield />
            <p>
              <strong>Totally private.</strong> No account. We don’t sell or see your information.
            </p>
          </div>
          <p className="pbnb-small pbnb-center">Free to start.</p>
        </div>
      </section>

      {/* 2. VIDEO: hidden until SHOW_VIDEO is true */}
      {SHOW_VIDEO && (
        <section className="pbnb-sec pbnb-sec-tight">
          <div className="pbnb-col">
            <h2 className="pbnb-h2 pbnb-center">Watch: why we built it</h2>
            <div className="pbnb-video">
              {/* TODO(Lui): put the player here (16:9) */}
              <svg viewBox="-30 -30 60 60" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
                <circle r="26" /><path d="M-7,-11L12,0L-7,11Z" />
              </svg>
            </div>
          </div>
        </section>
      )}

      {/* 3. DIAGRAMS AND NUMBERS */}
      <section className="pbnb-sec pbnb-sec-first">
        <Bg Art={MBurst24} cls="pbnb-m-a" speed={0.05} />
        <div className="pbnb-col">
          <Stat />
        </div>
      </section>

      <section className="pbnb-sec">
        <Bg Art={MGuilloche} cls="pbnb-m-f" speed={-0.05} />
        <div className="pbnb-col">
          <Ripple />
          <Maslow />
          <p className="pbnb-caption pbnb-r">
            Once the basics are covered, the top of the pyramid is what’s left: becoming who you’re capable of being.
            That’s where purpose lives.
          </p>
        </div>
      </section>

      <section className="pbnb-sec">
        <Bg Art={MDotRings} cls="pbnb-m-d" speed={0.06} motion="breathe" />
        <div className="pbnb-col">
          <Ripple />
          <Ikigai />
          <p className="pbnb-caption pbnb-r">
            The Japanese idea of a reason for being sits where all four meet. PurposeBased helps you find that spot.
          </p>
        </div>
      </section>

      <section className="pbnb-sec">
        <div className="pbnb-col">
          <figure className="pbnb-bigq pbnb-r">
            <svg viewBox="0 0 120 44" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4,40H116" strokeWidth=".8" opacity=".5" />
              <path d="M10,34L38,26L62,28L108,6" strokeWidth="1.6" />
              <path d="M98,6H108V16" strokeWidth="1.6" />
              {[10, 38, 62].map((x, k) => <circle key={x} cx={x} cy={[34, 26, 28][k]} r="2.6" fill="currentColor" stroke="none" />)}
            </svg>
            <blockquote>
              People with a stronger sense of purpose went on to earn more and build more wealth over nine years.
            </blockquote>
            <figcaption>Hill, Turiano, Mroczek and Burrow, 2016</figcaption>
          </figure>
        </div>
      </section>

      <section className="pbnb-sec">
        <Bg Art={MWaves} cls="pbnb-m-b" speed={-0.05} motion="back" />
        <div className="pbnb-col">
          <Ripple />
          <p className="pbnb-label pbnb-center">The five levels</p>
          <h2 className="pbnb-h2 pbnb-center pbnb-r">Your path, in five levels.</h2>
          <LevelMap />
          <p className="pbnb-under pbnb-r">One system. Five levels. Start with the first.</p>
        </div>
      </section>

      {/* 4. THE PROBLEM */}
      <section className="pbnb-sec">
        <Bg Art={MBurst32} cls="pbnb-m-e" speed={0.06} motion="back" />
        <div className="pbnb-col">
          <p className="pbnb-label">The problem</p>
          <h2 className="pbnb-h2 pbnb-r">Most will spend more time doing grocery lists than planning for life.</h2>
          <div className="pbnb-body pbnb-r">
            <p>
              Career here. Relationships there. Money somewhere else. Each part gets attention on its own, and the pattern
              connecting them stays invisible. Purpose isn’t a feeling you wait for. It’s a structure you can read.
            </p>
            <p className="pbnb-aside">
              Every technological revolution rewrites the list of jobs, and this one’s moving faster than any before it.
              The careers your parents trusted are being redrawn while you’re still choosing yours.
            </p>
          </div>
        </div>
      </section>

      {/* 5. THE SOLUTION */}
      <section className="pbnb-sec">
        <Bg Art={MRipples} cls="pbnb-m-c" speed={-0.06} motion="breathe" />
        <div className="pbnb-col">
          <p className="pbnb-label">The solution</p>
          <h2 className="pbnb-h2 pbnb-r">Know yourself. Then move.</h2>
          <div className="pbnb-pillars">
            {PILLARS.map((x, k) => (
              <div key={x.name} className="pbnb-pillar pbnb-r" style={{ transitionDelay: `${k * 0.12}s` }}>
                <svg viewBox="-28 -28 56 56" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
                <div>
                  <h3>{x.name}</h3>
                  <p>{x.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="pbnb-pull pbnb-r">
            <Ripple />
            Not another test. A map of your world, and a path to apply it in the real world.
          </p>
        </div>
      </section>

      {/* 6. STORY */}
      <section className="pbnb-sec pbnb-story-sec">
        <Bg Art={MBurst24} cls="pbnb-m-g" speed={0.07} />
        <div className="pbnb-col">
          <div className="pbnb-story">
            <span className="pbnb-thread" aria-hidden="true" />
            {STORY.map((line, k) => (
              <p key={k} className={`pbnb-story-line pbnb-r pbnb-s${k}${k === STORY.length - 1 ? ' is-last' : ''}`}>
                <span className="pbnb-knot" aria-hidden="true" />
                {line}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 7. THE QUIZ GAME */}
      <section className="pbnb-sec">
        <div className="pbnb-col">
          <p className="pbnb-label">Play</p>
          <h2 className="pbnb-h2 pbnb-r">How well do you know the oldest advice there is?</h2>
          <Quiz />
        </div>
      </section>

      {/* HUMANBASED */}
      <section className="pbnb-sec">
        <Bg Art={MWaves} cls="pbnb-m-h" speed={-0.06} />
        <div className="pbnb-col">
          <p className="pbnb-label">Who we are</p>
          <h2 className="pbnb-h2 pbnb-r">Technology at the service of humanity.</h2>
          <div className="pbnb-body pbnb-r">
            <p>
              PurposeBased is made by HumanBased in Copenhagen. We build for two problems we meet every day: people who
              don’t know themselves well enough to know what to do in life, and communication that quietly wears down the
              relations we care about.
            </p>
            <p>
              PurposeBased answers the first. BasedTalk, coming soon, answers the second. We want to be the proverbial
              shoulders others can stand on.
            </p>
          </div>
        </div>
      </section>

      {/* SOCIAL ENTERPRISE */}
      <section className="pbnb-sec pbnb-sec-tight">
        <div className="pbnb-col">
          <div className="pbnb-plate pbnb-r">
            <Ripple />
            <h2 className="pbnb-h2">A social enterprise, not an app factory.</h2>
            <p>
              Our profit serves the mission: helping humanity through this technological transition, purposefully. That’s
              why the free plan stays free, why prices follow the size of each economy, why there’s a scholarship fund, and
              why your answers never leave your phone.
            </p>
          </div>
        </div>
      </section>

      {/* 8. THE APP + 9. WHAT DO YOU GET? */}
      <section className="pbnb-sec">
        <Bg Art={MDotRings} cls="pbnb-m-i" speed={0.06} motion="breathe" />
        <div className="pbnb-col">
          <p className="pbnb-label">The app</p>
          <h2 className="pbnb-h2 pbnb-r">Free to find your purpose</h2>
          <figure className="pbnb-photo pbnb-r">
            <img src="/images/features/odyssey.webp" alt="" loading="lazy" width="900" height="506" />
          </figure>
          <div className="pbnb-body pbnb-r">
            <p>
              The free plan has more than enough to help you find your purpose. Premium features are there if you want to
              go further, and they support our work.
            </p>
          </div>
          <h3 className="pbnb-h3 pbnb-r">What do you get?</h3>
          <ul className="pbnb-take">
            {[
              'A clear reading of your talents and what drives you',
              'A short list of careers that fit you, and why',
              'A first real-world test of the direction you like most',
              'A plan for the next stage, week by week',
              'A journal of what you learned about yourself on the way',
            ].map((t, k) => (
              <li key={k} className="pbnb-r" style={{ transitionDelay: `${k * 0.07}s` }}>
                <Tick />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 10. PYRAMID */}
      <section className="pbnb-sec">
        <Bg Art={MGuilloche} cls="pbnb-m-n" speed={-0.05} motion="back" />
        <div className="pbnb-col">
          <h2 className="pbnb-h2 pbnb-r">Is it just about finding a career?</h2>
          <div className="pbnb-body pbnb-r">
            <p>No. A career is where it starts to show. Fulfilment is built in layers, and most advice jumps straight to the top.</p>
          </div>
          <Pyramid />
          <p className="pbnb-caption pbnb-r">
            Talent is what you have. Focus is choosing one thing. Excellence is getting very good at it. Purpose is putting
            it to work for others. Fulfilment is what that feels like.
          </p>
        </div>
      </section>

      {/* 11. REVIEWS placeholder */}
      <section className="pbnb-sec pbnb-sec-tight">
        <div className="pbnb-col">
          <h2 className="pbnb-h2">What people say</h2>
          <div className="pbnb-ph">
            <span className="pbnb-ph-tag">Placeholder</span>
            Placeholder: real reviews go here (name and text, sent by Lui). No invented quotes.
          </div>
        </div>
      </section>

      {/* 12. PLANS: the live page's two tier cards, light */}
      <section className="pbnb-sec">
        <Bg Art={MBurst32} cls="pbnb-m-j" speed={-0.05} />
        <div className="pbnb-col">
          <h2 className="pbnb-h2 pbnb-center pbnb-r">Choose your plan</h2>
          <div className="pbnb-tiers">
            <div className="pbnb-tier pbnb-r">
              <h3 className="pbnb-tier-name">Based</h3>
              <p className="pbnb-tier-note">Free, always</p>
              <ul className="pbnb-tier-list">
                {['Reading questions', 'Card summaries', 'Browse careers', 'Pay ladder', '5 reactions a day', 'One-line head start', 'Lessons and quizzes', 'One active mission', 'Journal', 'Share cards', 'Reminders'].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="pbnb-tier pbnb-tier-featured pbnb-r">
              <MBurst24 className="pbnb-tier-art" />
              <h3 className="pbnb-tier-name">Blissed</h3>
              <p className="pbnb-tier-note">Everything in Based, plus:</p>
              <ul className="pbnb-tier-list">
                {['Deeper profile', 'Top five directions', 'Fit numbers', 'Edit your criteria', 'Day-to-day check', 'Path stages and action plan', 'Full “what we learned”', 'Weekly review', 'No waiting between cards', 'Several missions', 'Unlimited reactions with the ruled-out list', 'Head start in detail'].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="pbnb-price pbnb-r">
            <p>
              Prices depend on your country. We’ve made them lower in smaller economies so everyone can afford it. The
              highest is around {PRICE_TOP_PER_WEEK} a week, and our offers stack: take the yearly plan and qualify as a
              student, senior or unemployed, and the whole premium app comes to as little as about {PRICE_LOWEST_PER_WEEK} a
              week. Just press your store to see your price.
            </p>
            <div className="pbnb-mini">
              <Link to="/purposebased/get" className="pbnb-mini-btn" aria-label="See your price on the App Store">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
                </svg>
                App Store
              </Link>
              <Link to="/purposebased/get" className="pbnb-mini-btn" aria-label="See your price on Google Play">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="M4.5,2.8V21.2L20.5,12ZM4.5,2.8L14.6,15.4M4.5,21.2L14.6,8.6" />
                </svg>
                Google Play
              </Link>
            </div>
            <p className="pbnb-price-fund">
              And if even that’s too much right now, keep your money. Write to us: our scholarship fund is there for exactly
              this.
            </p>
          </div>
          <p className="pbnb-manual pbnb-r">Every plan comes with a user’s manual, so you get the most out of the app from day one.</p>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="pbnb-sec">
        <Bg Art={MRipples} cls="pbnb-m-k" speed={0.05} motion="breathe" />
        <div className="pbnb-col">
          <p className="pbnb-label">Questions</p>
          <div className="pbnb-faq">
            {FAQ.map((x) => <FaqItem key={x.q} q={x.q} a={x.a} />)}
          </div>
        </div>
      </section>

      {/* 15. FINAL */}
      <section className="pbnb-sec pbnb-final">
        <Bg Art={MBurst32} cls="pbnb-m-l" speed={0.04} />
        <div className="pbnb-col">
          <svg className="pbnb-final-lh" viewBox="-80 -226 160 236" aria-hidden="true">
            <Lighthouse />
          </svg>
          <h2 className="pbnb-h2 pbnb-final-h pbnb-r">Today might be the day you find your purpose</h2>
          <StoreButtons className="pbnb-stores" />
        </div>
      </section>

      {/* 16. REFERENCES */}
      <section className="pbnb-refs">
        <div className="pbnb-col">
          <p className="pbnb-label">References</p>
          <p>Durant, W. (1926). <i>The story of philosophy</i>. Simon &amp; Schuster.</p>
          <p>Frankl, V. E. (2006). <i>Man’s search for meaning</i> (I. Lasch, Trans.). Beacon Press. (Original work published 1946)</p>
          <p>
            Hill, P. L., Turiano, N. A., Mroczek, D. K., &amp; Burrow, A. L. (2016). The value of a purposeful life: Sense of
            purpose predicts greater income and net worth. <i>Journal of Research in Personality, 65</i>, 38-42.
          </p>
          <p>
            Making Caring Common. (2023). <i>On edge: Understanding and preventing young adults’ mental health challenges</i>.
            Harvard Graduate School of Education.{' '}
            <a href="https://mcc.gse.harvard.edu/reports/on-edge" target="_blank" rel="noopener noreferrer">https://mcc.gse.harvard.edu/reports/on-edge</a>
          </p>
          <p>Maslow, A. H. (1943). A theory of human motivation. <i>Psychological Review, 50</i>(4), 370-396.</p>
          <p>Nietzsche, F. (1997). <i>Twilight of the idols</i> (R. Polt, Trans.). Hackett. (Original work published 1889)</p>
          <p>
            Pausanias. (1935). <i>Description of Greece</i> (W. H. S. Jones, Trans.; Vol. 4, Book 10.24.1). Harvard University
            Press. (Original work written ca. 150 CE)
          </p>
          <p className="pbnb-refs-note">
            Note: “The two most important days in your life” is widely attributed to Mark Twain; no original source has been found.
          </p>
        </div>
      </section>
      <div className="pbnb-dusk" aria-hidden="true" />

      <style>{`
        .pbnb {
          --paper: #FBF7EE; --paper2: #F4EBD8; --card: #FFFDF8; --ink: #0A1628; --body: #2F3B52; --muted: #5F6878;
          --gold: #C4A85A; --goldtxt: #8A6A1F; --goldbig: #9A7622; --amber: #B85C2A; --line: rgba(10,22,40,.14);
          --mand: #B08E3A; --mand-op: .5; --night: #0A1628; --night2: #13264A;
          --sky: linear-gradient(180deg, rgba(10,22,40,0) 0, rgba(10,22,40,0) 150px, rgba(226,170,110,.5) 250px, #F1CF9E 318px, #F8E7C8 372px, #FBF7EE 440px);
          --lh-ink: #0A1628; --lh-fill: #FFFDF6; --dusk1: #F3D3A2; --dusk2: #C98B6E; --dusk3: #3D3A60;
          position: relative; overflow: hidden; color: var(--body);
          background: linear-gradient(180deg, transparent 0, transparent 250px, var(--paper) 440px, var(--paper) 12%, var(--paper2) 34%, var(--paper) 52%, var(--paper2) 74%, var(--paper) 100%);
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px; line-height: 1.65;
        }
        .pbnb-green {
          --paper: #EEF4EE; --paper2: #DCE8DD; --card: #F8FBF7; --ink: #0E2A27; --body: #28433E; --muted: #536B65;
          --gold: #C4A85A; --goldtxt: #6F5612; --goldbig: #806314; --amber: #A9521F; --line: rgba(14,42,39,.16);
          --mand: #4E9280; --mand-op: .5; --night: #0B2A2B; --night2: #134440;
          --sky: linear-gradient(180deg, rgba(10,22,40,0) 0, rgba(10,22,40,0) 150px, rgba(190,190,130,.5) 250px, #D9E4BE 318px, #E3EFDD 372px, #EEF4EE 440px);
          --lh-fill: #FBFFFB; --dusk1: #CFE6D4; --dusk2: #6FA898; --dusk3: #16464A;
        }
        .pbnb *, .pbnb *::before, .pbnb *::after { box-sizing: border-box; }
        :where(.pbnb) p { margin: 0; }
        .pbnb-col { position: relative; z-index: 2; max-width: 560px; margin: 0 auto; padding: 0 24px; }
        .pbnb-sec { position: relative; padding: 76px 0 20px; }
        .pbnb-sec-tight { padding-top: 44px; }
        .pbnb-center { text-align: center; }

        /* light on the page: a slow shimmer, stronger in the green look */
        .pbnb-shimmer { position: absolute; inset: 460px 0 0 0; pointer-events: none; z-index: 0; opacity: .5;
          background-image: radial-gradient(ellipse 46% 34% at 50% 50%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%), radial-gradient(ellipse 40% 46% at 50% 50%, rgba(255,246,214,.6), rgba(255,255,255,0) 70%);
          background-size: 620px 520px, 890px 760px; animation: pbnb-drift 60s linear infinite; }
        .pbnb-green .pbnb-shimmer { opacity: .95;
          background-image: radial-gradient(ellipse 46% 30% at 50% 50%, rgba(255,255,255,.85), rgba(255,255,255,0) 70%), radial-gradient(ellipse 36% 44% at 50% 50%, rgba(214,246,232,.9), rgba(255,255,255,0) 70%), repeating-linear-gradient(104deg, rgba(255,255,255,0) 0, rgba(255,255,255,0) 150px, rgba(255,255,255,.34) 210px, rgba(255,255,255,0) 280px);
          background-size: 520px 400px, 780px 640px, 100% 100%; animation-duration: 44s; }
        @keyframes pbnb-drift { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 620px 520px, -890px 760px, 0 0; } }
        .pbnb-green .pbnb-shimmer { animation-name: pbnb-drift-g; }
        @keyframes pbnb-drift-g { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 520px 400px, -780px 640px, 0 0; } }

        /* mandalas */
        .pbnb-m { position: absolute; z-index: 1; pointer-events: none; color: var(--mand); opacity: var(--mand-op); will-change: transform; }
        .pbnb-m svg { display: block; width: 100%; height: 100%; }
        .pbnb-m-turn { animation: pbnb-turn 240s linear infinite; }
        .pbnb-m-back { animation: pbnb-turn 300s linear infinite reverse; }
        .pbnb-m-breathe { animation: pbnb-breathe 16s ease-in-out infinite; }
        @keyframes pbnb-turn { to { transform: rotate(360deg); } }
        @keyframes pbnb-breathe { 0%, 100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.06) rotate(4deg); } }
        .pbnb-m-a { width: 620px; height: 620px; left: 50%; top: -40px; margin-left: -310px; }
        .pbnb-m-b { width: 560px; height: 560px; right: -300px; top: 30px; }
        .pbnb-m-c { width: 640px; height: 640px; left: -330px; top: 80px; }
        .pbnb-m-d { width: 520px; height: 520px; right: -250px; top: -30px; }
        .pbnb-m-e { width: 580px; height: 580px; left: -300px; top: 60px; }
        .pbnb-m-f { width: 660px; height: 660px; left: 50%; margin-left: -330px; top: 0; }
        .pbnb-m-g { width: 540px; height: 540px; right: -280px; top: -60px; }
        .pbnb-m-h { width: 560px; height: 560px; left: -290px; top: -20px; }
        .pbnb-m-i { width: 560px; height: 560px; right: -270px; top: 120px; }
        .pbnb-m-j { width: 600px; height: 600px; left: -310px; top: 20px; }
        .pbnb-m-k { width: 600px; height: 600px; right: -310px; top: 40px; }
        .pbnb-m-n { width: 640px; height: 640px; left: 50%; margin-left: -320px; top: 130px; }
        .pbnb-m-l { width: 700px; height: 700px; left: 50%; margin-left: -350px; top: -70px; }
        .pbnb-m-f, .pbnb-m-a { opacity: calc(var(--mand-op) * .8); }

        /* type */
        .pbnb-eyebrow, .pbnb-label { font-size: 12px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: var(--goldtxt); margin: 0 0 14px; }
        .pbnb-h1, .pbnb-h2, .pbnb-h3 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; color: var(--ink); margin: 0; text-wrap: balance; }
        .pbnb-h1 { font-size: 43px; line-height: 1.04; letter-spacing: -.012em; }
        .pbnb-h2 { font-size: 34px; line-height: 1.1; letter-spacing: -.008em; margin-bottom: 22px; }
        .pbnb-h3 { font-size: 26px; line-height: 1.15; margin: 44px 0 16px; }
        .pbnb-h2-gap { margin-top: 48px; }
        .pbnb-body p + p { margin-top: 16px; }
        .pbnb-small { font-size: 13.5px; color: var(--muted); margin-top: 16px; }
        :where(.pbnb) a { color: var(--goldtxt); text-underline-offset: 3px; }
        .pbnb-ripple { display: block; width: 124px; height: 25px; margin: 0 auto 22px; color: var(--gold); }

        /* reveal */
        .pbnb-js .pbnb-r { opacity: 0; transform: translateY(16px); transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1); }
        .pbnb-js .pbnb-r.in { opacity: 1; transform: none; }

        /* buttons */
        .pbnb-btn { font: inherit; font-size: 15px; font-weight: 600; letter-spacing: .02em; color: #FFFDF6; background: var(--ink); border: 0; border-radius: 999px; padding: 13px 26px; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; box-shadow: 0 6px 18px -8px rgba(10,22,40,.6); }
        .pbnb-btn:hover { transform: translateY(-2px); }
        .pbnb-btn:focus-visible, .pbnb-link-btn:focus-visible, .pbnb-faq-q:focus-visible, .pbnb-mini-btn:focus-visible, .pbnb-bubble:focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; }
        .pbnb-btn-gold { color: #0A1628; background: linear-gradient(180deg, #F0D488, #C9A64E); box-shadow: 0 8px 22px -8px rgba(240,212,136,.7); }
        .pbnb-link-btn { display: block; margin: 16px auto 0; font: inherit; font-size: 14px; color: inherit; background: none; border: 0; padding: 6px 10px; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; opacity: .8; }

        /* store badges: the shared component, side by side and a calmer size */
        .pbnb .pbsb-row { --bh: 50px; flex-direction: row; flex-wrap: nowrap; justify-content: center; align-items: center; gap: 14px; width: auto; align-self: auto; }
        .pbnb .pbsb-soon { color: var(--muted); }
        @media (max-width: 380px) { .pbnb .pbsb-row { --bh: 42px; gap: 10px; } }

        /* 1. hero */
        .pbnb-hero { position: relative; padding: 0 0 26px; }
        .pbnb-sky { position: absolute; left: 0; right: 0; top: 0; height: 470px; overflow: hidden;
          -webkit-mask-image: linear-gradient(180deg, #000 0, #000 80%, transparent 100%); mask-image: linear-gradient(180deg, #000 0, #000 80%, transparent 100%); }
        .pbnb-sky::before { content: ''; position: absolute; inset: 0; background: var(--sky); }
        .pbnb-hero-img { position: absolute; left: 50%; top: 0; width: min(100%, 1920px); height: 372px; transform: translateX(-50%);
          background: url('/images/purposebased/hero-bg.webp') 56% 30% / cover no-repeat;
          --fy: linear-gradient(180deg, transparent 0, rgba(0,0,0,.1) 4%, rgba(0,0,0,.45) 10%, rgba(0,0,0,.85) 16%, #000 21%, #000 56%, rgba(0,0,0,.86) 63%, rgba(0,0,0,.6) 71%, rgba(0,0,0,.32) 80%, rgba(0,0,0,.1) 91%, transparent 100%);
          --fx: linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%);
          -webkit-mask-image: var(--fy); mask-image: var(--fy); -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }
        .pbnb-hero-veil { position: absolute; inset: 0; background: radial-gradient(60% 34% at 30% 52%, rgba(255,214,140,.34), rgba(255,214,140,0) 70%); mix-blend-mode: screen; animation: pbnb-flare 9s ease-in-out infinite; transform-origin: 30% 52%; }
        .pbnb-hero-rings { position: absolute; width: 560px; height: 560px; left: calc(50% - 132px - 280px); top: -86px; color: #FFE6AE; opacity: .26; animation: pbnb-breathe 14s ease-in-out infinite; }
        .pbnb-hero-col { padding-top: 330px; }
        @keyframes pbnb-flare { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }
        .pbnb-hero .pbnb-eyebrow { margin-bottom: 14px; }
        .pbnb-lead { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 23px; line-height: 1.3; color: var(--ink); margin-top: 18px; text-wrap: balance; }
        .pbnb-stores { margin-top: 28px; }
        .pbnb-privacy { display: flex; align-items: center; gap: 14px; margin-top: 28px; padding: 16px 18px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 14px 34px -22px rgba(10,22,40,.4); color: var(--ink); font-size: 15.5px; line-height: 1.45; }
        .pbnb-privacy strong { font-weight: 700; }
        .pbnb-shield { flex: none; width: 38px; height: 42px; color: var(--amber); }

        /* the lighthouse drawing */
        .pbnb-lh path, .pbnb-lh circle { stroke: var(--lh-ink); stroke-width: 1.25; vector-effect: none; }
        .pbnb-lh-tower { fill: var(--lh-fill); }
        .pbnb-lh-rock { fill: var(--lh-fill); }
        .pbnb-lh-fine path { stroke-width: .7; opacity: .55; }
        .pbnb-lh-amber path { stroke: var(--amber); }
        .pbnb-lh path.pbnb-lh-glass { fill: rgba(255,244,214,.55); stroke: var(--amber); }
        .pbnb-lh circle.pbnb-lh-lamp { fill: var(--lh-fill); stroke: var(--amber); stroke-width: .9; }
        .pbnb-lh.is-lit circle.pbnb-lh-lamp { fill: #FFE08A; }
        .pbnb-lh.is-lit path.pbnb-lh-glass { fill: rgba(255,231,160,.9); }
        .pbnb-lh .pbnb-lh-roof { fill: var(--amber); stroke: var(--amber); fill-opacity: .16; }
        .pbnb-lh-water path { stroke: var(--amber); stroke-width: 1; opacity: .6; }

        /* 2. the stat */
        .pbnb-stat { text-align: center; }
        .pbnb-stat-dial { position: relative; width: 236px; height: 236px; margin: 0 auto 22px; }
        .pbnb-stat-dial svg { width: 100%; height: 100%; display: block; }
        .pbnb-stat-ring { stroke: var(--goldtxt); stroke-width: .8; opacity: .5; }
        .pbnb-stat-tick { stroke: var(--ink); stroke-width: 1.4; opacity: .16; transition: stroke .3s ease, opacity .3s ease; }
        .pbnb-stat-tick.is-on { stroke: var(--amber); stroke-width: 2.2; opacity: 1; }
        .pbnb-stat-num { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; font-size: 84px; line-height: 1; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; padding-left: 8px; }
        .pbnb-stat-num span { font-size: 38px; color: var(--amber); margin: -22px 0 0 2px; }
        .pbnb-stat-text { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 25px; line-height: 1.25; color: var(--ink); text-wrap: balance; }
        .pbnb-stat-src { font-size: 12.5px; letter-spacing: .04em; color: var(--muted); margin-top: 14px; }

        /* 2. the level map */
        .pbnb-map-card { position: relative; margin-top: 8px; padding: 18px 16px 20px; border-radius: 26px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 30px 60px -40px rgba(10,22,40,.5); transition: box-shadow 1.2s ease, border-color 1.2s ease; }
        .pbnb-map-card::before { content: ''; position: absolute; inset: 6px; border-radius: 21px; border: 1px solid var(--line); opacity: .7; pointer-events: none; }
        .pbnb-map-card.is-done { border-color: var(--gold); box-shadow: 0 0 0 1px var(--gold), 0 0 70px -6px rgba(232,196,104,.85), 0 30px 60px -40px rgba(10,22,40,.5); }
        .pbnb-xp { padding: 4px 8px 0; }
        .pbnb-xp-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--goldtxt); }
        .pbnb-xp-count { letter-spacing: .06em; text-transform: none; font-size: 13.5px; color: var(--ink); }
        .pbnb-xp-bar { position: relative; height: 10px; margin-top: 8px; border-radius: 999px; background: rgba(10,22,40,.08); overflow: hidden; }
        .pbnb-xp-bar span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: linear-gradient(90deg, #D9B45C, #F3D98C 60%, #FFF1BE); box-shadow: 0 0 12px rgba(240,208,120,.9); transition: width .9s cubic-bezier(.2,.8,.2,1); }
        .pbnb-xp-bar i { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--card); opacity: .9; }
        .pbnb-map { display: block; width: 100%; height: auto; margin-top: 12px; border-radius: 16px; overflow: hidden; }
        .pbnb-map-sea { fill: rgba(140,170,180,.16); }
        .pbnb-green .pbnb-map-sea { fill: rgba(108,176,160,.24); }
        .pbnb-map-waves path { fill: none; stroke: var(--ink); stroke-width: .8; opacity: .22; stroke-linecap: round; }
        .pbnb-map-glow-rings circle { fill: none; stroke: #E0B552; stroke-width: 1; opacity: 0; transition: opacity 1.4s ease; }
        .is-done .pbnb-map-glow-rings circle { opacity: .7; }
        .pbnb-map-coast { fill: none; stroke: var(--ink); stroke-width: 1.3; opacity: .7; }
        .pbnb-map-coast2 { fill: none; stroke: var(--ink); stroke-width: .7; opacity: .3; stroke-dasharray: 2 4; }
        .pbnb-map-stipple circle { fill: var(--ink); opacity: .13; }
        .pbnb-map-contour path { fill: none; stroke: var(--ink); stroke-width: .7; opacity: .14; stroke-dasharray: 5 4; }
        .pbnb-map-path { fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 1 7; stroke-linecap: round; opacity: .5; }
        .pbnb-map-path-lit { fill: none; stroke: #D8AE4C; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 4px rgba(244,208,112,.95)); transition: stroke-dashoffset 1s ease; opacity: 0; }
        .pbnb-map-path-lit.is-on { stroke-dashoffset: 0; opacity: 1; }
        .pbnb-map-start { fill: var(--amber); }
        .pbnb-map-you { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 11px; letter-spacing: .08em; fill: var(--muted); }
        .pbnb-map-lvl { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 9.5px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; fill: var(--goldtxt); }
        .pbnb-map-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 19px; font-weight: 600; fill: var(--ink); }
        .pbnb-map-label { transition: opacity .5s ease; }
        .pbnb-map-label.is-locked { opacity: .5; }
        .pbnb-map-lh { cursor: pointer; outline: none; }
        .pbnb-map-lh:focus-visible rect { stroke: var(--amber); stroke-width: 1.5; stroke-dasharray: 3 3; }
        .pbnb-map-beams { animation: pbnb-fadein 1.4s ease both; }
        .pbnb-map-rays { animation: pbnb-twinkle 3.6s ease-in-out infinite; }
        @keyframes pbnb-fadein { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pbnb-twinkle { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
        .pbnb-node { cursor: pointer; outline: none; }
        .pbnb-node-in { transition: opacity .5s ease; }
        .pbnb-node-disc { fill: var(--card); stroke: var(--ink); stroke-width: 1.3; transition: fill .6s ease, stroke .6s ease; }
        .pbnb-node-ring { fill: none; stroke: var(--ink); stroke-width: .7; stroke-dasharray: 1.5 3; opacity: .55; }
        .pbnb-node-num { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 21px; font-weight: 600; fill: var(--ink); font-variant-numeric: lining-nums; }
        .pbnb-node-halo { opacity: 0; transition: opacity .9s ease; }
        .pbnb-node-rays path { stroke: #C99A34; stroke-width: 1.3; stroke-linecap: round; opacity: 0; transition: opacity .7s ease .2s; }
        .pbnb-node-pulse { fill: none; stroke: var(--amber); stroke-width: 1.4; opacity: 0; transform-box: fill-box; transform-origin: center; }
        .pbnb-node.is-locked .pbnb-node-in { opacity: .45; }
        .pbnb-node.is-next .pbnb-node-disc { stroke: var(--amber); stroke-width: 1.8; }
        .pbnb-node.is-next .pbnb-node-pulse { animation: pbnb-pulse 2.2s ease-out infinite; }
        @keyframes pbnb-pulse { 0% { transform: scale(.86); opacity: .9; } 100% { transform: scale(1.5); opacity: 0; } }
        .pbnb-node.is-lit .pbnb-node-disc { fill: #F6D988; stroke: #A47A1E; }
        .pbnb-node.is-lit .pbnb-node-ring { stroke: #7A5A12; }
        .pbnb-node.is-lit .pbnb-node-halo { opacity: 1; }
        .pbnb-node.is-lit .pbnb-node-rays path { opacity: 1; }
        .pbnb-node.is-lit .pbnb-node-num { fill: #0A1628; }
        .pbnb-node.is-open .pbnb-node-disc { stroke-width: 2.2; }
        .pbnb-node:focus-visible .pbnb-node-disc { stroke: var(--amber); stroke-width: 2.6; }
        .pbnb-node.is-nudge .pbnb-node-in { animation: pbnb-shake .45s ease; }
        @keyframes pbnb-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
        .pbnb-map-hint { min-height: 22px; margin-top: 4px; text-align: center; font-size: 13.5px; color: var(--amber); }
        .pbnb-level { margin: 4px 6px 0; padding: 20px 20px 22px; border-radius: 18px; background: linear-gradient(180deg, rgba(196,168,90,.13), rgba(196,168,90,.04)); border: 1px solid rgba(196,168,90,.5); text-align: center; animation: pbnb-rise .5s ease both; }
        @keyframes pbnb-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .pbnb-level-k { font-size: 11.5px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--goldtxt); }
        .pbnb-level-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 28px; line-height: 1.12; color: var(--ink); margin: 6px 0 8px; }
        .pbnb-level-body { font-size: 16px; line-height: 1.55; text-wrap: balance; }
        .pbnb-level-reward { display: inline-flex; align-items: center; gap: 8px; margin: 14px 0 0; padding: 6px 14px 6px 8px; border-radius: 999px; background: linear-gradient(180deg, #F6DE98, #E2BF63); color: #0A1628; font-size: 14.5px; box-shadow: 0 6px 16px -8px rgba(196,160,70,.9); }
        .pbnb-level-reward svg { width: 26px; height: 26px; }
        .pbnb-level .pbnb-btn { display: block; margin: 18px auto 0; }
        .pbnb-level-final { margin-top: 16px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 20px; line-height: 1.3; color: var(--ink); text-wrap: balance; }
        .pbnb-badges { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin: 20px 0 0; padding: 0 2px; }
        .pbnb-badges li { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
        .pbnb-badge { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; border: 1px dashed rgba(10,22,40,.3); color: var(--muted); transition: all .6s ease; }
        .pbnb-badge svg { width: 28px; height: 28px; opacity: .55; }
        .pbnb-badge-name { font-size: 11px; line-height: 1.25; color: var(--muted); letter-spacing: .02em; }
        .pbnb-badges li.is-on .pbnb-badge { border: 1px solid #A47A1E; background: radial-gradient(circle at 35% 30%, #FFF1BE, #E7C263 70%); color: #0A1628; box-shadow: 0 0 0 3px rgba(240,208,120,.3), 0 8px 16px -8px rgba(164,122,30,.9); animation: pbnb-badge .6s cubic-bezier(.3,1.6,.5,1) both; }
        .pbnb-badges li.is-on .pbnb-badge svg { opacity: 1; }
        .pbnb-badges li.is-on .pbnb-badge-name { color: var(--ink); font-weight: 600; }
        @keyframes pbnb-badge { from { transform: scale(.6); } to { transform: scale(1); } }
        .pbnb-under { margin-top: 26px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 23px; color: var(--ink); }

        /* 3. story */
        .pbnb-story-sec { padding-top: 84px; }
        .pbnb-story { position: relative; padding: 6px 0 6px 30px; }
        .pbnb-thread { position: absolute; left: 6px; top: 20px; bottom: 26px; width: 1px; background: linear-gradient(180deg, rgba(10,22,40,0), var(--line) 8%, var(--gold) 78%, var(--amber)); }
        .pbnb-story-line { position: relative; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 27px; line-height: 1.22; color: var(--ink); margin: 0 0 34px; text-indent: -.5em; padding-left: .5em; text-wrap: pretty; }
        .pbnb-knot { position: absolute; top: .5em; width: 7px; height: 7px; border-radius: 50%; background: var(--paper); border: 1px solid var(--gold); }
        .pbnb-s0 { margin-left: 0; } .pbnb-s1 { margin-left: 34px; } .pbnb-s2 { margin-left: 14px; } .pbnb-s3 { margin-left: 46px; } .pbnb-s4 { margin-left: 22px; }
        .pbnb-s0 .pbnb-knot { left: -27.5px; } .pbnb-s1 .pbnb-knot { left: -61.5px; } .pbnb-s2 .pbnb-knot { left: -41.5px; } .pbnb-s3 .pbnb-knot { left: -73.5px; } .pbnb-s4 .pbnb-knot { left: -49.5px; }
        .pbnb-story-line.is-last { margin: 46px 0 0; font-size: 34px; font-weight: 600; color: var(--goldbig); }
        .pbnb-story-line.is-last .pbnb-knot { left: -32px; top: .34em; width: 16px; height: 16px; border: 0; background: radial-gradient(circle, #FFF3C4 0, #E3B955 45%, rgba(227,185,85,0) 72%); box-shadow: 0 0 22px 6px rgba(236,200,110,.65); }
        .pbnb-js .pbnb-story-line.pbnb-r { transform: translateX(-14px); transition-duration: 1.1s; }
        .pbnb-js .pbnb-story-line.pbnb-r.in { transform: none; }

        /* 5. pull line */
        .pbnb-pull { margin-top: 34px; padding: 26px 8px 0; border-top: 1px solid var(--line); text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-weight: 600; font-size: 27px; line-height: 1.2; color: var(--ink); text-wrap: balance; }
        .pbnb-pull .pbnb-ripple { margin: -39px auto 16px; background: transparent; }

        /* 6. pyramid */
        .pbnb-pyr { display: block; width: 100%; height: auto; margin: 26px 0 18px; color: var(--goldtxt); overflow: visible; }
        .pbnb-pyr-face { stroke: var(--ink); stroke-width: 1.2; stroke-linejoin: round; }
        .pbnb-pyr-inner { fill: none; stroke: var(--ink); stroke-width: .6; opacity: .35; }
        .pbnb-pyr-t4 .pbnb-pyr-face { fill: var(--card); }
        .pbnb-pyr-t3 .pbnb-pyr-face { fill: #FBF1D6; }
        .pbnb-pyr-t2 .pbnb-pyr-face { fill: #F6E3AE; }
        .pbnb-pyr-t1 .pbnb-pyr-face { fill: #EDCE7C; }
        .pbnb-pyr-t0 .pbnb-pyr-face { fill: #E2B955; }
        .pbnb-green .pbnb-pyr-t3 .pbnb-pyr-face { fill: #EEF3DC; }
        .pbnb-green .pbnb-pyr-t2 .pbnb-pyr-face { fill: #EFE6B4; }
        .pbnb-pyr-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 23px; font-weight: 600; fill: #0A1628; letter-spacing: .02em; }
        .pbnb-pyr-n { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 11px; font-weight: 600; fill: var(--goldtxt); }
        .pbnb-pyr-ground { stroke: var(--ink); stroke-width: .8; opacity: .3; stroke-dasharray: 2 5; }
        .pbnb-pyr-tier, .pbnb-pyr-sun { transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
        .pbnb-pyr-sun { transition-delay: 1.35s; transition-duration: 1.2s; }
        .pbnb-js .pbnb-pyr.pbnb-r { opacity: 1; transform: none; }
        .pbnb-js .pbnb-pyr.pbnb-r:not(.in) .pbnb-pyr-tier { opacity: 0; transform: translateY(-22px); }
        .pbnb-js .pbnb-pyr.pbnb-r:not(.in) .pbnb-pyr-sun { opacity: 0; }
        .pbnb-caption { font-size: 15.5px; line-height: 1.6; color: var(--body); text-align: center; text-wrap: balance; }

        /* Maslow, Ikigai, the big quote, pillars, photos */
        .pbnb-mas, .pbnb-iki { display: block; width: 100%; height: auto; margin: 0 0 16px; color: var(--goldtxt); overflow: visible; }
        .pbnb-mas-face { stroke: var(--ink); stroke-width: 1.2; stroke-linejoin: round; }
        .pbnb-mas-t4 .pbnb-mas-face { fill: var(--card); }
        .pbnb-mas-t3 .pbnb-mas-face { fill: #FBF3DC; }
        .pbnb-mas-t2 .pbnb-mas-face { fill: #F6E7BE; }
        .pbnb-mas-t1 .pbnb-mas-face { fill: #F0D898; }
        .pbnb-green .pbnb-mas-t3 .pbnb-mas-face { fill: #E7F2EA; }
        .pbnb-green .pbnb-mas-t2 .pbnb-mas-face { fill: #D0E6DA; }
        .pbnb-green .pbnb-mas-t1 .pbnb-mas-face { fill: #B9D9C9; }
        .pbnb-mas-t0 .pbnb-mas-face { fill: #EBC566; stroke: #A47A1E; filter: drop-shadow(0 0 10px rgba(240,208,120,.95)); }
        .pbnb-mas-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 21px; font-weight: 600; fill: #0A1628; letter-spacing: .02em; }
        .pbnb-mas-lead { fill: none; stroke: var(--goldtxt); stroke-width: 1; }
        .pbnb-mas-name-top { fill: var(--ink); font-style: italic; font-size: 22px; }
        .pbnb-mas-tier, .pbnb-mas-sun, .pbnb-mas-top { transition: opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1); }
        .pbnb-mas-sun { transition-delay: 1.2s; transition-duration: 1.3s; }
        .pbnb-js .pbnb-mas.pbnb-r, .pbnb-js .pbnb-iki.pbnb-r { opacity: 1; transform: none; }
        .pbnb-js .pbnb-mas.pbnb-r:not(.in) .pbnb-mas-tier { opacity: 0; transform: translateY(-22px); }
        .pbnb-js .pbnb-mas.pbnb-r:not(.in) .pbnb-mas-sun, .pbnb-js .pbnb-mas.pbnb-r:not(.in) .pbnb-mas-top { opacity: 0; }
        .pbnb-iki-disc { stroke: var(--ink); stroke-width: 1.1; mix-blend-mode: multiply; }
        .pbnb-iki-dots { fill: none; stroke: var(--ink); stroke-width: .7; stroke-dasharray: 1.5 5; opacity: .45; }
        .pbnb-iki-c0 .pbnb-iki-disc { fill: rgba(196,168,90,.3); }
        .pbnb-iki-c1 .pbnb-iki-disc { fill: rgba(184,92,42,.2); }
        .pbnb-iki-c2 .pbnb-iki-disc { fill: rgba(78,146,128,.24); }
        .pbnb-iki-c3 .pbnb-iki-disc { fill: rgba(40,70,120,.17); }
        .pbnb-iki-c { transition: opacity 1s ease, transform 1.2s cubic-bezier(.2,.8,.2,1); }
        .pbnb-iki-label { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 17px; font-weight: 600; fill: var(--ink); transition: opacity .8s ease; }
        .pbnb-iki-core { transition: opacity 1s ease 1.3s; }
        .pbnb-iki-rays { animation: pbnb-twinkle 4s ease-in-out infinite; color: #A47A1E; }
        .pbnb-iki-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 26px; font-weight: 700; fill: #0A1628; }
        .pbnb-js .pbnb-iki.pbnb-r:not(.in) .pbnb-iki-c { opacity: 0; transform: translate(var(--from)); }
        .pbnb-js .pbnb-iki.pbnb-r:not(.in) .pbnb-iki-label, .pbnb-js .pbnb-iki.pbnb-r:not(.in) .pbnb-iki-core { opacity: 0; }
        .pbnb-bigq { margin: 0; padding: 34px 6px 30px; text-align: center; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .pbnb-bigq svg { display: block; width: 120px; height: 44px; margin: 0 auto 20px; color: var(--amber); }
        .pbnb-bigq blockquote { margin: 0; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; font-size: 35px; line-height: 1.1; letter-spacing: -.01em; color: var(--ink); text-wrap: balance; }
        .pbnb-bigq figcaption { margin-top: 18px; font-size: 12.5px; letter-spacing: .04em; color: var(--muted); }
        .pbnb-aside { font-size: 15px; line-height: 1.6; color: var(--muted); padding-left: 16px; border-left: 2px solid var(--gold); }
        .pbnb-body .pbnb-aside { margin-top: 22px; }
        .pbnb-pillars { display: grid; gap: 12px; }
        .pbnb-pillar { display: flex; align-items: center; gap: 18px; padding: 18px 20px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); box-shadow: inset 0 1px 0 #fff, 0 22px 40px -34px rgba(10,22,40,.5); }
        .pbnb-pillar svg { flex: none; width: 68px; height: 68px; padding: 2px; border-radius: 50%; color: var(--amber); background: radial-gradient(circle, rgba(196,168,90,.22), rgba(196,168,90,0) 72%); }
        .pbnb-pillar h3 { margin: 0 0 2px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 27px; line-height: 1.1; color: var(--ink); }
        .pbnb-pillar p { font-size: 15.5px; line-height: 1.5; }
        .pbnb-photo { position: relative; margin: 0 0 24px; padding: 7px; border-radius: 22px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 30px 56px -38px rgba(10,22,40,.6); }
        .pbnb-photo img { display: block; width: 100%; height: auto; border-radius: 16px; }
        .pbnb-level-img { margin: -8px -8px 16px; border-radius: 12px; overflow: hidden; aspect-ratio: 16 / 10; background: #0A1628; }
        .pbnb-level-img img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.2); }
        .pbnb-video { aspect-ratio: 16 / 9; display: grid; place-items: center; border-radius: 22px; background: var(--card); border: 1px solid var(--gold); box-shadow: 0 0 0 6px rgba(196,168,90,.14), 0 30px 56px -38px rgba(10,22,40,.6); color: var(--goldtxt); }
        .pbnb-video svg { width: 72px; height: 72px; }
        .pbnb-sec-first { padding-top: 46px; }

        /* 7. quiz */
        .pbnb-quiz { position: relative; overflow: hidden; margin-top: 6px; padding: 18px 18px 18px; border-radius: 28px; color: #E9E2CE;
          background: radial-gradient(120% 70% at 50% 0, var(--night2), var(--night) 70%); border: 1px solid rgba(196,168,90,.55);
          box-shadow: 0 0 0 5px rgba(196,168,90,.12), 0 34px 60px -34px rgba(10,22,40,.85); }
        .pbnb-quiz-art { position: absolute; width: 640px; height: 640px; left: 50%; top: 50%; margin: -320px 0 0 -320px; color: #C4A85A; opacity: .13; pointer-events: none; animation: pbnb-breathe 18s ease-in-out infinite; }
        .pbnb-quiz > *:not(.pbnb-quiz-art) { position: relative; }
        .pbnb-hud { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); }
        .pbnb-hud-item { display: flex; flex-direction: column; line-height: 1.1; }
        .pbnb-hud-streak { align-items: flex-end; }
        .pbnb-hud-k { font-size: 10px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: #C4A85A; }
        .pbnb-hud-v { display: inline-flex; align-items: center; gap: 5px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 28px; font-weight: 600; color: #FFF6DC; font-variant-numeric: lining-nums; animation: pbnb-bump .4s ease; }
        .pbnb-hud-v svg { width: 18px; height: 18px; color: #7F8AA0; transition: color .4s ease; }
        .pbnb-hud-streak.is-hot .pbnb-hud-v svg { color: #F3C96B; filter: drop-shadow(0 0 5px rgba(243,201,107,.9)); }
        @keyframes pbnb-bump { 0% { transform: scale(1.35); } 100% { transform: scale(1); } }
        .pbnb-pips { display: flex; gap: 8px; }
        .pbnb-pips span { width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid rgba(233,226,206,.4); transition: all .4s ease; }
        .pbnb-pips .is-now { border-color: #F3C96B; box-shadow: 0 0 0 3px rgba(243,201,107,.22); }
        .pbnb-pips .is-right { border-color: #F3C96B; background: #F3C96B; box-shadow: 0 0 10px rgba(243,201,107,.8); }
        .pbnb-pips .is-wrong { border-color: #D98A5E; background: transparent; position: relative; }
        .pbnb-pips .is-wrong::after { content: ''; position: absolute; left: 2px; right: 2px; top: 50%; height: 1.5px; margin-top: -.75px; background: #D98A5E; transform: rotate(-45deg); }
        .pbnb-q { padding-top: 22px; animation: pbnb-rise .5s ease both; }
        .pbnb-q-k { font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #C4A85A; text-align: center; }
        .pbnb-q-text { margin-top: 10px; min-height: 96px; display: flex; align-items: center; justify-content: center; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 25px; line-height: 1.2; color: #FFF8E4; text-wrap: balance; }
        .pbnb-bubbles { display: grid; gap: 13px; margin-top: 20px; }
        .pbnb-bubble { position: relative; display: flex; align-items: center; gap: 14px; width: 100%; min-height: 60px; padding: 8px 20px 8px 8px; border-radius: 999px; font: inherit; font-size: 16.5px; line-height: 1.25; text-align: left; color: #FFF8E4; cursor: pointer;
          background: radial-gradient(120% 160% at 18% 0, rgba(255,255,255,.2), rgba(255,255,255,.05) 55%, rgba(255,255,255,.09)); border: 1px solid rgba(255,246,220,.38);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.3), inset 0 -8px 18px -12px rgba(255,236,180,.5), 0 10px 22px -14px rgba(0,0,0,.8);
          animation: pbnb-float 5.2s ease-in-out infinite; transition: background .4s ease, border-color .4s ease, opacity .5s ease, color .4s ease, box-shadow .4s ease; -webkit-tap-highlight-color: transparent; }
        .pbnb-bubble:nth-child(odd) { margin-right: 14px; } .pbnb-bubble:nth-child(even) { margin-left: 14px; }
        @keyframes pbnb-float { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-5px) scale(1.012); } }
        .pbnb-bubble:not(:disabled):hover { border-color: #F3C96B; box-shadow: inset 0 1px 0 rgba(255,255,255,.4), 0 0 0 4px rgba(243,201,107,.16), 0 10px 22px -14px rgba(0,0,0,.8); }
        .pbnb-bubble:not(:disabled):active { transform: scale(.97); animation: none; }
        .pbnb-bubble-l { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 22px; font-weight: 600; color: #0A1628; background: radial-gradient(circle at 34% 28%, #FFF4CC, #E1BB5C 72%); box-shadow: 0 0 0 0 rgba(243,201,107,.6); animation: pbnb-ring 2.6s ease-out infinite; animation-delay: inherit; }
        @keyframes pbnb-ring { 0% { box-shadow: 0 0 0 0 rgba(243,201,107,.55); } 70%, 100% { box-shadow: 0 0 0 11px rgba(243,201,107,0); } }
        .pbnb-bubbles.is-answered .pbnb-bubble { animation: none; cursor: default; }
        .pbnb-bubbles.is-answered .pbnb-bubble-l { animation: none; }
        .pbnb-bubble.is-gold { color: #0A1628; font-weight: 600; border-color: #FFF1BE; background: linear-gradient(180deg, #FBE7A6, #DDB552); box-shadow: 0 0 0 4px rgba(243,201,107,.3), 0 0 44px rgba(243,201,107,.75); animation: pbnb-burst .6s cubic-bezier(.3,1.5,.5,1) both; }
        .pbnb-bubble.is-gold .pbnb-bubble-l { background: #0A1628; color: #F6DE98; }
        .pbnb-bubbles.is-answered .pbnb-bubble.is-gold { animation: pbnb-burst .6s cubic-bezier(.3,1.5,.5,1) both; }
        @keyframes pbnb-burst { 0% { transform: scale(1); } 30% { transform: scale(1.09); } 55% { transform: scale(.97); } 100% { transform: scale(1); } }
        .pbnb-bubble.is-reveal { border-color: #F3C96B; color: #FFF1BE; box-shadow: 0 0 0 3px rgba(243,201,107,.3), 0 0 30px rgba(243,201,107,.55); }
        .pbnb-bubbles.is-answered .pbnb-bubble.is-reveal { animation: pbnb-glow 1.4s ease-in-out 2; }
        @keyframes pbnb-glow { 0%, 100% { box-shadow: 0 0 0 3px rgba(243,201,107,.3), 0 0 22px rgba(243,201,107,.4); } 50% { box-shadow: 0 0 0 6px rgba(243,201,107,.4), 0 0 46px rgba(243,201,107,.85); } }
        .pbnb-bubble.is-wrong { border-color: #D98A5E; color: #F1C3A6; background: rgba(184,92,42,.2); }
        .pbnb-bubble.is-wrong .pbnb-bubble-l { background: #D98A5E; }
        .pbnb-bubbles.is-answered .pbnb-bubble.is-wrong { animation: pbnb-shake .5s ease both; }
        .pbnb-bubble.is-flat { opacity: .38; }
        .pbnb-bubbles.is-answered .pbnb-bubble.is-flat { animation: pbnb-deflate .5s ease both; }
        @keyframes pbnb-deflate { to { transform: scale(.94); } }
        .pbnb-pop { position: absolute; inset: -2px; border-radius: 999px; border: 2px solid #FFF1BE; pointer-events: none; animation: pbnb-pop .65s ease-out both; }
        @keyframes pbnb-pop { 0% { transform: scale(.96); opacity: 1; } 100% { transform: scale(1.16, 1.6); opacity: 0; } }
        .pbnb-spray { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; }
        .pbnb-spray i { position: absolute; left: 0; top: 0; border-radius: 50%; background: #FFE9A8; box-shadow: 0 0 8px #F3C96B; animation: pbnb-spray .9s cubic-bezier(.1,.7,.3,1) both; }
        .pbnb-spray i:nth-child(3n) { background: #F3C96B; } .pbnb-spray i:nth-child(4n) { background: #E58C4E; }
        @keyframes pbnb-spray { 0% { transform: translate(0,0) scale(.4); opacity: 1; } 70% { opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(1); opacity: 0; } }
        .pbnb-q-after { min-height: 150px; padding-top: 20px; text-align: center; }
        .pbnb-q-idle { font-size: 13.5px; letter-spacing: .04em; color: #9AA3B2; }
        .pbnb-q-verdict { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 22px; color: #F3C96B; animation: pbnb-rise .4s ease both; }
        .pbnb-q-note { margin: 6px 0 18px; font-size: 15.5px; line-height: 1.55; color: #DAD6C8; text-wrap: balance; animation: pbnb-rise .5s ease .08s both; }
        .pbnb-q-after .pbnb-btn { animation: pbnb-rise .5s ease .16s both; }
        .pbnb-result { padding: 22px 0 4px; text-align: center; animation: pbnb-rise .6s ease both; }
        .pbnb-result-medal { position: relative; width: 168px; height: 168px; margin: 0 auto 14px; display: grid; place-items: center; }
        .pbnb-result-medal svg { position: absolute; inset: 0; width: 100%; height: 100%; color: #F3C96B; opacity: .9; animation: pbnb-turn 90s linear infinite; }
        .pbnb-result-medal span { position: relative; width: 74px; height: 74px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle at 35% 30%, #FFF4CC, #DDB552 75%); color: #0A1628; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 36px; font-weight: 600; line-height: .8; font-variant-numeric: lining-nums; box-shadow: 0 0 40px rgba(243,201,107,.7); }
        .pbnb-result-medal small { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: .08em; margin-top: 5px; }
        .pbnb-result-rank { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 50px; font-weight: 600; line-height: 1; color: #FFF1BE; margin-top: 6px; text-shadow: 0 0 30px rgba(243,201,107,.55); }
        .pbnb-result-line { margin-top: 8px; font-size: 14.5px; color: #C9C5B6; }
        .pbnb-result-copy { margin: 18px 0 22px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 22px; line-height: 1.28; color: #FFF8E4; text-wrap: balance; }
        .pbnb-quiz .pbsb-soon { color: #C9C5B6; }
        .pbnb-quiz-foot { margin-top: 16px; text-align: center; font-size: 12.5px; color: #9AA3B2; }

        /* 9. plate */
        .pbnb-plate { position: relative; padding: 34px 26px 30px; border-radius: 4px; background: var(--card); border: 1px solid var(--line); text-align: center; box-shadow: 0 30px 60px -44px rgba(10,22,40,.5); }
        .pbnb-plate::before { content: ''; position: absolute; inset: 7px; border: 1px solid var(--gold); opacity: .55; pointer-events: none; }
        .pbnb-plate .pbnb-h2 { font-size: 31px; }
        .pbnb-plate p { text-wrap: pretty; }

        /* 10 and 11 */
        .pbnb-ask { padding: 20px 22px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); border-left: 3px solid var(--amber); }
        .pbnb-ask-q { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 24px; color: var(--ink); margin-bottom: 4px; }
        .pbnb-ask strong { color: var(--ink); }
        .pbnb-take { list-style: none; margin: 0; padding: 0; }
        .pbnb-take li { display: flex; align-items: center; gap: 14px; padding: 15px 0; border-bottom: 1px solid var(--line); font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 22px; line-height: 1.2; color: var(--ink); }
        .pbnb-take li:first-child { border-top: 1px solid var(--line); }
        .pbnb-tick { flex: none; width: 26px; height: 26px; color: var(--amber); }

        /* 12. placeholders */
        .pbnb-ph { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; min-height: 150px; padding: 34px 22px 26px; border: 1.5px dashed var(--goldtxt); border-radius: 18px; background: rgba(255,255,255,.4); text-align: center; font-size: 15px; color: var(--muted); }
        .pbnb-ph-video { aspect-ratio: 16 / 9; }
        .pbnb-ph svg { width: 60px; height: 60px; color: var(--goldtxt); }
        .pbnb-ph-tag { position: absolute; top: -10px; left: 18px; padding: 1px 10px; border-radius: 999px; background: var(--goldtxt); color: #FFFDF6; font-size: 10.5px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }

        /* 12. plans: the live page's tier cards, light */
        .pbnb-tiers { display: grid; grid-template-columns: 1fr; gap: 18px; }
        .pbnb-tier { position: relative; overflow: hidden; padding: 28px 24px 22px; border-radius: 14px; border: 1px solid rgba(196,168,90,.5); background: linear-gradient(145deg, #FFFEFA 0%, var(--card) 60%, rgba(196,168,90,.08) 100%); box-shadow: inset 0 1px 0 #fff, 0 26px 50px -38px rgba(10,22,40,.5); transition: transform .3s ease, border-color .3s ease; }
        .pbnb-tier::before { content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%; background: linear-gradient(120deg, transparent, rgba(255,236,190,.6), transparent); transform: skewX(-20deg); transition: left .6s ease; pointer-events: none; }
        .pbnb-tier:hover::before { left: 130%; }
        .pbnb-tier:hover { transform: translateY(-3px); border-color: var(--gold); }
        .pbnb-tier-featured { border-color: var(--gold); background: linear-gradient(145deg, #FFF9E6 0%, #FFF3D2 55%, #FBE7B4 100%); box-shadow: inset 0 1px 0 #fff, 0 0 0 4px rgba(196,168,90,.16), 0 30px 56px -36px rgba(164,122,30,.7); }
        .pbnb-green .pbnb-tier-featured { background: linear-gradient(145deg, #FCFBEA 0%, #F6F0CF 55%, #EFE3AC 100%); }
        .pbnb-tier-art { position: absolute; width: 300px; height: 300px; right: -120px; top: -130px; color: #B08E3A; opacity: .4; animation: pbnb-turn 200s linear infinite; pointer-events: none; }
        .pbnb-tier-name { position: relative; margin: 0; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 38px; line-height: 1; color: var(--ink); }
        .pbnb-tier-note { position: relative; margin-top: 8px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 21px; color: var(--goldtxt); }
        .pbnb-tier-list { position: relative; list-style: none; margin: 14px 0 0; padding: 0; }
        .pbnb-tier-list li { padding: 8px 0; font-size: 15px; line-height: 1.35; color: var(--body); border-bottom: 1px solid var(--line); }
        .pbnb-tier-list li:last-child { border-bottom: 0; }
        .pbnb-price { margin-top: 26px; text-align: center; }
        .pbnb-price p { font-size: 16.5px; text-wrap: pretty; }
        .pbnb-price .pbnb-price-fund { margin-top: 20px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 22px; line-height: 1.3; color: var(--ink); text-wrap: balance; }
        .pbnb-mini { display: flex; justify-content: center; gap: 10px; margin-top: 18px; }
        .pbnb .pbnb-mini-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 46px; padding: 8px 20px; border-radius: 999px; border: 1px solid var(--ink); background: var(--card); color: var(--ink); font-size: 14.5px; font-weight: 600; text-decoration: none; transition: background .2s ease, color .2s ease, transform .2s ease; }
        .pbnb .pbnb-mini-btn:hover { background: var(--ink); color: #FFFDF6; transform: translateY(-2px); }
        .pbnb-mini-btn svg { width: 18px; height: 18px; flex: none; }
        .pbnb-manual { margin-top: 26px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 21px; line-height: 1.3; color: var(--ink); text-wrap: balance; }

        /* 14. faq */
        .pbnb-faq { border-top: 1px solid var(--line); }
        .pbnb-faq-item { border-bottom: 1px solid var(--line); }
        .pbnb-faq-q { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; padding: 19px 2px; background: none; border: 0; cursor: pointer; text-align: left; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 24px; font-weight: 500; line-height: 1.15; color: var(--ink); }
        .pbnb-faq-q svg { flex: none; width: 30px; height: 30px; padding: 6px; border-radius: 50%; border: 1px solid var(--gold); color: var(--goldtxt); transition: transform .4s ease, background .4s ease; }
        .pbnb-faq-v { transition: opacity .3s ease; }
        .pbnb-faq-item.is-open .pbnb-faq-q svg { transform: rotate(180deg); background: rgba(196,168,90,.22); }
        .pbnb-faq-item.is-open .pbnb-faq-v { opacity: 0; }
        .pbnb-faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s ease; }
        .pbnb-faq-a > div { overflow: hidden; }
        .pbnb-faq-a p { padding: 0 44px 20px 2px; font-size: 16.5px; }
        .pbnb-faq-item.is-open .pbnb-faq-a { grid-template-rows: 1fr; }

        /* 15. final */
        .pbnb-final { padding: 100px 0 70px; text-align: center; }
        .pbnb-final-lh { display: block; width: 92px; height: 136px; margin: 0 auto 18px; overflow: visible; filter: drop-shadow(0 0 26px rgba(244,208,112,.75)); }
        .pbnb-final-h { font-size: 44px; line-height: 1.04; }
        .pbnb-final .pbnb-stores { margin-top: 30px; }

        /* 16. references */
        .pbnb-refs { position: relative; z-index: 2; padding: 34px 0 30px; border-top: 1px solid var(--line); }
        .pbnb-refs p { font-size: 12.5px; line-height: 1.55; color: var(--muted); padding-left: 2em; text-indent: -2em; margin-bottom: 8px; overflow-wrap: anywhere; }
        .pbnb-refs p.pbnb-label { padding-left: 0; text-indent: 0; font-size: 11px; color: var(--goldtxt); margin-bottom: 14px; }
        .pbnb-refs p.pbnb-refs-note { padding-left: 0; text-indent: 0; margin-top: 14px; }
        .pbnb-refs a { color: inherit; }
        .pbnb-dusk { height: 260px; background: linear-gradient(180deg, rgba(10,22,40,0) 0, var(--dusk1) 26%, var(--dusk2) 52%, var(--dusk3) 76%, #0A1628 100%); }

        @media (min-width: 760px) {
          .pbnb { font-size: 18px; }
          .pbnb-sec { padding-top: 104px; }
          .pbnb-sec-tight { padding-top: 60px; }
          .pbnb-h1 { font-size: 54px; }
          .pbnb-h2 { font-size: 40px; }
          .pbnb-final-h { font-size: 54px; }
          .pbnb-sky { height: 620px; }
          .pbnb-hero-img { height: 520px; background-position: 50% 42%; -webkit-mask-image: var(--fy), var(--fx); mask-image: var(--fy), var(--fx); -webkit-mask-composite: source-in; mask-composite: intersect; }
          .pbnb-hero-rings { width: 900px; height: 900px; left: calc(31% - 450px); top: -150px; }
          .pbnb-hero-col { padding-top: 440px; text-align: center; }
          .pbnb-privacy { text-align: left; }
          .pbnb-tiers { grid-template-columns: 1fr 1fr; }
          .pbnb-bigq blockquote { font-size: 42px; }
          .pbnb-m-a { width: 820px; height: 820px; margin-left: -410px; top: -110px; }
          .pbnb-m-b { right: 50%; margin-right: -640px; width: 640px; height: 640px; }
          .pbnb-m-c { left: 50%; margin-left: -700px; width: 720px; height: 720px; top: -20px; }
          .pbnb-m-d { right: 50%; margin-right: -620px; width: 600px; height: 600px; }
          .pbnb-m-e { left: 50%; margin-left: -660px; width: 640px; height: 640px; top: -40px; }
          .pbnb-m-f { width: 860px; height: 860px; margin-left: -430px; top: -90px; }
          .pbnb-m-n { width: 860px; height: 860px; margin-left: -430px; top: 40px; }
          .pbnb-m-g { right: 50%; margin-right: -640px; width: 620px; height: 620px; }
          .pbnb-m-h { left: 50%; margin-left: -650px; width: 620px; height: 620px; }
          .pbnb-m-i { right: 50%; margin-right: -640px; width: 620px; height: 620px; }
          .pbnb-m-j { left: 50%; margin-left: -680px; width: 660px; height: 660px; }
          .pbnb-m-k { right: 50%; margin-right: -660px; width: 660px; height: 660px; }
          .pbnb-m-l { width: 900px; height: 900px; margin-left: -450px; top: -150px; }
          .pbnb-story-line { font-size: 30px; }
          .pbnb-story-line.is-last { font-size: 40px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pbnb *, .pbnb *::before, .pbnb *::after { animation: none !important; transition: none !important; }
          .pbnb-js .pbnb-r, .pbnb-js .pbnb-story-line.pbnb-r { opacity: 1; transform: none; }
          .pbnb-js .pbnb-r:not(.in) [class] { opacity: 1; transform: none; }
        }
      `}</style>
    </div>
  );
};

export default PBNewB;
