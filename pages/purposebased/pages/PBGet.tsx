import React, { useEffect, useMemo, useRef, useState } from 'react';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';
import { deviceOs, readSrc, trackEvent } from '../../../config/storeLinks';
import { tr, LANG, HTML_LANG } from '../../../config/lang';
import { trx, brand } from '../../../config/brand';

// One real screen from the app, shown on the short page (?v=short) only.
// Store screenshot 02 (store-v18, ci-screens branch of purposebased-swift): the Careers screen.
// Empty hides the section.
const APP_SCREEN_SRC = '/images/purposebased/app-screen-careers.webp';
const APP_SCREEN_ALT = tr("The Careers screen in the PurposeBased app, with your paths, fit percentages and the careers best for you");
const APP_SCREEN_CAPTION = tr("Inside the app: every career with how well it fits you, the pay and a normal day.");

// /purposebased/get: the one page every ad, QR code and printed card lands on.
// Campaigns arrive as ?src=<campaign>; the store buttons carry it into the stores' own
// attribution (config/storeLinks.ts). Light ivory paper, navy ink, warm gold. The dark
// nav above dawns into the page through the hero image. No tracking scripts, no video.

// TODO(Lui): prices being fine-tuned

// ---------- small geometry helpers ----------

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (v: number) => Math.round(v * 100) / 100;
const polar = (r: number, deg: number): [number, number] => {
  const a = (deg - 90) * (Math.PI / 180);
  return [f(r * Math.cos(a)), f(r * Math.sin(a))];
};
const lens = (r1: number, r2: number, w: number) =>
  `M0,${-r1} Q${w},${-(r1 + r2) / 2} 0,${-r2} Q${-w},${-(r1 + r2) / 2} 0,${-r1}Z`;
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

// ---------- fine pen-and-ink mandalas ----------
// Each one is a stack of concentric bands, every band a different motif (veined petals,
// scallops, dot rows, fans, feathers, guilloche waves, swirling blades). Everything is
// drawn with loops into three long path strings (hair, fine, line), built once in the
// browser and shared through <use>, so the HTML stays small.

const D2R = Math.PI / 180;
const n1 = (v: number) => Math.round(v * 10) / 10;
// A point at radius r and angle deg (0 is up), pushed s sideways along the tangent.
const xy = (r: number, deg: number, s = 0): [number, number] => {
  const a = (deg - 90) * D2R;
  const c = Math.cos(a);
  const si = Math.sin(a);
  return [n1(r * c - s * si), n1(r * si + s * c)];
};
const P = (r: number, deg: number, s = 0) => xy(r, deg, s).join(',');

type Weight = 0 | 1 | 2;
type Strokes = [string, string, string];

const pen = () => {
  const L: [string[], string[], string[]] = [[], [], []];
  const each = (n: number, off: number, w: Weight, fn: (deg: number, step: number) => string) => {
    const step = 360 / n;
    for (let i = 0; i < n; i += 1) L[w].push(fn(step * i + off, step));
  };
  const petalD = (ra: number, rb: number, hw: number, d: number) => {
    const h = rb - ra;
    return `M${P(ra, d)}C${P(ra + h * 0.3, d, hw)} ${P(ra + h * 0.72, d, hw * 0.9)} ${P(rb, d)}C${P(ra + h * 0.72, d, -hw * 0.9)} ${P(ra + h * 0.3, d, -hw)} ${P(ra, d)}`;
  };
  const api = {
    ring(r: number, w: Weight = 1) {
      L[w].push(`M${r},0A${r},${r} 0 1,0 ${-r},0A${r},${r} 0 1,0 ${r},0`);
      return api;
    },
    rings(rs: number[], w: Weight = 1) {
      rs.forEach((r) => api.ring(r, w));
      return api;
    },
    dots(r: number, n: number, s: number, off = 0, w: Weight = 1) {
      each(n, off, w, (d) => {
        const [x, y] = xy(r, d);
        return `M${n1(x - s)},${y}a${s},${s} 0 1,0 ${n1(s * 2)},0a${s},${s} 0 1,0 ${n1(-s * 2)},0`;
      });
      return api;
    },
    ticks(ra: number, rb: number, n: number, off = 0, w: Weight = 0) {
      each(n, off, w, (d) => `M${P(ra, d)}L${P(rb, d)}`);
      return api;
    },
    // Petals with nested echo lines and fine hatching either side of a centre vein.
    petals(ra: number, rb: number, n: number, hw: number, o: { off?: number; w?: Weight; echo?: number; veins?: number } = {}) {
      const { off = 0, w = 1, echo = 0, veins = 0 } = o;
      const h = rb - ra;
      each(n, off, w, (d) => petalD(ra, rb, hw, d));
      for (let e = 1; e <= echo; e += 1) {
        const k = 1 - (e / (echo + 1)) * 0.78;
        each(n, off, 0, (d) => petalD(ra + h * 0.09 * e, rb - h * 0.15 * e, hw * k, d));
      }
      if (veins > 0) {
        each(n, off, 0, (d) => {
          let s = `M${P(ra + h * 0.08, d)}L${P(rb - h * 0.1, d)}`;
          for (let j = 1; j <= veins; j += 1) {
            const t = j / (veins + 1);
            const rr = ra + h * (0.14 + 0.62 * t);
            const reach = hw * 0.66 * Math.sin(Math.PI * (0.16 + 0.76 * t));
            s += `M${P(rr, d)}L${P(rr + h * 0.11, d, reach)}M${P(rr, d)}L${P(rr + h * 0.11, d, -reach)}`;
          }
          return s;
        });
      }
      return api;
    },
    scallops(r: number, n: number, bulge: number, off = 0, w: Weight = 1) {
      each(n, off, w, (d, step) => `M${P(r, d)}Q${P(r + bulge, d + step / 2)} ${P(r, d + step)}`);
      return api;
    },
    // Rows of staggered scallops, like fish scales.
    scales(ra: number, rb: number, rows: number, n: number, w: Weight = 0) {
      const dr = (rb - ra) / rows;
      for (let k = 0; k < rows; k += 1) api.scallops(ra + dr * k, n, dr * 1.7, k % 2 ? 180 / n : 0, w);
      return api;
    },
    // Shell fans: fine lines opening from a point to an arc.
    fans(ra: number, rb: number, n: number, lines: number, off = 0) {
      each(n, off, 0, (d, step) => {
        const half = step * 0.46;
        let s = '';
        for (let j = 1; j < lines - 1; j += 1) {
          const t = j / (lines - 1);
          s += `M${P(ra, d)}L${P(rb + (rb - ra) * 0.16 * Math.sin(Math.PI * t), d - half + 2 * half * t)}`;
        }
        return s;
      });
      each(n, off, 1, (d, step) => `M${P(rb - (rb - ra) * 0.12, d - step * 0.5)}Q${P(rb + (rb - ra) * 0.42, d)} ${P(rb - (rb - ra) * 0.12, d + step * 0.5)}`);
      return api;
    },
    // Feathers: a spine with barbs that swell and taper.
    feathers(ra: number, rb: number, n: number, barbs: number, hw: number, off = 0) {
      const h = rb - ra;
      each(n, off, 0, (d) => {
        let s = `M${P(ra, d)}L${P(rb, d)}`;
        for (let j = 1; j <= barbs; j += 1) {
          const t = j / (barbs + 1);
          const rr = ra + h * t;
          const len = hw * Math.pow(Math.sin(Math.PI * t), 0.7);
          s += `M${P(rr, d)}L${P(rr + h * 0.1, d, len)}M${P(rr, d)}L${P(rr + h * 0.1, d, -len)}`;
        }
        return s;
      });
      return api;
    },
    // A closed wavy ring, the guilloche line of banknotes.
    wave(R: number, amp: number, n: number, phase = 0, w: Weight = 0) {
      const steps = n * 8;
      let s = '';
      for (let i = 0; i <= steps; i += 1) {
        const t = (i / steps) * 360;
        s += `${i ? 'L' : 'M'}${P(R + amp * Math.sin((t * n + phase) * D2R), t)}`;
      }
      L[w].push(s);
      return api;
    },
    braid(R: number, amp: number, n: number) {
      return api.wave(R, amp, n, 0).wave(R, amp, n, 180).wave(R, amp * 0.5, n, 90).wave(R, amp * 0.5, n, 270);
    },
    // Curved blades that swirl around a ring.
    swirl(ra: number, rb: number, n: number, twist: number, off = 0, w: Weight = 1) {
      const h = rb - ra;
      each(n, off, w, (d) => `M${P(ra, d)}Q${P(ra + h * 0.62, d + twist * 0.08)} ${P(rb, d + twist)}Q${P(ra + h * 0.34, d + twist * 0.78)} ${P(ra, d)}`);
      each(n, off, 0, (d) => `M${P(ra + h * 0.1, d + twist * 0.08)}Q${P(ra + h * 0.5, d + twist * 0.4)} ${P(rb - h * 0.12, d + twist * 0.94)}`);
      return api;
    },
    done(): Strokes {
      return [L[0].join(''), L[1].join(''), L[2].join('')];
    },
  };
  return api;
};

type MandalaId = 'a' | 'b' | 'c' | 'd' | 'e';
const MANDALA_IDS: MandalaId[] = ['a', 'b', 'c', 'd', 'e'];

const buildMandalas = (): Record<MandalaId, Strokes> => ({
  // a. Lotus: swirling heart, veined petals, shell fans, feather rim.
  a: pen()
    .rings([5, 14], 2).dots(9.5, 8, 0.9)
    .swirl(14, 47, 12, 52)
    .rings([49, 54], 1).dots(51.5, 48, 0.6, 0, 0)
    .petals(54, 98, 16, 9.5, { echo: 2, veins: 4 })
    .dots(88, 16, 1, 11.25)
    .rings([100], 2).scales(100, 119, 3, 48).rings([122, 125], 1)
    .fans(125, 160, 24, 7)
    .rings([162], 1).braid(172, 6, 32).rings([182], 2)
    .petals(182, 226, 16, 11, { off: 11.25, echo: 1, w: 0 })
    .petals(182, 238, 16, 20, { echo: 2, veins: 6 })
    .rings([240, 247], 1).dots(243.5, 120, 0.8, 0, 0)
    .feathers(247, 276, 48, 5, 5.5)
    .rings([278], 2).scallops(278, 48, 11).scallops(278, 48, 6, 0, 0)
    .dots(291, 48, 1.1, 3.75)
    .done(),
  // b. Guilloche: braided bands around a small rosette, swirling blades, fine rim petals.
  b: pen()
    .rings([4, 9], 2).petals(9, 40, 12, 6.5, { echo: 1, veins: 2 })
    .rings([42, 50], 1).ticks(42, 50, 72)
    .braid(70, 14, 12).dots(70, 12, 1.2, 15)
    .rings([90, 99], 1).dots(94.5, 60, 0.8, 0, 0)
    .swirl(99, 150, 24, 30)
    .rings([152, 156], 2).scales(156, 178, 3, 60)
    .rings([182], 1).fans(182, 220, 24, 8)
    .dots(204, 24, 1, 7.5)
    .rings([222], 2).braid(236, 9, 36).rings([250], 1)
    .petals(250, 284, 48, 6, { echo: 1 })
    .rings([287], 1).dots(292.5, 144, 0.7, 0, 0)
    .done(),
  // c. Feather wheel: a slow whirl at the centre, long feathers, nested petals.
  c: pen()
    .rings([4, 10], 2).swirl(10, 60, 10, 74)
    .rings([62, 70], 1).dots(66, 40, 0.8, 0, 0)
    .feathers(70, 128, 20, 9, 8.5).petals(70, 130, 20, 9.5, { w: 1 })
    .rings([132, 136, 146], 1).ticks(136, 146, 120)
    .petals(146, 198, 20, 17, { echo: 3 }).dots(160, 20, 1.1, 9)
    .petals(146, 180, 20, 6, { off: 9, w: 0, veins: 3 })
    .rings([200], 2).scales(200, 222, 3, 60).rings([226], 1)
    .fans(226, 262, 30, 6)
    .rings([264], 1).braid(276, 7, 40).rings([288], 2)
    .dots(294, 120, 0.7, 0, 0)
    .done(),
  // d. Shell rose: round petals, shell fans, a ring of blades, veined petals, scaled rim.
  d: pen()
    .rings([4], 2).petals(5, 36, 8, 8.5, { echo: 1, veins: 2 }).dots(24, 8, 0.9, 22.5)
    .rings([38, 44], 1).ticks(38, 44, 64)
    .fans(44, 84, 16, 8)
    .rings([86], 2).swirl(86, 134, 32, -26)
    .rings([136, 140], 1).dots(138, 96, 0.5, 0, 0)
    .petals(140, 178, 16, 8, { off: 11.25, w: 0, veins: 3 })
    .petals(140, 190, 16, 17.5, { echo: 2, veins: 5 })
    .rings([192], 1).braid(201, 6, 48).rings([210], 2)
    .feathers(210, 250, 32, 7, 9)
    .rings([252, 262], 1).dots(257, 96, 0.9)
    .scales(262, 284, 3, 72).scallops(284, 72, 10, 2.5, 1)
    .done(),
  // e. Still water: widening rings with dot rows and one braid. The quiet one.
  e: pen()
    .rings([6, 16], 2).petals(16, 44, 16, 4.5, { echo: 1 })
    .rings([46, 60, 84, 118, 122, 166, 232, 236], 1)
    .ticks(46, 60, 64).dots(72, 32, 1).braid(101, 9, 24)
    .dots(144, 72, 1).scallops(166, 36, 12).scallops(166, 36, 7, 0, 0)
    .dots(200, 96, 1.1).ticks(236, 250, 180).rings([250], 0)
    .braid(270, 8, 40).rings([286], 1).dots(293, 120, 0.9)
    .done(),
});

const MandalaDefs: React.FC = () => {
  // Built during the first render (not in an effect) so the browser's first render equals the
  // prerendered HTML. Building it in an effect left <defs> empty at hydration, React found a
  // mismatch (error 418), threw the whole prerendered page away and rebuilt it on every visit,
  // which showed a blank screen for seconds on slow phones.
  const art = useMemo<Record<MandalaId, Strokes>>(() => buildMandalas(), []);
  return (
    <svg className="pbg-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {art && MANDALA_IDS.map((id) => (
          <g key={id} id={`pbg-md-${id}`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d={art[id][0]} className="pbg-mw1" />
            <path d={art[id][1]} className="pbg-mw2" />
            <path d={art[id][2]} className="pbg-mw3" />
          </g>
        ))}
      </defs>
    </svg>
  );
};

const Mandala: React.FC<{ id: MandalaId; className?: string }> = ({ id, className }) => (
  <svg viewBox="-300 -300 600 600" className={className} aria-hidden="true" focusable="false">
    <use href={`#pbg-md-${id}`} />
  </svg>
);

// A mandala placed behind a section. The outer box drifts with the scroll (parallax);
// the drawing inside turns slowly.
const Bg: React.FC<{ id: MandalaId; cls: string; speed?: number; motion?: 'turn' | 'back' }> = ({ id, cls, speed = 0.06, motion = 'turn' }) => (
  <div className={`pbg-m ${cls}`} data-speed={speed} aria-hidden="true">
    <Mandala id={id} className={`pbg-m-${motion}`} />
  </div>
);

// The small burst used as the quiz medal (bolder, so it reads at a small size).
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

// ---------- content ----------

const LEVELS = [
  { name: tr("Know thyself"), img: '/images/how-it-works/step-1-realization.webp', body: tr("Short reading questions build a picture of your talents, your values and what drives you."), reward: tr("your reading"), x: 118, y: 234.2, lx: 148, ly: 9, la: 'start' as const },
  { name: tr("Explore paths"), img: '/images/how-it-works/step-2-search.webp', body: tr("Browse careers, react to each one and see how well it fits."), reward: tr("your shortlist"), x: 286, y: 193, lx: 254, ly: 0, la: 'end' as const },
  { name: tr("Walk the path"), img: '/images/how-it-works/step-4-conquest.webp', body: tr("Missions turn a direction into a small real-world test, so you try it before you commit."), reward: tr("your first mission"), x: 112, y: 145.9, lx: 144, ly: 0, la: 'start' as const },
  { name: tr("Follow your purpose"), img: '/images/how-it-works/step-3-discovery.webp', body: tr("Path stages, an action plan and a weekly review keep you moving."), reward: tr("your action plan"), x: 278, y: 101.8, lx: 246, ly: 0, la: 'end' as const },
  { name: tr("Build a legacy"), img: '/images/how-it-works/step-5-tend.webp', body: tr("Work done with excellence outlives the person who did it."), reward: tr("your legacy"), x: 252, y: 61.4, lx: 152, ly: 0, la: 'end' as const },
];
const SEGS = [
  'M66,271.6C66,257.2 88,242.9 118,234.2',
  'M118,234.2C150,211.2 256,223.6 286,193',
  'M286,193C312,167 170,169 112,145.9',
  'M112,145.9C58,124.8 232,125.8 278,101.8',
  'M278,101.8C306,84.4 286,71 252,61.4',
];
const COAST = 'M400,280.8C372,263 394,242.9 364,227.5C338,214 356,197.8 340,185.2C322,170.9 374,161.2 368,144C362,128.6 332,125.8 332,111.4C332,96 374,85.4 358,68.2C346,53.8 330,41.2 290,34.6C250,27.8 210,22 170,26C130,29.8 120,39.4 84,42.2C50,45.2 30,38.4 0,41.2';

type Q = { q: string; options: string[]; answer: number; note: string };
const QUIZ: Q[] = [
  {
    q: tr("Two words were carved at the entrance of the temple of Apollo at Delphi. Which ones?"),
    options: [tr("Seize the day"), tr("Know thyself"), tr("Fortune favours the bold"), tr("Remember death")],
    answer: 1,
    note: tr("Know thyself. For more than two thousand years, the first instruction for a good life has been the same one."),
  },
  {
    q: tr("Who wrote: “He who has a why to live for can bear almost any how”?"),
    options: [tr("Seneca"), tr("Viktor Frankl"), tr("Nietzsche"), tr("Marcus Aurelius")],
    answer: 2,
    note: tr("Nietzsche wrote it. Viktor Frankl made it famous, after seeing who held on in the camps: the people with a reason."),
  },
  {
    q: tr("Finish the line: “The two most important days in your life are the day you’re born and...”"),
    options: [tr("the day you fall in love"), tr("the day you find out why"), tr("the day you leave home"), tr("the day you retire")],
    answer: 1,
    note: tr("The day you find out why. Usually credited to Mark Twain. PurposeBased is built for the second day."),
  },
  {
    q: tr("“We are what we repeatedly do. Excellence, then, is not an act, but a habit.” Who wrote it?"),
    options: [tr("Aristotle"), tr("Will Durant"), tr("Benjamin Franklin"), tr("Confucius")],
    answer: 1,
    note: tr("Will Durant, summing up Aristotle. Excellence is built one day at a time, which is why the app works in small steps."),
  },
  {
    q: tr("And one of ours. Finish the line: “It’s people in the right line of work who change the world...”"),
    options: [tr("so work harder"), tr("the world needs you to find yours"), tr("and the rest follow"), tr("one job at a time")],
    answer: 1,
    note: tr("The world needs you to find yours. That line is why PurposeBased exists."),
  },
];
const FAQ: { q: string; a: React.ReactNode; open?: boolean }[] = [
  { q: tr("Is it free?"), a: tr("Mostly, yes. The free plan has more than enough to help you find your purpose. Blissed, the paid plan, adds premium features if you want to dive deeper, and it supports the work we do at HumanBased. You’ll see its price in the store, in your currency. It’s lower in countries with smaller economies, because we think that’s fairer. Students, seniors and unemployed people get 50% off: email us proof of your status and we’ll send you a code.") },
  { q: tr("Do I need an account?"), a: tr("No. There’s no account, and you get total privacy. Your answers don’t leave your phone. We don’t sell anything, and the only thing we see and keep (for 6 months) is the emails you send us, which we can delete right away if you ask."), open: true },
  { q: tr("Is this a personality test?"), a: tr("It’s much more than that. PurposeBased brings together the principles behind the best-known personality tests, which gives you a map to understand who you are. Then it adds a guide and a GPS: directions that fit you, and small real-world steps to get there. Think of it as the next evolution of the personality test.") },
  { q: tr("Which phones does it run on?"), a: tr("It works on every phone, iPhone or Android, and it was designed for mobile first. A web version is coming too, for anyone who’d rather use it on a computer.") },
  { q: tr("What if I don’t want a new career, why is this for me?"), a: tr("It still is, because we’re making decisions all the time anyway, and being adaptive doesn’t depend on your situation. Most of us want to keep growing, in impact, success and fulfilment, and developing your sense of purpose is always relevant. Knowing yourself always helps. Society is being reinvented, and staying on the leading edge takes some effort. You might even get curious about creating a profession of your own. Whatever your situation, if you want to find your purpose and align with it, this is for you. Most of the features are free.") },
  { q: tr("What’s the user’s manual?"), a: tr("A short guide that comes with the app, so you know what each part is for and get the most out of it from day one.") },
  {
    q: tr("What if I can’t afford it?"),
    a: (
      <>
        <a href="mailto:support@humanbased.org?subject=Scholarship%20application">{trx("Write to us")}</a> {trx("with your story. Our scholarship fund gives free premium access to people who need it. We’re a social enterprise, and our measure of success is social impact.")}</>
    ),
  },
];

// Real brand icons (same paths as components/SocialHub.tsx), for the /get "Find us on" row.
const FIND_US: { name: string; url: string; d: string }[] = [
  { name: "Instagram", url: "https://www.instagram.com/Humanbased_org", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/humanbased/", d: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
  { name: "Facebook", url: "https://www.facebook.com/Humanbased.org", d: "M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.74h-2.94v-3.403h2.94v-2.511c0-2.91 1.777-4.493 4.373-4.493 1.243 0 2.312.092 2.623.134v3.042h-1.801c-1.412 0-1.685.671-1.685 1.655v2.173h3.368l-.438 3.403h-2.93v8.74h6.101c.732 0 1.325-.593 1.325-1.325v-21.351c0-.732-.593-1.325-1.325-1.325z" },
  { name: "YouTube", url: "https://www.youtube.com/@humanbased_org", d: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
  { name: "TikTok", url: "https://www.tiktok.com/@HumanBased.org", d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.27 1.76-.23.84-.13 1.78.29 2.51.39.75 1.04 1.31 1.86 1.57.9.32 1.91.21 2.72-.23.83-.44 1.42-1.26 1.56-2.17.05-.28.07-.56.07-.84.02-4.45-.01-8.9.03-13.35z" },
  { name: "X", url: "https://x.com/HumanBased_org", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
];

const FIND_COLOR: Record<string, string> = { Instagram: '#E1306C', LinkedIn: '#0A66C2', Facebook: '#1877F2', YouTube: '#FF0000', TikTok: '#111111', X: '#111111' };
const FIND_GLOW: Record<string, string> = { Instagram: '#E1306C', LinkedIn: '#0A66C2', Facebook: '#1877F2', YouTube: '#FF0000', TikTok: '#25F4EE', X: '#555555' };

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- small ornaments ----------

const Ripple: React.FC = () => (
  <svg className="pbg-ripple" viewBox="-70 -14 140 28" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
    <circle r="2.4" fill="currentColor" stroke="none" />
    <ellipse rx="12" ry="4" strokeWidth="1" />
    <ellipse rx="26" ry="7.5" strokeWidth=".9" opacity=".7" />
    <path d="M-44,0A44,11 0 0 1 -20,-9.8M20,9.8A44,11 0 0 0 44,0" strokeWidth=".8" opacity=".5" />
    <path d="M-66,0h12M54,0h12" strokeWidth=".8" opacity=".35" />
  </svg>
);

const Shield: React.FC = () => (
  <svg viewBox="0 0 40 44" className="pbg-shield" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20,3L35,8.5V20C35,30 28.5,37.5 20,41C11.5,37.5 5,30 5,20V8.5Z" />
    <path d="M20,7.5L31,11.6V20C31,27.6 26.3,33.6 20,36.5" strokeWidth=".8" opacity=".55" />
    <rect x="14" y="20" width="12" height="9.5" rx="1.6" />
    <path d="M16.2,20v-3.2a3.8,3.8 0 0 1 7.6,0V20" />
    <circle cx="20" cy="24.2" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const BADGES: React.ReactNode[] = [
  <path key="b1" d="M-8,-6C-5,-8 -2,-8 0,-6C2,-8 5,-8 8,-6V7C5,5 2,5 0,7C-2,5 -5,5 -8,7ZM0,-6V7" />,
  <path key="b2" d="M-7,-6h2M-2,-6h9M-7,0h2M-2,0h9M-7,6h2M-2,6h6" />,
  <path key="b3" d="M-5,9V-9M-5,-8C-1,-10 2,-5 7,-7V1C2,3 -1,-2 -5,0" />,
  <path key="b4" d="M-8,7h5v-5h5v-5h5v-5M-8,7h16" />,
  <path key="b5" d="M-2.500,0a2.500,2.500 0 1 0 5,0a2.500,2.500 0 1 0 -5,0M-6.500,0a6.500,6.500 0 1 0 13,0a6.500,6.500 0 1 0 -13,0M0,-9v-2.500M0,9v2.500M-9,0h-2.500M9,0h2.500M-6.400,-6.400l-1.800,-1.800M6.400,-6.400l1.800,-1.800M-6.400,6.400l-1.800,1.800M6.400,6.400l1.800,1.800" />,
];

// ---------- the career example ----------

type Pick = 'architect' | 'designer';

const CAREERS: Record<Pick, { name: string; task: string; note: string }> = {
  architect: {
    name: tr("Residential architect"),
    task: tr("Sketch the floor plan of a home you would love to live in. Where would you put the kitchen to catch the morning sun?"),
    note: tr("Architecture moves slowly and lasts. A project can run for years, from the first client conversation to the building site, and the result stands for decades."),
  },
  designer: {
    name: tr("Graphic designer"),
    task: tr("Design a logo for a friend’s new business. How would you communicate what makes it different?"),
    note: tr("Design moves in fast cycles. A brief, a few concepts, feedback, a finished piece, then the next one, often with several projects running at once."),
  },
};

type Tone = 'good' | 'trade' | 'plain';
const COMPARE: { k: string; a: string; b: string; ta: Tone; tb: Tone }[] = [
  { k: tr("Everyday work"), a: tr("Drawings, client meetings and site visits"), b: tr("Concepts, layouts and rounds of client feedback"), ta: 'plain', tb: 'plain' },
  { k: tr("Getting in"), a: tr("A degree from an accredited architecture programme, about three years of paid internship and a licensing exam"), b: tr("Usually a bachelor’s degree, and a strong portfolio"), ta: 'trade', tb: 'good' },
  { k: tr("Pay (estimate)"), a: tr("About $99,000 a year"), b: tr("About $63,000 a year"), ta: 'good', tb: 'trade' },
  { k: tr("Where you’d work"), a: tr("Mostly offices, with visits to construction sites"), b: tr("Design studios, advertising and in-house teams"), ta: 'plain', tb: 'plain' },
  { k: tr("Working independently"), a: tr("About 14% are self-employed"), b: tr("About 20% are self-employed"), ta: 'trade', tb: 'good' },
];
const TONE_WORD: Record<Tone, string> = { good: tr("Advantage: "), trade: tr("Trade-off: "), plain: '' };

const INK = '#0A1628';

// A. A floor-plan sketch, with the morning sun falling into the kitchen.
const ArtArchitect: React.FC = () => (
  <svg viewBox="0 0 340 200" className="pbg-art pbg-art-a" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="pbg-grid-a" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M12,0H0V12" stroke={INK} strokeWidth=".4" opacity=".1" />
      </pattern>
      <linearGradient id="pbg-sunbeam" x1="1" y1="0" x2="0" y2=".45">
        <stop offset="0" stopColor="#F1C562" stopOpacity=".85" />
        <stop offset="1" stopColor="#F1C562" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="pbg-sunglow">
        <stop offset="0" stopColor="#FFE08A" stopOpacity=".95" />
        <stop offset="1" stopColor="#FFE08A" stopOpacity="0" />
      </radialGradient>
      <clipPath id="pbg-kitchen"><rect x="173.500" y="31.500" width="101" height="71" /></clipPath>
    </defs>
    <rect width="340" height="200" fill="url(#pbg-grid-a)" />
    {/* the sun and its light */}
    <g className="pbg-art-sun">
      <circle cx="313" cy="24" r="30" fill="url(#pbg-sunglow)" />
      <circle cx="313" cy="24" r="8.500" fill="#F6D57C" stroke="#B85C2A" strokeWidth="1" />
      <g stroke="#B85C2A" strokeWidth="1" className="pbg-art-twinkle">
        {range(12).map((i) => <path key={i} d={i % 2 ? 'M0,-12.500V-15.500' : 'M0,-12.500V-18.500'} transform={`translate(313 24) rotate(${30 * i})`} />)}
      </g>
    </g>
    <g clipPath="url(#pbg-kitchen)">
      <path className="pbg-art-beam" d="M276,43L276,91L176,127L176,79Z" fill="url(#pbg-sunbeam)" />
    </g>
    <g stroke="#C08A22" strokeWidth="1" className="pbg-art-rays">
      {[48, 60, 72, 84].map((y, k) => (
        <path key={y} pathLength={1} d={`M${308 - k * 2},${f(y - 11.5 + k * 0.7)}L276,${y}L${214 + k * 5},${f(y + 22.3 - k * 1.8)}`} strokeDasharray={k % 2 ? '1.5 4' : undefined} />
      ))}
    </g>
    {/* walls */}
    <g stroke={INK}>
      <path d="M64,30H276V160H64Z" strokeWidth="2.600" fill="rgba(255,254,250,.55)" />
      <path d="M172,30V104M64,104H110M132,104H198M238,104H276" strokeWidth="2.200" />
      <path d="M56,30H64M64,22V30M276,22V30M284,30H276M56,160H64M64,168V160M284,160H276M276,168V160" strokeWidth=".7" opacity=".6" />
    </g>
    {/* windows and doors */}
    <g stroke={INK} strokeWidth=".8">
      <path d="M273,44h6v46h-6zM276,44v46" fill="#FFFEFA" />
      <path d="M196,27h44v6h-44zM196,30h44" fill="#FFFEFA" />
      <path d="M92,27h40v6h-40zM92,30h40" fill="#FFFEFA" />
      <path d="M182,157h58v6h-58zM182,160h58" fill="#FFFEFA" />
      <path d="M96,157h23v6h-23z" fill="#FFFEFA" stroke="none" />
      <path d="M96,160V138A22,22 0 0 1 118,160" strokeWidth=".7" />
      <path d="M111,104V84A20,20 0 0 1 131,104" strokeWidth=".7" />
    </g>
    {/* the kitchen */}
    <g stroke={INK} strokeWidth=".8">
      <path d="M176,33.500H256V46H176Z" fill="rgba(255,254,250,.7)" />
      <rect x="204" y="35.800" width="19" height="7.800" rx="1.800" />
      <circle cx="213.500" cy="39.700" r=".9" fill={INK} stroke="none" />
      <rect x="179" y="35.800" width="15" height="7.800" rx="1" strokeWidth=".6" />
      {[[183, 38], [190, 38], [183, 41.500], [190, 41.500]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.300" strokeWidth=".6" />)}
      <path d="M238,33.500V46M238,33.500L256,46" strokeWidth=".6" />
      <circle cx="222" cy="76" r="12" fill="rgba(246,213,124,.5)" stroke="#8A6A1F" strokeWidth="1" />
      <circle cx="222" cy="76" r="8.500" strokeWidth=".4" opacity=".5" />
      {[[222, 58.500], [222, 93.500], [204.500, 76], [239.500, 76]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" strokeWidth=".7" fill="rgba(255,254,250,.8)" />)}
    </g>
    {/* bedroom and living room */}
    <g stroke={INK} strokeWidth=".7">
      <rect x="74" y="38" width="44" height="50" rx="2" />
      <rect x="78" y="41" width="16" height="9" rx="2" /><rect x="98" y="41" width="16" height="9" rx="2" />
      <path d="M74,58H118M74,61.500H118" />
      <rect x="123" y="38" width="9" height="9" rx="1" />
      <path d="M152,34V70H168M152,52H168" />
      <rect x="140" y="130" width="64" height="22" rx="4" />
      <path d="M145,134.500H199V146H145Z" strokeWidth=".5" />
      <rect x="158" y="112" width="28" height="10" rx="2" />
      <rect x="130" y="108" width="84" height="48" rx="1" strokeDasharray="1.500 3.500" strokeWidth=".5" opacity=".7" />
      <circle cx="258" cy="142" r="7.500" />
      {range(8).map((i) => <path key={i} d="M0,-1.500Q2.200,-5 0,-7" strokeWidth=".5" transform={`translate(258 142) rotate(${45 * i})`} />)}
      <rect x="72" y="118" width="10" height="26" rx="1" /><path d="M72,131H82" />
    </g>
    {/* dimensions and labels */}
    <g stroke="#8A6A1F" strokeWidth=".7">
      <path d="M64,180H276M64,176V184M276,176V184M61,183L67,177M273,183L279,177" />
      <path d="M44,30V160M40,30H48M40,160H48M41,33L47,27M41,163L47,157" />
    </g>
    <g className="pbg-art-text">
      <text x="170" y="193" textAnchor="middle">12.4 m</text>
      <text x="36" y="95" textAnchor="middle" transform="rotate(-90 36 95)">8.2 m</text>
      <text x="178" y="99" className="pbg-art-room">{trx("kitchen")}</text>
      <text x="151" y="90" textAnchor="middle" className="pbg-art-room">{trx("bedroom")}</text>
      <text x="107" y="127" textAnchor="middle" className="pbg-art-room">{trx("living")}</text>
    </g>
  </svg>
);

// B. A logo being sketched: a grid, construction lines, a pencil and a colour strip.
const ArtDesigner: React.FC = () => (
  <svg viewBox="0 0 340 200" className="pbg-art pbg-art-b" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="pbg-grid-b" width="12" height="12" patternUnits="userSpaceOnUse">
        <path d="M12,0H0V12" stroke={INK} strokeWidth=".4" opacity=".13" />
      </pattern>
    </defs>
    <rect width="340" height="200" fill="url(#pbg-grid-b)" />
    {/* construction lines */}
    <g stroke={INK} strokeWidth=".6" opacity=".55">
      <circle cx="162" cy="88" r="52" strokeDasharray="2 4" />
      <circle cx="162" cy="88" r="32" strokeDasharray="1.500 3.500" strokeWidth=".5" />
      <path d="M96,88H228M162,24V152" strokeWidth=".5" />
      <path d="M120,130L204,46" strokeDasharray="3 4" strokeWidth=".5" />
      <path d="M96,84V92M228,84V92M158,24H166M158,152H166" />
    </g>
    {/* the mark */}
    <g stroke={INK} strokeWidth="1.500">
      <path className="pbg-art-leaf1" d="M162,122C136,116 126,94 130,70C152,76 164,96 162,122Z" fill="rgba(196,168,90,.5)" />
      <path className="pbg-art-leaf2" d="M162,122C162,94 176,68 204,58C208,86 194,112 162,122Z" fill="rgba(184,92,42,.3)" />
      <path d="M162,122V140" />
      <path d="M162,122C154,102 144,86 130,70M162,122C172,98 186,76 204,58" strokeWidth=".6" opacity=".6" />
    </g>
    {/* three small concepts */}
    <g stroke={INK} strokeWidth=".8">
      {[34, 76, 118].map((y) => <rect key={y} x="30" y={y} width="30" height="30" rx="5" fill="rgba(255,254,250,.75)" />)}
      <circle cx="45" cy="49" r="7" /><path d="M45,56V42M45,49C41,48 40,45 40,42" strokeWidth=".7" />
      <path d="M38,97C38,89 52,89 52,97M41.500,97C41.500,92.500 48.500,92.500 48.500,97M36,97H54" strokeWidth=".8" />
      <path d="M45,141C39,139 37,133 38,127C43,129 46,134 45,141ZM45,141C45,134 48,128 54,126C55,132 52,138 45,141Z" strokeWidth=".8" fill="rgba(196,168,90,.5)" />
    </g>
    <ellipse className="pbg-art-circled" cx="45" cy="133" rx="20.500" ry="19.500" stroke="#B85C2A" strokeWidth="1.200" pathLength={1} transform="rotate(-12 45 133)" />
    {/* the pencil */}
    <g transform="translate(204 58) rotate(36)">
      <g className="pbg-art-pencil">
        <path d="M4,9H112" stroke={INK} strokeWidth="3" opacity=".08" />
        <path d="M0,0L7,-2.300V2.300Z" fill={INK} stroke={INK} strokeWidth=".6" />
        <path d="M7,-2.300L21,-5.800V5.800L7,2.300Z" fill="#F3E2BC" stroke={INK} strokeWidth=".8" />
        <rect x="21" y="-5.800" width="74" height="11.600" fill="#D2B25C" stroke={INK} strokeWidth=".8" />
        <path d="M21,-1.900H95M21,1.900H95" stroke={INK} strokeWidth=".5" opacity=".45" />
        <rect x="95" y="-5.800" width="9" height="11.600" fill="#E6E0D0" stroke={INK} strokeWidth=".8" />
        <path d="M98,-5.800V5.800M101,-5.800V5.800" stroke={INK} strokeWidth=".5" opacity=".5" />
        <path d="M104,-5.800H112A3,3 0 0 1 115,-2.800V2.800A3,3 0 0 1 112,5.800H104Z" fill="#C97A52" stroke={INK} strokeWidth=".8" />
      </g>
    </g>
    {/* colour strip and type */}
    <g stroke={INK} strokeWidth=".7" className="pbg-art-swatches">
      {['#0A1628', '#C4A85A', '#B85C2A', '#4E9280', '#F1E6CC'].map((c, k) => (
        <rect key={c} x={96 + k * 30} y="166" width="25" height="19" rx="4" fill={c} style={{ animationDelay: `${0.12 + k * 0.07}s` }} />
      ))}
    </g>
    <g className="pbg-art-text">
      <text x="262" y="184" className="pbg-art-aa">{trx("Aa")}</text>
    </g>
    <path d="M292,172H322M292,179H314M292,186H318" stroke={INK} strokeWidth=".7" opacity=".5" />
  </svg>
);

const TickMark: React.FC = () => (
  <svg viewBox="-12 -12 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-5.500,0.500L-1.500,4.500L6,-4" />
  </svg>
);

const CareerExample: React.FC = () => {
  const [pick, setPick] = useState<Pick | null>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  const choose = (card: Pick) => {
    if (card === pick) return;
    setPick(card);
    trackEvent('career_example_pick', { card, src: readSrc() || 'none' });
    window.setTimeout(() => {
      const el = revealRef.current;
      if (el === null) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.5) {
        window.scrollTo({ top: window.scrollY + r.top - window.innerHeight * 0.24, behavior: reducedMotion() ? 'auto' : 'smooth' });
      }
    }, 480);
  };

  const card = (id: Pick, letter: string, Art: React.FC) => {
    const state = pick === id ? ' is-picked' : pick ? ' is-other' : '';
    return (
      <button type="button" className={`pbg-card${state}`} aria-pressed={pick === id} onClick={() => choose(id)}>
        <span className="pbg-card-art"><Art /></span>
        <span className="pbg-card-body">
          <span className="pbg-card-top">
            <span className="pbg-card-l" aria-hidden="true">{letter}</span>
            <span className="pbg-card-name">{CAREERS[id].name}</span>
          </span>
          <span className="pbg-card-task">{CAREERS[id].task}</span>
          <span className={`pbg-card-cta${pick ? '' : ' pbg-pulse'}`}>
            {pick === id && <TickMark />}
            {pick === id ? tr('Your pick') : pick ? tr('Pick this one instead') : tr('Pick this one and compare')}
          </span>
        </span>
        <span className="pbg-card-tick" aria-hidden="true"><TickMark /></span>
        {pick === id && <span className="pbg-card-pop" aria-hidden="true" />}
      </button>
    );
  };

  return (
    <>
      <h2 className="pbg-h2 pbg-center pbg-r">{trx("Two creative careers. Two very different working lives.")}</h2>
      <div className="pbg-support pbg-r">
        <p>{trx("Explore the everyday work, entry requirements, earning potential, working environments and possibilities for independent work.")}</p>
        <div className="pbg-support-feature">
          <p>{trx("Comparing careers is one of the many things the app does.")}</p>
          <p className="pbg-sf-big">{trx("Here’s an example.")}</p>
          <p>{trx("Even in similar fields, the day-to-day can feel very different, and the work that pulls you more tells you something.")}</p>
          <p className="pbg-sf-big">{trx("Pick a task to compare the two.")}</p>
        </div>
      </div>
      <p className="pbg-ask pbg-r">{trx("Which one would you keep working on after everyone else went home?")}</p>
      <div className={`pbg-cards${pick ? ' has-pick' : ''}`}>
        {card('architect', 'A', ArtArchitect)}
        {card('designer', 'B', ArtDesigner)}
      </div>
      <div ref={revealRef} aria-live="polite">
        {pick && (
          <div className="pbg-reveal" key={pick}>
            <p className="pbg-reveal-k">{trx("You picked the")}{' '}{CAREERS[pick].name.toLowerCase()}</p>
            <p className="pbg-reveal-note">{CAREERS[pick].note}</p>
            <p className="pbg-legend" aria-hidden="true">
              <span><i className="is-good" />{trx("Advantage")}</span>
              <span><i className="is-trade" />{trx("Trade-off")}</span>
            </p>
            <table className="pbg-cmp">
              <caption>{trx("The two careers, side by side")}</caption>
              <thead>
                <tr>
                  <th scope="col" className={pick === 'architect' ? 'is-pick' : undefined}>{trx("Residential architect")}</th>
                  <th scope="col" className={pick === 'designer' ? 'is-pick' : undefined}>{trx("Graphic designer")}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <React.Fragment key={row.k}>
                    <tr className="pbg-cmp-k"><th colSpan={2} scope="colgroup">{row.k}</th></tr>
                    <tr className="pbg-cmp-v">
                      <td><span className={`pbg-tone is-${row.ta}`}><span className="pbg-sr">{TONE_WORD[row.ta]}</span>{row.a}</span></td>
                      <td><span className={`pbg-tone is-${row.tb}`}><span className="pbg-sr">{TONE_WORD[row.tb]}</span>{row.b}</span></td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
            <p className="pbg-cmp-src">
              {trx("US figures from the Bureau of Labor Statistics, 2025 (median pay, May 2025). Pay is an estimate and varies a lot by country and experience. In the app, each career shows its own estimates.")}</p>
            <p className="pbg-reveal-clue">
              {trx("Your pick isn’t a verdict. It’s a first clue, and the app helps you test it with a small real task.")}</p>
            <StoreButtons campaign="landing" place="example" className="pbg-stores-sm" />
          </div>
        )}
      </div>
    </>
  );
};

// ---------- the three benefits ----------

const BENEFITS = [
  {
    name: tr("Know yourself"),
    body: tr("Discover your strengths, values and how you work best."),
    icon: (
      <>
        <circle r="25" strokeWidth=".6" strokeDasharray="1 3.500" opacity=".7" />
        <path d="M-15,9C-17,-5 -9,-17 2,-17C11,-17 17,-9 16,2" />
        <path d="M-10,13C-12,-1 -7,-12 2,-12C8,-12 12,-6 11,4C11,9 10,12 9,15" />
        <path d="M-5,16C-7,5 -5,-7 2,-7C6,-7 7,0 6,7C6,11 5,14 4,17" />
        <path d="M1,-2C2,5 1,11 -1,18" />
        <path d="M-18,-2C-17,-13 -9,-21.500 2,-21.500C8,-21.500 13,-19.500 16.500,-15.500" strokeWidth=".7" opacity=".6" />
      </>
    ),
  },
  {
    name: tr("Explore your possibilities"),
    body: tr("Compare 200+ careers and understand what each really takes."),
    icon: (
      <>
        <circle r="25" strokeWidth=".6" strokeDasharray="1 3.500" opacity=".7" />
        <path d="M0,19C0,7 -15,6 -16,-9" /><path d="M0,19V-13" /><path d="M0,19C0,7 15,6 16,-9" />
        <path d="M0,19C0,11 -7,9 -8,-1M0,19C0,11 7,9 8,-1" strokeWidth=".6" strokeDasharray="1.500 3" opacity=".7" />
        <circle cx="-16" cy="-12.500" r="3.400" /><circle cx="16" cy="-12.500" r="3.400" />
        <circle cx="0" cy="-16.500" r="3.400" fill="currentColor" />
        <circle cx="0" cy="19" r="1.800" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: tr("Try before committing"),
    body: tr("Complete practical missions and discover what you enjoy doing."),
    icon: (
      <>
        <circle r="25" strokeWidth=".6" strokeDasharray="1 3.500" opacity=".7" />
        <path d="M-17,16C-7,14 -11,4 0,2C10,0 5,-9 12,-11" strokeDasharray="1.500 4" />
        <path d="M12,-11V-21M12,-21C15.500,-23 17.500,-18.500 21,-20.500V-14C17.500,-12 15.500,-16.500 12,-14.500" />
        <circle cx="-17" cy="16" r="2.200" fill="currentColor" stroke="none" />
        <path d="M-8,-12l3,3l6,-7" strokeWidth="1.200" />
        <rect x="-12" y="-19" width="16" height="15" rx="3" strokeWidth=".7" opacity=".7" />
      </>
    ),
  },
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
    <div className="pbg-stat pbg-r" ref={ref}>
      <div className="pbg-stat-dial">
        <svg viewBox="-120 -120 240 240" aria-hidden="true" fill="none" strokeLinecap="round">
          <circle r="116" className="pbg-stat-ring" />
          <circle r="76" className="pbg-stat-ring" strokeDasharray="1.5 5" />
          {range(50).map((i) => (
            <path key={i} d="M0,-84V-108" transform={`rotate(${7.2 * i + 3.6})`} className={i < litTicks ? 'pbg-stat-tick is-on' : 'pbg-stat-tick'} />
          ))}
        </svg>
        <p className="pbg-stat-num" aria-label="58%">
          {n}
          <span>%</span>
        </p>
      </div>
      <p className="pbg-stat-text">
        {trx("of young adults in the US said they had little or no purpose or meaning in their lives in the past month.")}</p>
      <p className="pbg-stat-src">{trx("Making Caring Common, Harvard Graduate School of Education, 2023")}</p>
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
  const stipple = useRef(range(70).map(() => [f(20 + rnd() * 300), f(62 + rnd() * 210), f(0.6 + rnd() * 0.6)])).current;
  const waves = useRef(range(26).map(() => [f(rnd() * 400), f(rnd() * 284), f(8 + rnd() * 9)])).current;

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

  const action = (
    <div className="pbg-act">
      {done ? (
        <p className="pbg-act-done">{trx("All five lamps lit.")}</p>
      ) : (
        <button type="button" className="pbg-btn pbg-btn-gold pbg-act-btn pbg-pulse" onClick={() => tap(lit + 1)}>
          {lit === 4 ? tr("Light the iris") : `Light lamp ${lit + 1}`}
        </button>
      )}
    </div>
  );

  return (
    <div className={`pbg-map-card${done ? ' is-done' : ''}`}>
      <div className="pbg-xp">
        <div className="pbg-xp-top">
          <span>{trx("Path lit")}</span>
          <span className="pbg-xp-count">{lit} {trx("of 5 lamps")}</span>
        </div>
        <div className="pbg-xp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={lit} aria-label={tr("Lamps lit")}>
          <span style={{ width: `${lit * 20}%` }} />
          {range(4).map((i) => <i key={i} style={{ left: `${(i + 1) * 20}%` }} />)}
        </div>
      </div>

      {action}

      <svg viewBox="0 -36 400 318" className="pbg-map" role="group" aria-label={tr("The five levels, drawn as a coastal path that climbs to the PurposeBased iris")}>
        <defs>
          <radialGradient id="pbg-halo">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".95" />
            <stop offset=".45" stopColor="#F2CE78" stopOpacity=".45" />
            <stop offset="1" stopColor="#F2CE78" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pbg-mapbeam" x1="1" x2="0">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pbg-mapbeam2" x1="0" x2="1">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity=".9" />
            <stop offset="1" stopColor="#FFE9A8" stopOpacity="0" />
          </linearGradient>
          <clipPath id="pbg-irisclip"><circle cx="196" cy="16" r="27" /></clipPath>
          <clipPath id="pbg-seaclip"><path d={`${COAST}L0,-36L400,-36Z`} /></clipPath>
        </defs>

        {/* sea */}
        <path d={`${COAST}L0,-36L400,-36Z`} className="pbg-map-sea" />
        <g clipPath="url(#pbg-seaclip)" className="pbg-map-waves">
          {waves.map(([x, y, w], k) => (
            <path key={k} d={`M${x},${y}q${f(w / 4)},-3 ${f(w / 2)},0t${f(w / 2)},0`} />
          ))}
          <g className="pbg-map-glow-rings">
            {[40, 62, 88, 118, 152].map((r) => <circle key={r} cx="196" cy="16" r={r} />)}
          </g>
        </g>
        <path d={COAST} className="pbg-map-coast" />
        <path d={COAST} className="pbg-map-coast2" transform="translate(5,-5)" clipPath="url(#pbg-seaclip)" />
        {/* land texture */}
        <g className="pbg-map-stipple">
          {stipple.map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} />)}
        </g>
        <g className="pbg-map-contour">
          <path d="M20,259.2C60,249.6 40,225.6 70,211.2C100,196.8 60,182.4 50,168" />
          <path d="M196,268.8C230,259.2 300,263 330,244.8" />
          <path d="M170,192C190,182.4 222,188.2 232,178.6" />
          <path d="M150,113.2C176,107.6 200,114.2 222,107.6" />
          <path d="M30,118.1C52,108.4 40,94.1 66,84.4C88,76.8 80,67.2 104,63.4" />
        </g>

        {/* the path */}
        {SEGS.map((d, i) => <path key={i} d={d} className="pbg-map-path" />)}
        {SEGS.map((d, i) => (
          <path key={i} d={d} pathLength={1} className={`pbg-map-path-lit${lit > i ? ' is-on' : ''}`} />
        ))}
        <circle cx="66" cy="271.700" r="4" className="pbg-map-start" />
        <text x="78" y="275.500" className="pbg-map-you">{trx("You’re here")}</text>

        {/* the iris on the headland: the fifth level lights it */}
        <g
          className={`pbg-map-iris${done ? ' is-lit' : ''}`}
          role="button"
          tabIndex={0}
          aria-label={`Level 5, Build a legacy, ${lit >= 5 ? 'lit' : lit === 4 ? tr("ready to light") : 'locked'}`}
          onClick={() => tap(5)}
          onKeyDown={onKey(5)}
        >
          {done && (
            <g className="pbg-map-beams">
              <circle cx="196" cy="16" r="62" fill="url(#pbg-halo)" className="pbg-map-irisglow" />
              <g className="pbg-map-rays" stroke="#D9A93F" strokeWidth="1.200" fill="none" strokeLinecap="round">
                {range(24).map((i) => <path key={i} d={i % 2 ? 'M0,-34V-39' : 'M0,-34V-45'} transform={`translate(196 16) rotate(${15 * i})`} />)}
              </g>
            </g>
          )}
          <circle cx="196" cy="16" r="29.500" className="pbg-map-irisring" />
          <image href="/images/pb-logo-iris-192.webp" x="169" y="-11" width="54" height="54" clipPath="url(#pbg-irisclip)" className="pbg-map-irisimg" preserveAspectRatio="xMidYMid slice" />
          <circle cx="196" cy="16" r="34" fill="transparent" className="pbg-map-irishit" />
        </g>

        {/* the lamps */}
        {LEVELS.map((l, i) => {
          const k = i + 1;
          const state = k <= lit ? 'lit' : k === lit + 1 ? 'next' : 'locked';
          return (
            <g key={k}>
              <g className={`pbg-map-label is-${state}`}>
                <text x={l.lx} y={l.y + 5.500 + (l.ly || 0)} textAnchor={l.la} className="pbg-map-name">{l.name}</text>
              </g>
              <g
                className={`pbg-node is-${state}${open === k ? ' is-open' : ''}${nudge === k ? ' is-nudge' : ''}`}
                transform={`translate(${l.x},${l.y})`}
                role="button"
                tabIndex={0}
                aria-label={`Level ${k}, ${l.name}, ${state === 'lit' ? 'lit' : state === 'next' ? tr("ready to light") : 'locked'}`}
                aria-pressed={open === k}
                onClick={() => tap(k)}
                onKeyDown={onKey(k)}
              >
                <g className="pbg-node-in" transform="scale(.76)">
                  <circle r="40" fill="url(#pbg-halo)" className="pbg-node-halo" />
                  <g className="pbg-node-rays">
                    {range(16).map((r) => <path key={r} d={r % 2 ? 'M0,-25V-29' : 'M0,-25V-33'} transform={`rotate(${22.5 * r})`} />)}
                  </g>
                  <circle r="24" className="pbg-node-pulse" />
                  <circle r="20" className="pbg-node-disc" />
                  <circle r="16" className="pbg-node-ring" />
                  <text y="6.5" textAnchor="middle" className="pbg-node-num">{k}</text>
                </g>
                <circle r="30" fill="transparent" />
              </g>
            </g>
          );
        })}
      </svg>

      {done === false && action}
      <p className="pbg-map-hint" role="status" aria-live="polite">{hint}</p>

      <div className="pbg-level" key={open}>
        {lv ? (
          <>
            <div className="pbg-level-img"><img src={lv.img} alt="" loading="lazy" width="800" height="800" /></div>
            <p className="pbg-level-k">{trx("Level")}{' '}{open} {trx("of 5")}</p>
            <h3 className="pbg-level-name">{lv.name}</h3>
            <p className="pbg-level-body">{lv.body}</p>
            <p className="pbg-level-reward">
              <svg viewBox="-14 -14 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{BADGES[open - 1]}</svg>
              <span>{trx("Reward:")}{' '}<strong>{lv.reward}</strong></span>
            </p>
            {open === 5 && (
              <p className="pbg-level-final">
                {trx("Five lamps lit, and the iris with them. This is the path the app walks with you, one level at a time.")}</p>
            )}
          </>
        ) : (
          <>
            <p className="pbg-level-k">{trx("Five lamps, one iris")}</p>
            <h3 className="pbg-level-name">{trx("Light the first lamp to begin.")}</h3>
            <p className="pbg-level-body">{trx("Each level lights the next stretch of the path and leaves you with a reward.")}</p>
          </>
        )}
      </div>

      <ol className="pbg-badges" aria-label={tr("Rewards")}>
        {LEVELS.map((l, i) => (
          <li key={i} className={i < lit ? 'is-on' : ''}>
            <span className="pbg-badge">
              <svg viewBox="-14 -14 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{BADGES[i]}</svg>
            </span>
            <span className="pbg-badge-name">{i < lit ? l.reward : `Level ${i + 1}`}</span>
          </li>
        ))}
      </ol>
      {done && (
        <button type="button" className="pbg-link-btn" onClick={() => { setLit(0); setOpen(0); }}>{trx("Walk it again")}</button>
      )}
    </div>
  );
};

// ---------- Ikigai ----------

const IKIGAI = [
  { cx: 200, cy: 132, tx: 200, ty: 76, lines: [tr("What you love")], from: '0,-40' },
  { cx: 128, cy: 206, tx: 88, ty: 203, lines: [tr("What you’re"), tr("good at")], from: '-40,0' },
  { cx: 272, cy: 206, tx: 312, ty: 203, lines: [tr("What the"), tr("world needs")], from: '40,0' },
  { cx: 200, cy: 280, tx: 200, ty: 334, lines: [tr("What you can be"), tr("rewarded for")], from: '0,40' },
];

const Ikigai: React.FC = () => (
  <svg viewBox="0 0 400 412" className="pbg-iki pbg-r" role="img" aria-label={tr("Four overlapping circles: what you love, what you’re good at, what the world needs, what you can be rewarded for. Ikigai sits where all four meet.")}>
    <defs>
      <radialGradient id="pbg-iki-glow">
        <stop offset="0" stopColor="#FFF1BE" stopOpacity="1" />
        <stop offset=".5" stopColor="#F3CF78" stopOpacity=".75" />
        <stop offset="1" stopColor="#F3CF78" stopOpacity="0" />
      </radialGradient>
    </defs>
    {IKIGAI.map((c, i) => (
      <g key={i} className={`pbg-iki-c pbg-iki-c${i}`} style={{ ['--from' as string]: c.from.split(',').map((v) => `${v}px`).join(',') , ['--bx' as string]: `${Number(c.from.split(',')[0]) / 9}px`, ['--by' as string]: `${Number(c.from.split(',')[1]) / 9}px`, ['--d' as string]: `${i * 0.45}s`, transitionDelay: `${i * 0.45}s` }}>
        <g className="pbg-iki-b" style={{ animationDelay: `${3.6 + i * 0.9}s` }}>
          <circle cx={c.cx} cy={c.cy} r="100" className="pbg-iki-disc" pathLength={1} />
          <circle cx={c.cx} cy={c.cy} r="93" className="pbg-iki-dots" />
        </g>
      </g>
    ))}
    {IKIGAI.map((c, i) => (
      <text key={i} x={c.tx} y={c.ty - (c.lines.length - 1) * 9} textAnchor="middle" className="pbg-iki-label" style={{ transitionDelay: `${0.5 + i * 0.45}s` }}>
        {c.lines.map((l, k) => <tspan key={k} x={c.tx} dy={k ? 19 : 0}>{l}</tspan>)}
      </text>
    ))}
    <g className="pbg-iki-core">
      <circle cx="200" cy="206" r="58" fill="url(#pbg-iki-glow)" className="pbg-iki-glowc" />
      <g stroke="currentColor" fill="none" strokeLinecap="round" className="pbg-iki-rays">
        {range(24).map((i) => <path key={i} d={i % 2 ? 'M0,-33V-37' : 'M0,-33V-42'} strokeWidth=".9" transform={`translate(200 206) rotate(${15 * i})`} />)}
      </g>
      <text x="200" y="213" textAnchor="middle" className="pbg-iki-name">{trx("Ikigai")}</text>
    </g>
  </svg>
);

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
  const boardRef = useRef<HTMLDivElement>(null);
  const score = results.filter((r) => r === true).length;
  const item = QUIZ[idx];


  const pick = (oi: number) => {
    if (choice !== null) return;
    const ok = oi === item.answer;
    setChoice(oi);
    setResults((r) => r.map((v, k) => (k === idx ? ok : v)));
    const s = ok ? streak + 1 : 0;
    setStreak(s);
    setBest((b) => Math.max(b, s));
    // Bring the whole board into view, so the note and the Next button never sit below the screen.
    window.setTimeout(() => {
      const el = boardRef.current;
      if (el === null) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // The site nav is sticky, so the top edge of the usable screen is its bottom edge.
      const nav = document.querySelector('.pbn');
      const top = (nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0) + 8;
      let dy = 0;
      if (r.bottom > vh - 8) dy = Math.min(r.bottom - (vh - 8), r.top - top);
      else if (r.top < top) dy = r.top - top;
      if (Math.abs(dy) > 4) window.scrollBy({ top: dy, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }, 240);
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
    <div className="pbg-quiz pbg-r" ref={boardRef}>
      <Mandala id="e" className="pbg-quiz-art" />
      <div className="pbg-hud">
        <div className="pbg-hud-item">
          <span className="pbg-hud-k">{trx("Score")}</span>
          <span className="pbg-hud-v" key={`s${score}`}>{score}</span>
        </div>
        <div className="pbg-pips" aria-label={`Question ${Math.min(idx + 1, QUIZ.length)} of ${QUIZ.length}`}>
          {results.map((r, k) => (
            <span key={k} className={r === true ? 'is-right' : r === false ? 'is-wrong' : k === idx && !done ? 'is-now' : ''} />
          ))}
        </div>
        <div className={`pbg-hud-item pbg-hud-streak${streak > 1 ? ' is-hot' : ''}`}>
          <span className="pbg-hud-k">{trx("Streak")}</span>
          <span className="pbg-hud-v" key={`k${streak}`}>
            <svg viewBox="-10 -10 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
              <circle r="2.6" fill="currentColor" stroke="none" />
              {range(8).map((i) => <path key={i} d="M0,-5.4V-8.6" transform={`rotate(${45 * i})`} />)}
            </svg>
            {streak}
          </span>
        </div>
      </div>

      {!done ? (
        <div className="pbg-q" key={idx}>
          <p className="pbg-q-k">{trx("Question")}{' '}{idx + 1} {trx("of")}{' '}{QUIZ.length}</p>
          <p className="pbg-q-text">{item.q}</p>
          <div className={`pbg-bubbles${choice !== null ? ' is-answered' : ''}`}>
            {item.options.map((o, oi) => {
              let cls = choice === null ? 'pbg-bubble pbg-pulse' : 'pbg-bubble';
              if (choice !== null) {
                if (oi === item.answer) cls += choice === oi ? ' is-gold' : ' is-reveal';
                else cls += choice === oi ? ' is-wrong' : ' is-flat';
              }
              return (
                <button key={oi} type="button" className={cls} style={{ animationDelay: `${oi * -0.4}s` }} disabled={choice !== null} onClick={() => pick(oi)}>
                  <span className="pbg-bubble-l">{'ABCD'[oi]}</span>
                  <span className="pbg-bubble-t">{o}</span>
                  {choice === oi && <span className="pbg-pop" aria-hidden="true" />}
                  {choice === oi && oi === item.answer && (
                    <span className="pbg-spray" aria-hidden="true">
                      {SPRAY.map((p, k) => (
                        <i key={k} style={{ ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px`, width: p.s, height: p.s, animationDelay: `${p.delay}s` }} />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="pbg-q-after" aria-live="polite">
            {choice !== null ? (
              <>
                <div className="pbg-q-row">
                  <p className="pbg-q-verdict">{choice === item.answer ? (streak > 1 ? `Right. ${streak} in a row.` : tr("Right.")) : tr("Not quite.")}</p>
                  <button type="button" className="pbg-btn pbg-btn-gold pbg-q-next pbg-pulse" onClick={next}>
                    {idx + 1 < QUIZ.length ? tr("Next question") : tr("See your result")}
                  </button>
                </div>
                <p className="pbg-q-note">{item.note}</p>
              </>
            ) : (
              <p className="pbg-q-idle">{trx("Tap an answer.")}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="pbg-result">
          <div className="pbg-result-medal">
            <MBurst24 />
            <span>{score}<small>{trx("of")}{' '}{QUIZ.length}</small></span>
          </div>
          <p className="pbg-result-lead">
            {trx("You’re tapping into something many philosophies and traditions have said for centuries: a strong sense of purpose is at the heart of a good life.")}</p>
          <p className="pbg-result-copy">
            {trx("Knowing the quotes is easy. Knowing yourself takes a little longer, and that’s what the app’s for.")}</p>
          <StoreButtons campaign="landing" place="quiz" />
          <button type="button" className="pbg-link-btn" onClick={again}>{trx("Play again")}</button>
        </div>
      )}
      <p className="pbg-quiz-foot">{trx("The quiz runs in your browser. Nothing is sent anywhere.")}</p>
    </div>
  );
};

const FaqItem: React.FC<{ q: string; a: React.ReactNode; startOpen?: boolean }> = ({ q, a, startOpen = false }) => {
  const [open, setOpen] = useState(startOpen);
  return (
    <div className={`pbg-faq-item${open ? ' is-open' : ''}`}>
      <button type="button" className="pbg-faq-q" aria-expanded={open} onClick={() => setOpen((o) => o === false)}>
        <span>{q}</span>
        <svg viewBox="-10 -10 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M-6,0H6" /><path d="M0,-6V6" className="pbg-faq-v" />
        </svg>
      </button>
      <div className="pbg-faq-a"><div><p>{typeof a === 'string' ? brand(a) : a}</p></div></div>
    </div>
  );
};

// ---------- page ----------

const PBGet: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  usePageSeo({
    title: tr("You have a talent. The world needs it. | PurposeBased"),
    description: tr("Discover your strengths, explore 200+ careers and try a real task before you choose."),
    canonical: `https://www.humanbased.org${LANG === 'pt' ? '/pt' : ''}/purposebased/get`,
    robots: 'noindex,follow',
  });

  // Free January line: in the prerendered page, switched off by itself from 1 Feb 2027 (Copenhagen).
  const [janOffer, setJanOffer] = useState(true);
  useEffect(() => {
    if (Date.now() >= Date.parse('2027-02-01T00:00:00+01:00')) setJanOffer(false);
  }, []);

  // Tells the browser which language this page is in, so its translator offers translation only to
  // visitors who read another language (and not on a page that is already in their own).
  useEffect(() => {
    document.documentElement.lang = HTML_LANG;
    return () => {
      document.documentElement.lang = 'en';
    };
  }, []);

  // Visitors sent here by /purposebased/direct (desktop, tablet or unclear device):
  // recorded as a fallback, never as a store click or an install. Consent-gated.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('via') === 'direct') {
      trackEvent('direct_fallback', { src: readSrc() || 'none', os: deviceOs() });
    }
  }, []);

  // Scroll reveal. Content is hidden only once JS runs, so prerendered HTML shows everything.
  // The same observer idea keeps the background mandalas turning only while they are near the screen.
  useEffect(() => {
    const root = rootRef.current;
    if (root === null || ('IntersectionObserver' in window) === false) return undefined;
    root.classList.add('pbg-js');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    root.querySelectorAll('.pbg-r').forEach((el) => io.observe(el));
    const live = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)),
      { rootMargin: '300px 0px 300px 0px' },
    );
    root.querySelectorAll('.pbg-m').forEach((el) => live.observe(el));
    return () => {
      io.disconnect();
      live.disconnect();
    };
  }, []);

  // Gentle parallax on the background mandalas.
  useEffect(() => {
    const root = rootRef.current;
    if (root === null || reducedMotion()) return undefined;
    const items: HTMLElement[] = [];
    root.querySelectorAll<HTMLElement>('.pbg-m').forEach((el) => items.push(el));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      items.forEach((el) => {
        const host = el.parentElement;
        if (host === null) return;
        const r = host.getBoundingClientRect();
        if (r.bottom < -400 || r.top > vh + 400) return;
        const d = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(d * Number(el.dataset.speed || 0.06)).toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (raf === 0) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="pbg">
      <link rel="preload" as="image" href="/images/purposebased/hero-bg.webp" fetchPriority="high" />
      <MandalaDefs />
      <div className="pbg-shimmer" aria-hidden="true" />

      {/* 1. HERO */}
      <section className="pbg-hero" aria-labelledby="pbg-title">
        <div className="pbg-sky" aria-hidden="true">
          <div className="pbg-hero-img" />
          <div className="pbg-hero-veil" />
          <Mandala id="e" className="pbg-hero-rings" />
        </div>
        <div className="pbg-col pbg-hero-col">
          <h1 className="pbg-h1" id="pbg-title">
            <span>{trx("Find your superpower.")}</span> <em>{trx("The world needs it.")}</em>
          </h1>
          <p className="pbg-lead">
            {trx("Discover your strengths, match them to careers, then try small missions to see how the work feels.")}</p>
          {janOffer && (
            <p className="pbg-jan">
              <strong>{trx("Premium is free all of January.")}</strong>
              <span>{trx("On the stores now.")}</span>
              <em>{trx("To show our commitment to “impact as the best profit”, we’ve made the full app free all of January, so everyone can start the year growing. We’re convinced this is highly impactful, so we made it free in the month when people are most ready to reflect, learn about themselves and become a better version of themselves.")}</em>
            </p>
          )}
          <StoreButtons campaign="landing" place="hero" className="pbg-stores" />
          <p className="pbg-hero-notes">
            <strong>{trx("Free to start. No account required.")}</strong>
            <span>{trx("Your answers stay on your phone.")}</span>
          </p>
          <ul className="pbg-feats">
            <li><b>{trx("Career Match")}</b><span>{trx("Careers that fit you")}</span></li>
            <li><b>{trx("Missions")}</b><span>{trx("Try the work first")}</span></li>
            <li><b>{trx("Your story so far")}</b><span>{trx("See your own pattern")}</span></li>
          </ul>
          <div className="pbg-shots" aria-label={tr("Screens from the PurposeBased app")}>
            <img src="/images/manual/careers-list.webp" alt={tr("Career Match in the app")} width={800} height={1638} decoding="async" />
            <img src="/images/manual/tab-missions.webp" alt={tr("Missions in the app")} width={800} height={1638} decoding="async" />
            <img src="/images/manual/tab-you.webp" alt={tr("Your strengths in the app")} width={800} height={1638} decoding="async" />
          </div>
          <p className="pbg-langs">{trx("Available in six languages on iPhone.")}</p>
          <p className="pbg-manual"><a href="/purposebased/manual">{trx("Read the user manual")}</a></p>
        </div>
      </section>

      {/* 1b. ONE REAL SCREEN (short page only, shown once APP_SCREEN_SRC is set) */}
      {APP_SCREEN_SRC && (
        <section className="pbg-only-short pbg-sec pbg-screen-sec">
          <div className="pbg-col">
            <figure className="pbg-screen">
              <img src={APP_SCREEN_SRC} alt={APP_SCREEN_ALT} width={645} height={1398} loading="lazy" decoding="async" />
              <figcaption>{APP_SCREEN_CAPTION}</figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* 3. THREE BENEFITS */}
      <section className="pbg-not-short pbg-sec pbg-sec-first">
        <Bg id="b" cls="pbg-m-b" speed={-0.05} motion="back" />
        <div className="pbg-col pbg-col-wide">
          <Ripple />
          <h2 className="pbg-label pbg-center">{trx("What the app does")}</h2>
          <div className="pbg-benefits">
            {BENEFITS.map((x, k) => (
              <div key={x.name} className="pbg-benefit pbg-r" style={{ transitionDelay: `${k * 0.12}s` }}>
                <svg viewBox="-28 -28 56 56" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.300" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
                <div>
                  <h3>{x.name}</h3>
                  <p>{x.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE FIVE LEVELS */}
      <section className="pbg-not-short pbg-sec">
        <Bg id="c" cls="pbg-m-c" speed={0.06} />
        <div className="pbg-col">
          <Ripple />
          <p className="pbg-label pbg-center">{trx("The five levels")}</p>
          <h2 className="pbg-h2 pbg-center pbg-r">{trx("Your path, in five levels")}</h2>
          <div className="pbg-r"><LevelMap /></div>
          <p className="pbg-under pbg-r">{trx("One system. Five levels. Start with the first.")}</p>
        </div>
      </section>

      {/* 5. WHY PURPOSE MATTERS */}
      <section className="pbg-not-short pbg-sec pbg-why">
        <div className="pbg-col pbg-col-wide">
          <Ripple />
          <h2 className="pbg-label pbg-center">{trx("Why purpose matters")}</h2>
          <div className="pbg-why-grid">
            <Stat />
            <div className="pbg-why-iki">
              <Ikigai />
              <p className="pbg-caption pbg-r">
                {trx("The Japanese idea of a reason for being sits where all four meet. PurposeBased helps you find that spot.")}</p>
            </div>
          </div>
          <figure className="pbg-bigq pbg-r">
            <svg viewBox="0 0 120 44" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {[16, 38, 60, 82, 104].map((x, k) => (
                <g key={x} opacity={k === 0 ? 1 : .45}>
                  <circle cx={x} cy="12" r="6" fill={k === 0 ? 'currentColor' : 'none'} strokeWidth="1.4" />
                  <path d={`M${x - 10},40C${x - 10},28 ${x + 10},28 ${x + 10},40`} fill={k === 0 ? 'currentColor' : 'none'} strokeWidth="1.4" />
                </g>
              ))}
            </svg>
            <blockquote>
              {trx("Only 1 in 5 employees worldwide feel engaged at work.")}</blockquote>
            <figcaption>{trx("Gallup, State of the Global Workplace, 2026")}</figcaption>
          </figure>
          <figure className="pbg-bigq pbg-bigq-2 pbg-r">
            <svg viewBox="0 0 120 44" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4,40H116" strokeWidth=".8" opacity=".5" />
              <path d="M10,10C40,10 50,34 110,34" strokeWidth="1.6" opacity=".5" />
              <path d="M10,34C40,34 50,10 110,10" strokeWidth="1.6" />
              <path d="M100,6L110,10L102,17" strokeWidth="1.6" />
            </svg>
            <blockquote>
              {trx("Workers can expect 39% of their skills to change or become outdated by 2030.")}</blockquote>
            <figcaption>{trx("World Economic Forum, Future of Jobs Report, 2025")}</figcaption>
          </figure>
        </div>
      </section>

      {/* 2. THE CAREER EXAMPLE */}
      <section className="pbg-sec pbg-ex">
        <Bg id="a" cls="pbg-m-a" speed={0.05} />
        <div className="pbg-col pbg-col-wide">
          <Ripple />
          <p className="pbg-label pbg-center">{trx("An example from the app")}</p>
          <CareerExample />
        </div>
      </section>

      {/* 2b. STORE ACTION AGAIN (short page only) */}
      <section className="pbg-only-short pbg-sec pbg-short-cta">
        <div className="pbg-col pbg-center">
          <p className="pbg-short-cta-line">{trx("See every career like this, then try a small task in the app.")}</p>
          <StoreButtons campaign="landing" place="short_repeat" style={{ justifyContent: 'center' }} />
          <p className="pbg-small">{trx("Free to start. No account required. Your answers stay on your phone.")}</p>
        </div>
      </section>

      {/* 6. THE QUIZ GAME */}
      <section className="pbg-not-short pbg-sec">
        <div className="pbg-col">
          <p className="pbg-label">{trx("Play")}</p>
          <h2 className="pbg-h2 pbg-r">{trx("How well do you know the oldest advice there is?")}</h2>
          <Quiz />
        </div>
      </section>

      {/* 7. PRIVATE AND HUMANE */}
      <section className="pbg-sec">
        <Bg id="a" cls="pbg-m-e" speed={0.06} motion="back" />
        <div className="pbg-col">
          <div className="pbg-plate pbg-r">
            <Shield />
            <h2 className="pbg-h2">{trx("Totally private. No account.")}</h2>
            <p className="pbg-plate-lead">{trx("We don’t sell or see your information.")}</p>
            <Ripple />
            <p>{trx("PurposeBased is made by HumanBased, a social enterprise in Copenhagen.")}</p>
            <p>{trx("Our profit serves the mission: helping people through this technological transition, purposefully.")}</p>
          </div>
        </div>
      </section>

      {/* 8. PLANS */}
      <section className="pbg-sec">
        <Bg id="c" cls="pbg-m-f" speed={-0.05} />
        <div className="pbg-col pbg-col-mid">
          <h2 className="pbg-h2 pbg-center pbg-r">{trx("Choose your plan")}</h2>
          <div className="pbg-tiers">
            <div className="pbg-tier pbg-r">
              <h3 className="pbg-tier-name">{trx("Based")}</h3>
              <p className="pbg-tier-tag is-free">{trx("Free, always")}</p>
              <ul className="pbg-tier-list">
                {[tr("Your purpose sentence"), tr("Reading questions and card summaries"), tr("Browse and compare careers: pay, entry and a typical day"), tr("Your head start for each career, in one line"), tr("Reward ladder"), tr("5 career reactions a day"), tr("One mission at a time"), tr("Lessons and quizzes"), tr("Journal"), tr("Share cards"), tr("Reminders")].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <div className="pbg-tier pbg-tier-featured pbg-r">
              <Mandala id="b" className="pbg-tier-art" />
              <h3 className="pbg-tier-name">{trx("Blissed")}</h3>
              <p className="pbg-tier-tag is-premium">{trx("Premium")}</p>
              <p className="pbg-tier-note">{trx("Everything in Based, plus:")}</p>
              <ul className="pbg-tier-list">
                {[tr("Weekly review: your week on one page"), tr("Your top five directions"), tr("Fit numbers for every career"), tr("Path stages and an action plan"), tr("A deeper profile"), tr("Day-to-day check"), tr("Several missions at the same time"), tr("No waiting between cards"), tr("Unlimited career reactions, and the careers you ruled out"), tr("Everything the app has learned about you"), tr("Your head start and pull, in detail"), tr("Edit your criteria")].map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="pbg-after">
            <p className="pbg-after-p pbg-r">
              {trx("Prices depend on your country. We’ve made them lower in smaller economies so everyone can afford it. Just press your store to see your price.")}</p>
            <StoreButtons campaign="landing" place="plans" className="pbg-stores" />
            <div className="pbg-helps">
              <div className="pbg-help pbg-r">
                <svg viewBox="-24 -24 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.300" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M-19,-3V-17H-5L19,7L5,21Z" />
                  <circle cx="-12.500" cy="-10.500" r="2.300" />
                  <path d="M-3,9L7,-1" strokeWidth="1.100" />
                  <circle cx="-2" cy="1" r="2" strokeWidth="1.100" /><circle cx="6" cy="7" r="2" strokeWidth="1.100" />
                  <path d="M-19,-17L-23,-21" strokeDasharray="1.500 2.500" />
                </svg>
                <h3>{trx("50% off")}</h3>
                <p>
                  {trx("Students, seniors and unemployed people get 50% off.")}{' '}
                  <a href="mailto:support@humanbased.org?subject=50%25%20discount%20request">{trx("Email us")}</a> {trx("proof of your status and we’ll send you a discount code.")}</p>
              </div>
              <div className="pbg-help pbg-r">
                <svg viewBox="-24 -24 48 48" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.300" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M0,-6C-6,-10 -14,-10 -20,-7V15C-14,12 -6,12 0,16C6,12 14,12 20,15V-7C14,-10 6,-10 0,-6ZM0,-6V16" />
                  <path d="M-15,-2C-11,-3.500 -7,-3 -4,-1.500M-15,4C-11,2.500 -7,3 -4,4.500M4,-1.500C7,-3 11,-3.500 15,-2M4,4.500C7,3 11,2.500 15,4" strokeWidth=".8" opacity=".7" />
                  <path d="M0,-12V-20M-7,-13L-11,-19M7,-13L11,-19" strokeWidth="1.100" />
                </svg>
                <h3>{trx("Scholarship")}</h3>
                <p>
                  {trx("Can’t afford it at all?")}{' '}
                  <a href="mailto:support@humanbased.org?subject=Scholarship%20application">{trx("Write to us")}</a> {trx("with your story and apply for free premium access through our scholarship fund.")}</p>
              </div>
            </div>
            <p className="pbg-after-p pbg-r">
              {trx("This is part of our business model as a social enterprise. Our measure of success is social impact, so we do our best to get PurposeBased to as many people as we can. Those who can pay keep the operation running, and that’s what lets us give it to those who can’t.")}</p>
            <blockquote className="pbg-thanks pbg-r">
              {trx("When you use our products and services, you’re not only investing in yourself. You’re investing in a greater cause, and indirectly helping other people grow. Thank you for your support.")}</blockquote>
            <p className="pbg-manual pbg-r">{trx("Every plan comes with a user’s manual, so you get the most out of the app from day one.")}</p>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="pbg-sec">
        <Bg id="d" cls="pbg-m-g" speed={0.05} />
        <div className="pbg-col">
          <h2 className="pbg-label">{trx("Questions")}</h2>
          <div className="pbg-faq">
            {FAQ.map((x) => <FaqItem key={x.q} q={x.q} a={x.a} startOpen={x.open === true} />)}
          </div>
        </div>
      </section>

      {/* 10. FINAL */}
      <section className="pbg-sec pbg-final">
        <Bg id="a" cls="pbg-m-h" speed={0.04} />
        <div className="pbg-col">
          <span className="pbg-final-iris" aria-hidden="true"><img src="/images/pb-logo-iris-192.webp" alt="" width="96" height="96" loading="lazy" /></span>
          <h2 className="pbg-h2 pbg-final-h pbg-r">
            <span>{trx("Your calling is your superpower.")}</span> <em>{trx("Find it, and follow it.")}</em>
          </h2>
          <p className="pbg-final-sub pbg-r">{trx("Start for free with PurposeBased.")}</p>
          <StoreButtons campaign="landing" place="final" className="pbg-stores" />
          <nav className="pbg-find" aria-label={tr("Find us on")}>
            <p className="pbg-find-h">{trx("Find us on")}</p>
            <ul>
              {FIND_US.map((f) => (
                <li key={f.name}>
                  <a href={f.url} target="_blank" rel="noopener noreferrer" aria-label={f.name}>
                    <span className="pbg-find-ic" style={{ ['--g' as string]: FIND_GLOW[f.name] }}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        {f.name === 'Instagram' && <defs><radialGradient id="pbg-ig" cx="30%" cy="107%" r="140%"><stop offset="0" stopColor="#FFDD55" /><stop offset=".1" stopColor="#FFDD55" /><stop offset=".5" stopColor="#FF543E" /><stop offset="1" stopColor="#C837AB" /></radialGradient></defs>}
                        {f.name === 'TikTok' && <><path className="pbg-tt1" fill="#25F4EE" d={f.d} /><path className="pbg-tt2" fill="#FE2C55" d={f.d} /></>}
                        <path fill={f.name === 'Instagram' ? 'url(#pbg-ig)' : FIND_COLOR[f.name]} d={f.d} />
                      </svg>
                    </span>
                    <span className="pbg-find-n">{f.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* 11. REFERENCES */}
      <section className="pbg-refs">
        <div className="pbg-col">
          <p className="pbg-label">{trx("References")}</p>
          <p>
            {trx("Gallup. (2026).")}{' '}<i>{trx("State of the global workplace: 2026 report")}</i>{trx(". Gallup, Inc.")}{' '}
            <a href="https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx" target="_blank" rel="noopener noreferrer">{trx("https://www.gallup.com/workplace/349484/state-of-the-global-workplace.aspx")}</a>
          </p>
          <p>
            {trx("Making Caring Common. (2023).")}{' '}<i>{trx("On edge: Understanding and preventing young adults’ mental health challenges")}</i>{trx(". Harvard Graduate School of Education.")}{' '}
            <a href="https://mcc.gse.harvard.edu/reports/on-edge" target="_blank" rel="noopener noreferrer">{trx("https://mcc.gse.harvard.edu/reports/on-edge")}</a>
          </p>
          <p>
            {trx("U.S. Bureau of Labor Statistics. (2025). Architects. In")}{' '}<i>{trx("Occupational outlook handbook")}</i>.{' '}
            <a href="https://www.bls.gov/ooh/architecture-and-engineering/architects.htm" target="_blank" rel="noopener noreferrer">{trx("https://www.bls.gov/ooh/architecture-and-engineering/architects.htm")}</a>
          </p>
          <p>
            {trx("U.S. Bureau of Labor Statistics. (2025). Graphic designers. In")}{' '}<i>{trx("Occupational outlook handbook")}</i>.{' '}
            <a href="https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm" target="_blank" rel="noopener noreferrer">{trx("https://www.bls.gov/ooh/arts-and-design/graphic-designers.htm")}</a>
          </p>
          <p>
            {trx("World Economic Forum. (2025).")}{' '}<i>{trx("The future of jobs report 2025")}</i>.{' '}
            <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/" target="_blank" rel="noopener noreferrer">{trx("https://www.weforum.org/publications/the-future-of-jobs-report-2025/")}</a>
          </p>
        </div>
      </section>
      <div className="pbg-dusk" aria-hidden="true" />

      <style>{`
        .pbg {
          --paper: #FDFAF3; --paper2: #F8F1E1; --card: #FFFEFA; --ink: #0A1628; --body: #2B374E; --muted: #5A6373;
          --gold: #C4A85A; --goldtxt: #8A6A1F; --goldbig: #8A6A1F; --amber: #B85C2A; --line: rgba(10,22,40,.13);
          --mand: #A07C26; --mand-op: .55; --night: #0A1628; --night2: #13264A;
          --lh-ink: #0A1628; --lh-fill: #FFFDF6; --dusk1: #F3D3A2; --dusk2: #C98B6E; --dusk3: #3D3A60;
          --hh: 300px;
          position: relative; overflow: hidden; color: var(--body);
          background: linear-gradient(180deg, transparent 0, transparent calc(var(--hh) * .57), var(--paper) var(--hh), var(--paper) 14%, var(--paper2) 34%, var(--paper) 52%, var(--paper2) 74%, var(--paper) 100%);
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px; line-height: 1.65;
        }
        .pbg *, .pbg *::before, .pbg *::after { box-sizing: border-box; }
        :where(.pbg) p { margin: 0; }
        :where(.pbg) :where(h1, h2, h3) { margin: 0; }
        .pbg-defs { position: absolute; width: 0; height: 0; overflow: hidden; }
        .pbg-col { position: relative; z-index: 2; max-width: 588px; margin: 0 auto; padding: 0 24px; }
        .pbg-sec { position: relative; padding: 72px 0 16px; }
        .pbg-sec-first, :root.pbg-v-short .pbg-ex { padding-top: 40px; }
        .pbg-center { text-align: center; }

        /* light on the page: a slow shimmer */
        .pbg-shimmer { position: absolute; inset: calc(var(--hh) + 40px) 0 0 0; pointer-events: none; z-index: 0; opacity: .55;
          background-image: radial-gradient(ellipse 46% 34% at 50% 50%, rgba(255,255,255,.8), rgba(255,255,255,0) 70%), radial-gradient(ellipse 40% 46% at 50% 50%, rgba(255,246,214,.55), rgba(255,255,255,0) 70%);
          background-size: 620px 520px, 890px 760px; animation: pbg-drift 60s linear infinite; }
        @keyframes pbg-drift { from { background-position: 0 0, 0 0; } to { background-position: 620px 520px, -890px 760px; } }

        /* mandalas */
        .pbg-m { position: absolute; z-index: 1; pointer-events: none; color: var(--mand); opacity: var(--mand-op); }
        .pbg-m svg { display: block; width: 100%; height: 100%; will-change: transform; }
        .pbg-m-turn { animation: pbg-turn 260s linear infinite; }
        .pbg-m-back { animation: pbg-turn 320s linear infinite reverse; }
        .pbg-js .pbg-m:not(.is-live) { visibility: hidden; }
        .pbg-js .pbg-m:not(.is-live) svg { animation: none; will-change: auto; }
        @keyframes pbg-turn { to { transform: rotate(360deg); } }
        @keyframes pbg-breathe { 0%, 100% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.06) rotate(4deg); } }
        .pbg-m-a { width: 620px; height: 620px; right: -350px; top: 150px; }
        .pbg-m-b { width: 600px; height: 600px; left: -330px; top: 10px; }
        .pbg-m-c { width: 620px; height: 620px; right: -320px; top: 60px; }
        .pbg-m-e { width: 600px; height: 600px; left: -320px; top: -40px; }
        .pbg-m-f { width: 620px; height: 620px; right: -330px; top: 10px; }
        .pbg-m-g { width: 600px; height: 600px; left: -330px; top: 60px; }
        .pbg-m-h { width: 700px; height: 700px; left: 50%; margin-left: -350px; top: -90px; opacity: calc(var(--mand-op) * .8); }
        .pbg-m-b, .pbg-m-e, .pbg-m-g { opacity: calc(var(--mand-op) * .78); }

        /* type */
        .pbg-eyebrow, .pbg-label { font-size: 14.500px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #7A5A12; margin: 0 0 14px; }
        .pbg-h1, .pbg-h2, .pbg-h3 { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; color: var(--ink); margin: 0; text-wrap: balance; }
        .pbg-h1 { font-size: clamp(34px, 10.6vw, 62px); line-height: 1.02; letter-spacing: -.014em; }
        .pbg-h1 span, .pbg-h1 em { display: block; }
        .pbg-h1 em, .pbg-h2 em { font-style: italic; color: var(--goldbig); }
        .pbg-h2 { font-size: 34px; line-height: 1.1; letter-spacing: -.008em; margin-bottom: 22px; }
        h2.pbg-label { font-family: inherit; }
        :where(.pbg) a { color: var(--goldtxt); text-underline-offset: 3px; }
        .pbg-ripple { display: block; width: 124px; height: 25px; margin: 0 auto 22px; color: var(--gold); }

        /* reveal */
        .pbg-js .pbg-r { opacity: 0; transform: translateY(18px); transition: opacity .9s ease, transform .9s cubic-bezier(.2,.7,.2,1); }
        .pbg-js .pbg-r.in { opacity: 1; transform: none; }

        /* buttons */
        .pbg-btn { font: inherit; font-size: 15px; font-weight: 600; letter-spacing: .02em; color: #FFFDF6; background: var(--ink); border: 0; border-radius: 999px; padding: 13px 26px; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; box-shadow: 0 6px 18px -8px rgba(10,22,40,.6); }
        .pbg-btn:hover { transform: translateY(-2px); }
        .pbg-btn:focus-visible, .pbg-link-btn:focus-visible, .pbg-faq-q:focus-visible, .pbg-mini-btn:focus-visible, .pbg-bubble:focus-visible, .pbg-card:focus-visible, .pbg a:focus-visible { outline: 2px solid var(--amber); outline-offset: 3px; }
        .pbg-btn-gold { color: #0A1628; background: linear-gradient(180deg, #F0D488, #C9A64E); box-shadow: 0 8px 22px -8px rgba(240,212,136,.7); }
        .pbg-link-btn { display: block; margin: 16px auto 0; font: inherit; font-size: 14px; color: inherit; background: none; border: 0; padding: 6px 10px; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; opacity: .8; }

        /* store badges: the shared component, side by side */
        .pbg .pbsb-row { --bh: clamp(40px, 12.600vw, 52px); flex-direction: row; flex-wrap: nowrap; justify-content: center; align-items: center; gap: 12px; width: auto; align-self: auto; }
        .pbg .pbsb-row.pbg-stores-sm { --bh: clamp(38px, 11vw, 44px); }
        .pbg .pbg-quiz .pbsb-row { --bh: clamp(32px, 10vw, 46px); }
        .pbg .pbsb-soon { color: var(--muted); }
        .pbg .pbsb-badge:focus-visible { outline-color: var(--amber); }

        /* 1. hero: the night nav dawns into the paper */
        .pbg-hero { position: relative; padding: 0 0 8px; }
        .pbg-sky { position: absolute; left: 0; right: 0; top: 0; height: calc(var(--hh) + 30px); overflow: hidden;
          -webkit-mask-image: linear-gradient(180deg, transparent 0, rgba(0,0,0,.35) 9%, #000 24%, #000 80%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, rgba(0,0,0,.35) 9%, #000 24%, #000 80%, transparent 100%); }
        .pbg-sky::before { content: ''; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(10,22,40,0) 0, rgba(10,22,40,0) calc(var(--hh) * .34), rgba(226,170,110,.5) calc(var(--hh) * .57), #F1CF9E calc(var(--hh) * .72), #F9EACD calc(var(--hh) * .85), var(--paper) var(--hh)); }
        .pbg-hero-img { position: absolute; left: 50%; top: 0; width: min(100%, 1920px); height: calc(var(--hh) * .85); transform: translateX(-50%);
          background: url('/images/purposebased/hero-bg.webp') 56% 30% / cover no-repeat;
          --fy: linear-gradient(180deg, transparent 0, rgba(0,0,0,.1) 4%, rgba(0,0,0,.45) 10%, rgba(0,0,0,.85) 16%, #000 21%, #000 56%, rgba(0,0,0,.86) 63%, rgba(0,0,0,.6) 71%, rgba(0,0,0,.32) 80%, rgba(0,0,0,.1) 91%, transparent 100%);
          --fx: linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%);
          -webkit-mask-image: var(--fy); mask-image: var(--fy); -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }
        .pbg-hero-veil { position: absolute; inset: 0; background: radial-gradient(60% 34% at 30% 52%, rgba(255,214,140,.34), rgba(255,214,140,0) 70%); mix-blend-mode: screen; animation: pbg-flare 9s ease-in-out infinite; }
        .pbg-only-short { display: none; }
        :root.pbg-v-short .pbg-only-short { display: block; }
        :root.pbg-v-short .pbg-not-short { display: none; }
        :root.pbg-v-short.pbg-os-android .pbg-hero .pbsb-play,
        :root.pbg-v-short.pbg-os-android .pbg-short-cta .pbsb-play { order: -1; }
        .pbg-short-cta { padding-top: 8px; }
        .pbg-short-cta .pbg-small { font-size: 14px; line-height: 1.5; color: #4a5568; margin: 14px 0 0; }
        .pbg-short-cta-line { font-family: 'Cormorant Garamond', serif; font-size: 24px; line-height: 1.3; color: #0A1628; margin: 0 0 18px; }
        .pbg-screen { margin: 0 auto; max-width: 280px; text-align: center; }
        .pbg-screen img { width: 100%; height: auto; border-radius: 22px; box-shadow: 0 24px 60px rgba(10,22,40,.22); }
        .pbg-screen figcaption { font-size: 14px; line-height: 1.5; color: #4a5568; margin-top: 14px; }
        .pbg-mw1 { stroke-width: 0.45px; } .pbg-mw2 { stroke-width: 0.6px; } .pbg-mw3 { stroke-width: 0.8px; }
        .pbg-hero-rings .pbg-mw1 { stroke-width: 0.72px; } .pbg-hero-rings .pbg-mw2 { stroke-width: 0.96px; } .pbg-hero-rings .pbg-mw3 { stroke-width: 1.28px; }
        .pbg-quiz-art .pbg-mw1 { stroke-width: 0.68px; } .pbg-quiz-art .pbg-mw2 { stroke-width: 0.9px; } .pbg-quiz-art .pbg-mw3 { stroke-width: 1.2px; }
        .pbg-tier-art .pbg-mw1 { stroke-width: 0.77px; } .pbg-tier-art .pbg-mw2 { stroke-width: 1.02px; } .pbg-tier-art .pbg-mw3 { stroke-width: 1.36px; }
        .pbg-hero-rings { position: absolute; width: 520px; height: 520px; left: calc(50% - 132px - 260px); top: -110px; color: #FFE6AE; opacity: .3; --mw: 1.6; animation: pbg-breathe 14s ease-in-out infinite; }
        @keyframes pbg-flare { 0%, 100% { opacity: .6; } 50% { opacity: 1; } }
        .pbg-jan { margin: 22px 0 18px; display: flex; flex-direction: column; gap: 4px; align-items: center; }
        .pbg-jan strong { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: clamp(32px, 9.4vw, 50px); line-height: 1.1; font-weight: 600; color: #7A5A12; }
        .pbg-jan span { font-size: 15px; letter-spacing: .08em; text-transform: uppercase; color: #0A1628; font-weight: 600; }
        .pbg-jan em { font-style: normal; font-size: 15px; line-height: 1.5; color: var(--body); max-width: 28em; margin-top: 8px; }
        .pbg-feats { list-style: none; margin: 26px auto 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; max-width: 480px; }
        .pbg-feats li { display: flex; flex-direction: column; gap: 3px; padding: 12px 8px; border-radius: 14px; background: rgba(255,255,255,.7); border: 1px solid rgba(122,90,18,.22); }
        .pbg-feats b { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 18px; line-height: 1.15; color: #7A5A12; }
        .pbg-feats span { font-size: 13px; line-height: 1.35; color: var(--muted); }
        .pbg-shots { display: flex; gap: 10px; justify-content: center; margin: 26px auto 0; max-width: 520px; }
        .pbg-shots img { width: 31%; height: auto; border-radius: 18px; box-shadow: 0 18px 40px rgba(10,22,40,.22); }
        .pbg-shots img:nth-child(2) { transform: translateY(-14px); }
        .pbg-find { margin: 46px auto 0; max-width: 560px; }
        .pbg-find-h { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 26px; font-weight: 600; color: #0A1628; margin: 0 0 18px; }
        .pbg-find ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px 6px; }
        .pbg-find li { isolation: isolate; }
        .pbg-find a { display: flex; flex-direction: column; align-items: center; gap: 10px; text-decoration: none; color: #0A1628; min-height: 44px; outline: none; -webkit-tap-highlight-color: transparent; }
        .pbg-find-ic { position: relative; display: grid; place-items: center; width: 62px; height: 62px; border-radius: 50%; background: #fff; box-shadow: 0 1px 0 rgba(10,22,40,.04), 0 6px 16px -8px rgba(10,22,40,.35); transition: transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease; }
        .pbg-find-ic::before { content: ''; position: absolute; inset: -5px; border-radius: 50%; background: var(--g); opacity: 0; filter: blur(12px); transition: opacity .3s ease; z-index: -1; }
        .pbg-find-ic svg { width: 30px; height: 30px; display: block; transition: transform .35s cubic-bezier(.34,1.56,.64,1); }
        .pbg-find-n { position: relative; font-size: 13px; font-weight: 600; letter-spacing: .04em; color: #5b5240; padding-bottom: 4px; transition: color .3s ease; }
        .pbg-find-n::after { content: ''; position: absolute; left: 50%; right: 50%; bottom: 0; height: 1.5px; background: var(--g); transition: left .3s ease, right .3s ease; }
        .pbg-find a:hover .pbg-find-ic, .pbg-find a:focus-visible .pbg-find-ic { transform: translateY(-6px) scale(1.08); box-shadow: 0 0 0 1.5px var(--g), 0 14px 26px -10px rgba(10,22,40,.5); }
        .pbg-find a:hover .pbg-find-ic::before, .pbg-find a:focus-visible .pbg-find-ic::before { opacity: .5; }
        .pbg-find a:hover .pbg-find-ic svg, .pbg-find a:focus-visible .pbg-find-ic svg { transform: rotate(-8deg) scale(1.08); }
        .pbg-find a:hover .pbg-find-n, .pbg-find a:focus-visible .pbg-find-n { color: #0A1628; }
        .pbg-find a:hover .pbg-find-n::after, .pbg-find a:focus-visible .pbg-find-n::after { left: 0; right: 0; }
        .pbg-find a:active .pbg-find-ic { transform: translateY(0) scale(.9); transition-duration: .08s; box-shadow: 0 0 0 1.5px var(--g), 0 3px 8px -4px rgba(10,22,40,.5); }
        .pbg-find a:active .pbg-find-ic svg { transform: scale(.92); transition-duration: .08s; }
        .pbg-find a:focus-visible .pbg-find-ic { outline: 2px solid #7A5A12; outline-offset: 3px; }
        .pbg-tt1, .pbg-tt2 { transition: transform .3s ease; }
        .pbg-find a:hover .pbg-tt1, .pbg-find a:focus-visible .pbg-tt1 { transform: translate(-.6px, -.5px); }
        .pbg-find a:hover .pbg-tt2, .pbg-find a:focus-visible .pbg-tt2 { transform: translate(.6px, .5px); }
        @media (prefers-reduced-motion: reduce) { .pbg-find *, .pbg-find-ic::before { transition: none !important; } }
        @media (min-width: 700px) { .pbg-find ul { grid-template-columns: repeat(6, 1fr); } }
        .pbg-manual { margin: 10px 0 0; font-size: 15px; } .pbg-manual a { color: #7A5A12; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        .pbg-langs { margin: 22px 0 0; font-size: 16px; font-weight: 600; color: #7A5A12; }
        .pbg-hero-col { padding-top: calc(var(--hh) * .77); text-align: center; }
        .pbg-hero-col > * { animation: pbg-rise .8s cubic-bezier(.2,.7,.2,1) both; }
        .pbg-hero-col > *:nth-child(2) { animation-delay: .1s; } .pbg-hero-col > *:nth-child(3) { animation-delay: .2s; } .pbg-hero-col > *:nth-child(4) { animation-delay: .3s; }
        .pbg-lead { max-width: 30em; margin: 14px auto 0; font-size: 17px; line-height: 1.5; color: var(--body); text-wrap: pretty; }
        .pbg .pbg-stores { margin-top: 22px; }
        .pbg-hero-notes { margin-top: 16px; font-size: 14px; line-height: 1.55; color: var(--muted); }
        .pbg-hero-notes strong, .pbg-hero-notes span { display: block; }
        .pbg-hero-notes strong { font-weight: 600; color: var(--ink); }


        /* 2. the career example */
        .pbg-cards { display: grid; gap: 16px; margin-top: 4px; }
        .pbg-card { position: relative; display: flex; flex-direction: column; width: 100%; padding: 0; margin: 0; text-align: left; font: inherit; color: inherit; cursor: pointer; border-radius: 22px; background: var(--card); border: 1px solid rgba(10,22,40,.16);
          box-shadow: inset 0 1px 0 #fff, 0 26px 46px -34px rgba(10,22,40,.55); transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s ease, box-shadow .35s ease; -webkit-tap-highlight-color: transparent; }
        .pbg-card:hover { transform: translateY(-3px); border-color: var(--gold); }
        .pbg-card:active { transform: scale(.985); }
        .pbg-card-art svg { display: block; width: 100%; height: auto; max-height: 112px; }
        .pbg-card-art { display: block; border-radius: 21px 21px 0 0; overflow: hidden; background: linear-gradient(180deg, #FFFDF6, #F9F0DA); border-bottom: 1px solid var(--line); }
        .pbg-art { display: block; width: 100%; height: auto; }
        .pbg-art-text text { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 8.500px; letter-spacing: .06em; fill: #8A6A1F; stroke: none; }
        .pbg-art-text .pbg-art-room { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 11.500px; letter-spacing: .02em; fill: #2B374E; }
        .pbg-art-text .pbg-art-aa { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 24px; font-weight: 600; letter-spacing: 0; fill: #0A1628; }
        .pbg-art-twinkle { animation: pbg-twinkle 3.600s ease-in-out infinite; }
        .pbg-art-beam { opacity: .7; transition: opacity .8s ease; }
        .pbg-art-rays path { opacity: .75; }
        .pbg-art-pencil { animation: pbg-sketch 3.400s ease-in-out infinite; }
        @keyframes pbg-sketch { 0%, 100% { transform: translate(0, 0); } 30% { transform: translate(-2.500px, 1.200px); } 60% { transform: translate(1.500px, -1px); } }
        .pbg-art-circled { stroke-dasharray: 1; stroke-dashoffset: 0; }
        .pbg-card.is-picked .pbg-art-beam { opacity: 1; animation: pbg-beam 3.200s ease-in-out infinite .9s; }
        .pbg-card.is-picked .pbg-art-rays path { opacity: 1; stroke-dasharray: 1; animation: pbg-draw 1.100s ease both; }
        .pbg-card.is-picked .pbg-art-rays path:nth-child(2) { animation-delay: .1s; } .pbg-card.is-picked .pbg-art-rays path:nth-child(3) { animation-delay: .2s; } .pbg-card.is-picked .pbg-art-rays path:nth-child(4) { animation-delay: .3s; }
        .pbg-card.is-picked .pbg-art-circled { animation: pbg-draw .9s ease both; }
        .pbg-card.is-picked .pbg-art-swatches rect { transform-box: fill-box; transform-origin: center; animation: pbg-swatch .5s cubic-bezier(.3,1.600,.5,1) both; }
        .pbg-card.is-picked .pbg-art-leaf1, .pbg-card.is-picked .pbg-art-leaf2 { animation: pbg-fill 1.200s ease both; }
        @keyframes pbg-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @keyframes pbg-beam { 0%, 100% { opacity: 1; } 50% { opacity: .6; } }
        @keyframes pbg-swatch { from { transform: scale(.4); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes pbg-fill { from { fill-opacity: 0; } to { fill-opacity: 1; } }
        .pbg-card-body { display: flex; flex-direction: column; flex: 1; gap: 10px; padding: 16px 20px 18px; }
        .pbg-card-top { display: flex; align-items: center; gap: 12px; }
        .pbg-card-l { flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 21px; font-weight: 600; line-height: 1; color: #0A1628; background: radial-gradient(circle at 34% 28%, #FFF4CC, #E1BB5C 72%); animation: pbg-ring 2.600s ease-out infinite; }
        .pbg-card:nth-child(2) .pbg-card-l { animation-delay: -1.300s; }
        .pbg-card-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 27px; line-height: 1.08; color: var(--ink); }
        .pbg-card-task { display: block; font-size: 16px; line-height: 1.5; color: var(--body); }
        .pbg-card-cta { position: relative; margin-top: auto; display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 54px; padding: 10px 16px; border-radius: 999px; font-size: 16.500px; font-weight: 700; letter-spacing: .01em; color: #0A1628; background: linear-gradient(180deg, #F3DA92, #CDA94F); border: 1px solid #A47A1E; box-shadow: inset 0 1px 0 rgba(255,255,255,.6), 0 10px 22px -10px rgba(164,122,30,.9); transition: background .3s ease, color .3s ease; }
        .pbg-card-cta svg { width: 18px; height: 18px; flex: none; }
        .pbg .pbg-card:nth-child(2) .pbg-card-cta, .pbg .pbg-card:nth-child(2) .pbg-card-cta::after { animation-delay: -.8s; }
        .pbg-card-tick { position: absolute; top: 12px; right: 12px; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; color: #FFFDF6; background: var(--ink); box-shadow: 0 0 0 3px #F3D98C, 0 8px 18px -6px rgba(10,22,40,.7); transform: scale(0); opacity: 0; transition: transform .45s cubic-bezier(.3,1.700,.5,1), opacity .2s ease; }
        .pbg-card-tick svg { width: 20px; height: 20px; }
        .pbg-card.is-picked { border-color: #B8923A; box-shadow: inset 0 1px 0 #fff, 0 0 0 3px rgba(226,190,100,.55), 0 0 46px -4px rgba(236,200,110,.8), 0 26px 46px -34px rgba(10,22,40,.55); animation: pbg-burst .6s cubic-bezier(.3,1.500,.5,1) both; }
        .pbg-card.is-picked .pbg-card-tick { transform: scale(1); opacity: 1; }
        .pbg-card.is-picked .pbg-card-l, .pbg-card.is-other .pbg-card-l { animation: none; }
        .pbg-card.is-picked .pbg-card-cta { color: #FFFDF6; background: var(--ink); border-color: var(--ink); box-shadow: none; }
        .pbg-card.is-other .pbg-card-art { opacity: .6; transition: opacity .5s ease; }
        .pbg-card.is-other .pbg-card-cta { color: var(--ink); background: var(--card); border-color: var(--ink); box-shadow: none; }
        .pbg-card-pop { position: absolute; inset: -2px; border-radius: 23px; border: 2px solid #E9C66C; pointer-events: none; animation: pbg-cardpop .75s ease-out both; }
        @keyframes pbg-cardpop { 0% { transform: scale(.98); opacity: 1; } 100% { transform: scale(1.060, 1.080); opacity: 0; } }
        .pbg-ask { margin-top: 4px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-weight: 600; font-size: 28px; line-height: 1.16; color: var(--ink); text-wrap: balance; }
        .pbg-support { max-width: 36em; margin: 18px auto 24px; text-align: center; font-size: 17px; line-height: 1.55; color: var(--ink); text-wrap: pretty; }
        .pbg-support-lead { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 23px; line-height: 1.2; color: var(--ink); margin-bottom: 8px; text-wrap: balance; }
        .pbg-support-feature p { margin: 0; font-weight: 500; }
        .pbg-support-feature p + p { margin-top: 10px; }
        .pbg-support-feature p.pbg-sf-big { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 25px; font-weight: 700; line-height: 1.15; color: #7A5A12; }
        .pbg-support-feature { margin-top: 16px; padding: 13px 18px; border-radius: 16px; font-weight: 600; color: var(--ink); background: linear-gradient(180deg, rgba(240,212,136,.42), rgba(240,212,136,.2)); border: 1px solid rgba(164,122,30,.55); }
        .pbg-reveal { position: relative; max-width: 760px; margin: 28px auto 0; padding: 26px 18px 26px; border-radius: 24px; background: var(--card); border: 1px solid rgba(196,168,90,.6); box-shadow: inset 0 1px 0 #fff, 0 0 0 5px rgba(196,168,90,.12), 0 34px 60px -42px rgba(10,22,40,.6); text-align: center; animation: pbg-rise .6s ease both; }
        .pbg-reveal > * { animation: pbg-rise .6s ease both; }
        .pbg-reveal > *:nth-child(2) { animation-delay: .08s; } .pbg-reveal > *:nth-child(3) { animation-delay: .18s; } .pbg-reveal > *:nth-child(4) { animation-delay: .26s; } .pbg-reveal > *:nth-child(5) { animation-delay: .34s; } .pbg-reveal > *:nth-child(6) { animation-delay: .42s; }
        .pbg-reveal-k { font-size: 11.500px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--goldtxt); }
        .pbg-reveal-note { margin: 10px auto 0; max-width: 26em; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 23px; line-height: 1.26; color: var(--ink); text-wrap: pretty; }
        .pbg-cmp { width: 100%; margin-top: 10px; border-collapse: separate; border-spacing: 0; table-layout: fixed; text-align: left; }
        .pbg-cmp caption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .pbg-cmp thead th { padding: 11px 10px 10px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 19px; font-weight: 600; line-height: 1.1; color: var(--ink); vertical-align: bottom; border-bottom: 1px solid var(--ink); border-radius: 12px 12px 0 0; }
        .pbg-cmp-k th { padding: 14px 10px 2px; font-size: 10.500px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--goldtxt); text-align: center; }
        .pbg-cmp-k th::before, .pbg-cmp-k th::after { content: ''; display: inline-block; vertical-align: middle; width: 18px; height: 1px; margin: 0 8px; background: var(--gold); opacity: .7; }
        .pbg-cmp-v td { height: 1px; padding: 4px 3px 12px; font-size: 14.500px; line-height: 1.42; color: var(--body); vertical-align: top; border-bottom: 1px solid var(--line); overflow-wrap: break-word; }
        .pbg-cmp tbody tr:last-child td { border-bottom: 0; }
        .pbg-tone { display: block; height: 100%; padding: 8px 10px; border-radius: 10px; }
        .pbg-tone.is-good { background: #E3F1E6; color: #1F5130; }
        .pbg-tone.is-trade { background: #FBE3DD; color: #7A2E1E; }
        .pbg-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .pbg-legend { display: flex; justify-content: center; gap: 22px; margin-top: 20px; font-size: 13.500px; font-weight: 600; color: var(--ink); }
        .pbg-legend span { display: inline-flex; align-items: center; gap: 7px; }
        .pbg-legend i { width: 13px; height: 13px; border-radius: 50%; }
        .pbg-legend i.is-good { background: #BFE0C7; border: 1px solid #1F5130; }
        .pbg-legend i.is-trade { background: #F6C4B8; border: 1px solid #7A2E1E; }
        .pbg-cmp thead th.is-pick { background: linear-gradient(180deg, rgba(240,212,136,.5), rgba(240,212,136,.2)); }
        .pbg-cmp-src { margin-top: 14px; font-size: 12.500px; line-height: 1.55; color: var(--muted); text-wrap: pretty; }
        .pbg-reveal-clue { margin: 20px auto 20px; max-width: 24em; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-weight: 600; font-size: 23px; line-height: 1.24; color: var(--ink); text-wrap: balance; }

        /* 3. the three benefits */
        .pbg-benefits { display: grid; gap: 12px; }
        .pbg-benefit { display: flex; align-items: center; gap: 18px; padding: 18px 20px; border-radius: 20px; background: var(--card); border: 1px solid var(--line); box-shadow: inset 0 1px 0 #fff, 0 22px 40px -34px rgba(10,22,40,.5); }
        .pbg-benefit svg { flex: none; width: 72px; height: 72px; border-radius: 50%; color: var(--amber); background: radial-gradient(circle, rgba(196,168,90,.24), rgba(196,168,90,0) 72%); }
        .pbg-benefit h3 { margin: 0 0 3px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 26px; line-height: 1.08; color: var(--ink); }
        .pbg-benefit p { font-size: 15.500px; line-height: 1.5; }

        /* 4. the level map */
        .pbg-map-card { position: relative; margin-top: 8px; padding: 18px 16px 20px; border-radius: 26px; background: var(--card); border: 1px solid var(--line); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 30px 60px -40px rgba(10,22,40,.5); transition: box-shadow 1.2s ease, border-color 1.2s ease; }
        .pbg-map-card::before { content: ''; position: absolute; inset: 6px; border-radius: 21px; border: 1px solid var(--line); opacity: .7; pointer-events: none; }
        .pbg-map-card.is-done { border-color: var(--gold); box-shadow: 0 0 0 1px var(--gold), 0 0 70px -6px rgba(232,196,104,.85), 0 30px 60px -40px rgba(10,22,40,.5); }
        .pbg-xp { padding: 4px 8px 0; }
        .pbg-xp-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; color: var(--goldtxt); }
        .pbg-xp-count { letter-spacing: .06em; text-transform: none; font-size: 13.5px; color: var(--ink); }
        .pbg-xp-bar { position: relative; height: 10px; margin-top: 8px; border-radius: 999px; background: rgba(10,22,40,.08); overflow: hidden; }
        .pbg-xp-bar span { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: linear-gradient(90deg, #D9B45C, #F3D98C 60%, #FFF1BE); box-shadow: 0 0 12px rgba(240,208,120,.9); transition: width .9s cubic-bezier(.2,.8,.2,1); }
        .pbg-xp-bar i { position: absolute; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: var(--card); opacity: .9; }
        .pbg-act { margin-top: 10px; min-height: 52px; display: grid; place-items: center; }
        .pbg .pbg-act-btn { min-height: 52px; padding: 13px 34px; font-size: 16.500px; }
        .pbg-act-done { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-weight: 600; font-size: 23px; color: var(--goldbig); }
        .pbg-map { display: block; width: 100%; height: auto; margin-top: 10px; border-radius: 16px; overflow: hidden; }
        .pbg-map-sea { fill: rgba(140,170,180,.16); }
        .pbg-map-waves path { fill: none; stroke: var(--ink); stroke-width: .8; opacity: .22; stroke-linecap: round; }
        .pbg-map-glow-rings circle { fill: none; stroke: #E0B552; stroke-width: 1; opacity: 0; transition: opacity 1.4s ease; }
        .is-done .pbg-map-glow-rings circle { opacity: .7; }
        .pbg-map-coast { fill: none; stroke: var(--ink); stroke-width: 1.3; opacity: .7; }
        .pbg-map-coast2 { fill: none; stroke: var(--ink); stroke-width: .7; opacity: .3; stroke-dasharray: 2 4; }
        .pbg-map-stipple circle { fill: var(--ink); opacity: .13; }
        .pbg-map-contour path { fill: none; stroke: var(--ink); stroke-width: .7; opacity: .14; stroke-dasharray: 5 4; }
        .pbg-map-path { fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-dasharray: 1 7; stroke-linecap: round; opacity: .5; }
        .pbg-map-path-lit { fill: none; stroke: #D8AE4C; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; filter: drop-shadow(0 0 4px rgba(244,208,112,.95)); transition: stroke-dashoffset 1s ease; opacity: 0; }
        .pbg-map-path-lit.is-on { stroke-dashoffset: 0; opacity: 1; }
        .pbg-map-start { fill: var(--amber); }
        .pbg-map-you { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 11px; letter-spacing: .08em; fill: var(--muted); }
        .pbg-map-lvl { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 9.5px; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; fill: var(--goldtxt); }
        .pbg-map-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 17px; font-weight: 600; fill: var(--ink); }
        .pbg-map-label { transition: opacity .5s ease; }
        .pbg-map-label.is-locked { opacity: .5; }
        .pbg-map-iris { cursor: pointer; outline: none; }
        .pbg-map-irisring { fill: var(--card); stroke: var(--ink); stroke-width: 1.200; transition: stroke .8s ease, stroke-width .8s ease; }
        .pbg-map-irisimg { opacity: .5; filter: grayscale(.85); transition: opacity 1s ease, filter 1s ease; }
        .pbg-map-iris.is-lit .pbg-map-irisimg { opacity: 1; filter: none; }
        .pbg-map-iris.is-lit .pbg-map-irisring { stroke: #C99A34; stroke-width: 2.400; }
        .pbg-map-irisglow { transform-box: fill-box; transform-origin: center; animation: pbg-irisglow 2.800s ease-in-out infinite; }
        @keyframes pbg-irisglow { 0%, 100% { transform: scale(.9); opacity: .75; } 50% { transform: scale(1.12); opacity: 1; } }
        .pbg-map-iris:focus-visible .pbg-map-irishit { stroke: var(--amber); stroke-width: 1.500; stroke-dasharray: 3 3; }
        .pbg-map-beams { animation: pbg-fadein 1.4s ease both; }
        .pbg-map-rays { animation: pbg-twinkle 3.6s ease-in-out infinite; }
        @keyframes pbg-fadein { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pbg-twinkle { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
        .pbg-node { cursor: pointer; outline: none; }
        .pbg-node-in { transition: opacity .5s ease; }
        .pbg-node-disc { fill: var(--card); stroke: var(--ink); stroke-width: 1.3; transition: fill .6s ease, stroke .6s ease; }
        .pbg-node-ring { fill: none; stroke: var(--ink); stroke-width: .7; stroke-dasharray: 1.5 3; opacity: .55; }
        .pbg-node-num { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 21px; font-weight: 600; fill: var(--ink); font-variant-numeric: lining-nums; }
        .pbg-node-halo { opacity: 0; transition: opacity .9s ease; }
        .pbg-node-rays path { stroke: #C99A34; stroke-width: 1.3; stroke-linecap: round; opacity: 0; transition: opacity .7s ease .2s; }
        .pbg-node-pulse { fill: none; stroke: var(--amber); stroke-width: 1.4; opacity: 0; transform-box: fill-box; transform-origin: center; }
        .pbg-node.is-locked .pbg-node-in { opacity: .45; }
        .pbg-node.is-next .pbg-node-disc { stroke: var(--amber); stroke-width: 1.8; }
        .pbg-node.is-next .pbg-node-pulse { animation: pbg-pulse 2.2s ease-out infinite; }
        @keyframes pbg-pulse { 0% { transform: scale(.86); opacity: .9; } 100% { transform: scale(1.5); opacity: 0; } }
        .pbg-node.is-lit .pbg-node-disc { fill: #F6D988; stroke: #A47A1E; }
        .pbg-node.is-lit .pbg-node-ring { stroke: #7A5A12; }
        .pbg-node.is-lit .pbg-node-halo { opacity: 1; }
        .pbg-node.is-lit .pbg-node-rays path { opacity: 1; }
        .pbg-node.is-lit .pbg-node-num { fill: #0A1628; }
        .pbg-node.is-open .pbg-node-disc { stroke-width: 2.2; }
        .pbg-node:focus-visible .pbg-node-disc { stroke: var(--amber); stroke-width: 2.6; }
        .pbg-node.is-nudge .pbg-node-halo, .pbg-node.is-nudge .pbg-node-disc, .pbg-node.is-nudge .pbg-node-ring, .pbg-node.is-nudge .pbg-node-num { animation: pbg-shake .45s ease; }
        @keyframes pbg-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
        .pbg-map-hint { min-height: 22px; margin-top: 4px; text-align: center; font-size: 13.5px; color: var(--amber); }
        .pbg-level { margin: 4px 6px 0; padding: 20px 20px 22px; border-radius: 18px; background: linear-gradient(180deg, rgba(196,168,90,.13), rgba(196,168,90,.04)); border: 1px solid rgba(196,168,90,.5); text-align: center; animation: pbg-rise .5s ease both; }
        @keyframes pbg-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .pbg-level-k { font-size: 11.5px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: var(--goldtxt); }
        .pbg-level-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 28px; line-height: 1.12; color: var(--ink); margin: 6px 0 8px; }
        .pbg-level-body { font-size: 16px; line-height: 1.55; text-wrap: balance; }
        .pbg-level-reward { display: inline-flex; align-items: center; gap: 8px; margin: 14px 0 0; padding: 6px 14px 6px 8px; border-radius: 999px; background: linear-gradient(180deg, #F6DE98, #E2BF63); color: #0A1628; font-size: 14.5px; box-shadow: 0 6px 16px -8px rgba(196,160,70,.9); }
        .pbg-level-reward svg { width: 26px; height: 26px; }
        .pbg-level .pbg-btn { display: block; margin: 18px auto 0; }
        .pbg-level-final { margin-top: 16px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 20px; line-height: 1.3; color: var(--ink); text-wrap: balance; }
        .pbg-badges { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin: 20px 0 0; padding: 0 2px; }
        .pbg-badges li { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; }
        .pbg-badge { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; border: 1px dashed rgba(10,22,40,.3); color: var(--muted); transition: all .6s ease; }
        .pbg-badge svg { width: 28px; height: 28px; opacity: .55; }
        .pbg-badge-name { font-size: 11px; line-height: 1.25; color: var(--muted); letter-spacing: .02em; }
        .pbg-badges li.is-on .pbg-badge { border: 1px solid #A47A1E; background: radial-gradient(circle at 35% 30%, #FFF1BE, #E7C263 70%); color: #0A1628; box-shadow: 0 0 0 3px rgba(240,208,120,.3), 0 8px 16px -8px rgba(164,122,30,.9); animation: pbg-badge .6s cubic-bezier(.3,1.6,.5,1) both; }
        .pbg-badges li.is-on .pbg-badge svg { opacity: 1; }
        .pbg-badges li.is-on .pbg-badge-name { color: var(--ink); font-weight: 600; }
        @keyframes pbg-badge { from { transform: scale(.6); } to { transform: scale(1); } }
        .pbg-under { margin-top: 26px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 23px; color: var(--ink); }
        .pbg-level-img { margin: -8px -8px 16px; border-radius: 12px; overflow: hidden; aspect-ratio: 16 / 10; background: #0A1628; }
        .pbg-level-img img { display: block; width: 100%; height: 100%; object-fit: cover; transform: scale(1.2); }

        /* 5. why purpose matters */
        .pbg-why-grid { display: grid; gap: 34px; }
        .pbg-stat { text-align: center; }
        .pbg-stat-dial { position: relative; width: 236px; height: 236px; margin: 0 auto 22px; }
        .pbg-stat-dial svg { width: 100%; height: 100%; display: block; }
        .pbg-stat-ring { stroke: var(--goldtxt); stroke-width: .8; opacity: .5; }
        .pbg-stat-tick { stroke: var(--ink); stroke-width: 1.4; opacity: .16; transition: stroke .3s ease, opacity .3s ease; }
        .pbg-stat-tick.is-on { stroke: var(--amber); stroke-width: 2.2; opacity: 1; }
        .pbg-stat-num { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; font-size: 84px; line-height: 1; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; padding-left: 8px; }
        .pbg-stat-num span { font-size: 38px; color: var(--amber); margin: -22px 0 0 2px; }
        .pbg-stat-text { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 25px; line-height: 1.25; color: var(--ink); text-wrap: balance; }
        .pbg-stat-src { font-size: 12.5px; letter-spacing: .04em; color: var(--muted); margin-top: 14px; }
        .pbg-stat-dial { width: 196px; height: 196px; margin-bottom: 16px; }
        .pbg-stat-num { font-size: 70px; }
        .pbg-stat-num span { font-size: 32px; margin-top: -18px; }
        .pbg-stat-text { font-size: 23px; max-width: 17em; margin: 0 auto; }
        .pbg-caption { font-size: 15.5px; line-height: 1.6; color: var(--body); text-align: center; text-wrap: balance; }
        .pbg-mas, .pbg-iki { display: block; width: 100%; height: auto; margin: 0 0 16px; color: var(--goldtxt); overflow: visible; }
        .pbg-js .pbg-mas.pbg-r, .pbg-js .pbg-iki.pbg-r { opacity: 1; transform: none; }
        .pbg-iki-disc { stroke: var(--ink); stroke-width: 1.1; mix-blend-mode: multiply; stroke-dasharray: 1; stroke-dashoffset: 0; fill-opacity: 1; transition: stroke-dashoffset 1.300s ease var(--d, 0s), fill-opacity 1.200s ease 2.100s; }
        .pbg-iki-dots { fill: none; stroke: var(--ink); stroke-width: .7; stroke-dasharray: 1.5 5; opacity: .45; }
        .pbg-iki-c0 .pbg-iki-disc { fill: rgba(196,168,90,.3); }
        .pbg-iki-c1 .pbg-iki-disc { fill: rgba(184,92,42,.2); }
        .pbg-iki-c2 .pbg-iki-disc { fill: rgba(78,146,128,.24); }
        .pbg-iki-c3 .pbg-iki-disc { fill: rgba(40,70,120,.17); }
        .pbg-iki-c { transition: opacity .7s ease, transform 1.300s cubic-bezier(.2,.8,.2,1); }
        .pbg-iki.in .pbg-iki-b { animation: pbg-iki-breathe 7s ease-in-out infinite; }
        @keyframes pbg-iki-breathe { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(var(--bx), var(--by)); } }
        .pbg-iki-glowc { transform-box: fill-box; transform-origin: center; }
        .pbg-iki.in .pbg-iki-glowc { animation: pbg-irisglow 3.400s ease-in-out 3.600s infinite; }
        .pbg-iki-label { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 17px; font-weight: 600; fill: var(--ink); transition: opacity .8s ease; }
        .pbg-iki-core { transition: opacity 1.100s ease 3s; }
        .pbg-iki-rays { animation: pbg-twinkle 4s ease-in-out infinite; color: #A47A1E; }
        .pbg-iki-name { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 26px; font-weight: 700; fill: #0A1628; }
        .pbg-js .pbg-iki.pbg-r:not(.in) .pbg-iki-c { opacity: 0; transform: translate(var(--from)); }
        .pbg-js .pbg-iki.pbg-r:not(.in) .pbg-iki-disc { stroke-dashoffset: 1; fill-opacity: 0; }
        .pbg-js .pbg-iki.pbg-r:not(.in) .pbg-iki-label, .pbg-js .pbg-iki.pbg-r:not(.in) .pbg-iki-core { opacity: 0; }
        .pbg-bigq { margin: 0; padding: 34px 6px 30px; text-align: center; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
        .pbg-bigq svg { display: block; width: 120px; height: 44px; margin: 0 auto 20px; color: var(--amber); }
        .pbg-bigq blockquote { margin: 0; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 500; font-size: 35px; line-height: 1.1; letter-spacing: -.01em; color: var(--ink); text-wrap: balance; }
        .pbg-bigq-2 { border-top: 0; }
        .pbg-bigq figcaption { margin-top: 18px; font-size: 12.5px; letter-spacing: .04em; color: var(--muted); }
        .pbg-why-iki .pbg-iki { max-width: 400px; margin: 0 auto 10px; }
        .pbg-bigq { margin-top: 38px; }
        .pbg-bigq blockquote { font-size: 31px; }

        /* 6. quiz */
        .pbg-quiz { position: relative; overflow: hidden; margin-top: 6px; padding: 14px 14px 14px; border-radius: 26px; color: #E9E2CE;
          background: radial-gradient(120% 70% at 50% 0, var(--night2), var(--night) 70%); border: 1px solid rgba(196,168,90,.55);
          box-shadow: 0 0 0 5px rgba(196,168,90,.12), 0 34px 60px -34px rgba(10,22,40,.85); }
        .pbg-quiz-art { position: absolute; width: 640px; height: 640px; left: 50%; top: 50%; margin: -320px 0 0 -320px; color: #C4A85A; opacity: .13; pointer-events: none; animation: pbg-breathe 18s ease-in-out infinite; }
        .pbg-quiz > *:not(.pbg-quiz-art) { position: relative; }
        .pbg-hud { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 16px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.1); }
        .pbg-hud-item { display: flex; flex-direction: column; line-height: 1.1; }
        .pbg-hud-streak { align-items: flex-end; }
        .pbg-hud-k { font-size: 10px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; color: #C4A85A; }
        .pbg-hud-v { display: inline-flex; align-items: center; gap: 5px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 23px; font-weight: 600; color: #FFF6DC; font-variant-numeric: lining-nums; animation: pbg-bump .4s ease; }
        .pbg-hud-v svg { width: 18px; height: 18px; color: #7F8AA0; transition: color .4s ease; }
        .pbg-hud-streak.is-hot .pbg-hud-v svg { color: #F3C96B; filter: drop-shadow(0 0 5px rgba(243,201,107,.9)); }
        @keyframes pbg-bump { 0% { transform: scale(1.35); } 100% { transform: scale(1); } }
        .pbg-pips { display: flex; gap: 8px; }
        .pbg-pips span { width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid rgba(233,226,206,.4); transition: all .4s ease; }
        .pbg-pips .is-now { border-color: #F3C96B; box-shadow: 0 0 0 3px rgba(243,201,107,.22); }
        .pbg-pips .is-right { border-color: #F3C96B; background: #F3C96B; box-shadow: 0 0 10px rgba(243,201,107,.8); }
        .pbg-pips .is-wrong { border-color: #D98A5E; background: transparent; position: relative; }
        .pbg-pips .is-wrong::after { content: ''; position: absolute; left: 2px; right: 2px; top: 50%; height: 1.5px; margin-top: -.75px; background: #D98A5E; transform: rotate(-45deg); }
        .pbg-q { padding-top: 12px; animation: pbg-rise .5s ease both; }
        .pbg-q-k { font-size: 11px; font-weight: 600; letter-spacing: .24em; text-transform: uppercase; color: #C4A85A; text-align: center; }
        .pbg-q-text { margin-top: 6px; min-height: 70px; display: flex; align-items: center; justify-content: center; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 19.500px; line-height: 1.18; color: #FFF8E4; text-wrap: balance; }
        .pbg-bubbles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
        .pbg-bubble { position: relative; display: flex; align-items: center; gap: 9px; width: 100%; min-height: 64px; padding: 7px 10px 7px 7px; border-radius: 18px; font: inherit; font-size: 14px; line-height: 1.22; text-align: left; color: #FFF8E4; cursor: pointer;
          background: radial-gradient(120% 160% at 18% 0, rgba(255,255,255,.2), rgba(255,255,255,.05) 55%, rgba(255,255,255,.09)); border: 1px solid rgba(255,246,220,.42);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.3), inset 0 -8px 18px -12px rgba(255,236,180,.5), 0 10px 22px -14px rgba(0,0,0,.8);
          transition: background .4s ease, border-color .4s ease, opacity .5s ease, color .4s ease, box-shadow .4s ease; -webkit-tap-highlight-color: transparent; }
        .pbg-bubble:not(:disabled):hover { border-color: #F3C96B; box-shadow: inset 0 1px 0 rgba(255,255,255,.4), 0 0 0 4px rgba(243,201,107,.16), 0 10px 22px -14px rgba(0,0,0,.8); }
        .pbg-bubble:not(:disabled):active { transform: scale(.97); animation: none; }
        .pbg-bubble-l { flex: none; width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 17px; font-weight: 600; line-height: 1; color: #0A1628; background: radial-gradient(circle at 34% 28%, #FFF4CC, #E1BB5C 72%); }
        @keyframes pbg-ring { 0% { box-shadow: 0 0 0 0 rgba(243,201,107,.55); } 70%, 100% { box-shadow: 0 0 0 11px rgba(243,201,107,0); } }
        .pbg-bubbles.is-answered .pbg-bubble { animation: none; cursor: default; }
        .pbg-bubble.is-gold { color: #0A1628; font-weight: 600; border-color: #FFF1BE; background: linear-gradient(180deg, #FBE7A6, #DDB552); box-shadow: 0 0 0 4px rgba(243,201,107,.3), 0 0 44px rgba(243,201,107,.75); animation: pbg-burst .6s cubic-bezier(.3,1.5,.5,1) both; }
        .pbg-bubble.is-gold .pbg-bubble-l { background: #0A1628; color: #F6DE98; }
        .pbg-bubbles.is-answered .pbg-bubble.is-gold { animation: pbg-burst .6s cubic-bezier(.3,1.5,.5,1) both; }
        @keyframes pbg-burst { 0% { transform: scale(1); } 30% { transform: scale(1.09); } 55% { transform: scale(.97); } 100% { transform: scale(1); } }
        .pbg-bubble.is-reveal { border-color: #F3C96B; color: #FFF1BE; box-shadow: 0 0 0 3px rgba(243,201,107,.3), 0 0 30px rgba(243,201,107,.55); }
        .pbg-bubbles.is-answered .pbg-bubble.is-reveal { animation: pbg-glow 1.4s ease-in-out 2; }
        @keyframes pbg-glow { 0%, 100% { box-shadow: 0 0 0 3px rgba(243,201,107,.3), 0 0 22px rgba(243,201,107,.4); } 50% { box-shadow: 0 0 0 6px rgba(243,201,107,.4), 0 0 46px rgba(243,201,107,.85); } }
        .pbg-bubble.is-wrong { border-color: #D98A5E; color: #F1C3A6; background: rgba(184,92,42,.2); }
        .pbg-bubble.is-wrong .pbg-bubble-l { background: #D98A5E; }
        .pbg-bubbles.is-answered .pbg-bubble.is-wrong { animation: pbg-shake .5s ease both; }
        .pbg-bubble.is-flat { opacity: .38; }
        .pbg-bubbles.is-answered .pbg-bubble.is-flat { animation: pbg-deflate .5s ease both; }
        @keyframes pbg-deflate { to { transform: scale(.94); } }
        .pbg-pop { position: absolute; inset: -2px; border-radius: 19px; border: 2px solid #FFF1BE; pointer-events: none; animation: pbg-pop .65s ease-out both; }
        @keyframes pbg-pop { 0% { transform: scale(.96); opacity: 1; } 100% { transform: scale(1.14, 1.3); opacity: 0; } }
        .pbg-spray { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; }
        .pbg-spray i { position: absolute; left: 0; top: 0; border-radius: 50%; background: #FFE9A8; box-shadow: 0 0 8px #F3C96B; animation: pbg-spray .9s cubic-bezier(.1,.7,.3,1) both; }
        .pbg-spray i:nth-child(3n) { background: #F3C96B; } .pbg-spray i:nth-child(4n) { background: #E58C4E; }
        @keyframes pbg-spray { 0% { transform: translate(0,0) scale(.4); opacity: 1; } 70% { opacity: 1; } 100% { transform: translate(var(--dx), var(--dy)) scale(1); opacity: 0; } }
        .pbg-q-after { min-height: 128px; padding-top: 14px; text-align: center; }
        .pbg-q-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .pbg .pbg-q-next { flex: none; min-height: 44px; padding: 10px 22px; font-size: 15px; }
        .pbg-q-idle { padding-top: 12px; font-size: 13.500px; letter-spacing: .04em; color: #B4BBC8; }
        .pbg-q-verdict { text-align: left; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 21px; line-height: 1.1; color: #F3C96B; animation: pbg-rise .4s ease both; }
        .pbg-q-note { margin: 10px 0 0; font-size: 13.500px; line-height: 1.45; color: #E2DED0; text-wrap: pretty; animation: pbg-rise .5s ease .08s both; }
        .pbg-result { padding: 22px 0 4px; text-align: center; animation: pbg-rise .6s ease both; }
        .pbg-result-medal { position: relative; width: 168px; height: 168px; margin: 0 auto 14px; display: grid; place-items: center; }
        .pbg-result-medal svg { position: absolute; inset: 0; width: 100%; height: 100%; color: #F3C96B; opacity: .9; animation: pbg-turn 90s linear infinite; }
        .pbg-result-medal span { position: relative; width: 74px; height: 74px; border-radius: 50%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: radial-gradient(circle at 35% 30%, #FFF4CC, #DDB552 75%); color: #0A1628; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 36px; font-weight: 600; line-height: .8; font-variant-numeric: lining-nums; box-shadow: 0 0 40px rgba(243,201,107,.7); }
        .pbg-result-medal small { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: .08em; margin-top: 5px; }
        .pbg-result-lead { margin-top: 6px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 25px; line-height: 1.22; color: #FFF1BE; text-wrap: balance; }
        .pbg-result-copy { margin: 18px 0 22px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 22px; line-height: 1.28; color: #FFF8E4; text-wrap: balance; }
        .pbg-quiz .pbsb-soon { color: #C9C5B6; }
        .pbg-quiz-foot { margin-top: 10px; text-align: center; font-size: 12px; color: #9AA3B2; }
        .pbg-quiz-art { --mw: 1.5; }

        /* 7. private and humane */
        .pbg-plate { position: relative; padding: 34px 24px 32px; border-radius: 6px; background: var(--card); border: 1px solid var(--line); text-align: center; box-shadow: 0 30px 60px -44px rgba(10,22,40,.5); }
        .pbg-plate::before { content: ''; position: absolute; inset: 7px; border: 1px solid var(--gold); border-radius: 2px; opacity: .55; pointer-events: none; }
        .pbg-plate .pbg-shield { display: block; width: 44px; height: 48px; margin: 0 auto 14px; color: var(--amber); }
        .pbg-plate .pbg-h2 { font-size: 32px; margin-bottom: 8px; }
        .pbg-plate p { position: relative; text-wrap: pretty; font-size: 16px; }
        .pbg-plate p + p { margin-top: 8px; }
        .pbg-plate .pbg-plate-lead { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 23px; line-height: 1.25; color: var(--ink); }
        .pbg-plate .pbg-ripple { margin: 22px auto 18px; }

        /* 8. plans */
        .pbg-tiers { display: grid; grid-template-columns: 1fr; gap: 18px; }
        .pbg-tier { position: relative; overflow: hidden; padding: 28px 24px 22px; border-radius: 14px; border: 1px solid rgba(196,168,90,.5); background: linear-gradient(145deg, #FFFEFA 0%, var(--card) 60%, rgba(196,168,90,.08) 100%); box-shadow: inset 0 1px 0 #fff, 0 26px 50px -38px rgba(10,22,40,.5); transition: transform .3s ease, border-color .3s ease; }
        .pbg-tier::before { content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%; background: linear-gradient(120deg, transparent, rgba(255,236,190,.6), transparent); transform: skewX(-20deg); transition: left .6s ease; pointer-events: none; }
        .pbg-tier:hover::before { left: 130%; }
        .pbg-tier:hover { transform: translateY(-3px); border-color: var(--gold); }
        .pbg-tier-featured { border-color: var(--gold); background: linear-gradient(145deg, #FFF9E6 0%, #FFF3D2 55%, #FBE7B4 100%); box-shadow: inset 0 1px 0 #fff, 0 0 0 4px rgba(196,168,90,.16), 0 30px 56px -36px rgba(164,122,30,.7); }
        .pbg-tier-art { position: absolute; width: 300px; height: 300px; right: -120px; top: -130px; color: #B08E3A; opacity: .4; animation: pbg-turn 200s linear infinite; pointer-events: none; }
        .pbg-tier-name { position: relative; margin: 0; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 38px; line-height: 1; color: var(--ink); }
        .pbg-tier-tag { position: relative; display: inline-block; margin-top: 12px; padding: 5px 15px; border-radius: 999px; font-size: 12.500px; font-weight: 700; letter-spacing: .14em; line-height: 1.3; text-transform: uppercase; color: #5E440B; background: rgba(240,212,136,.22); border: 1px solid #A47A1E; }
        .pbg-tier-tag.is-premium { color: #0A1628; background: linear-gradient(180deg, #F6DF9C, #D3AE52); box-shadow: 0 6px 14px -8px rgba(164,122,30,.9); }
        .pbg-tier-note { position: relative; margin-top: 10px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 21px; color: var(--goldtxt); }
        .pbg-tier-list { position: relative; list-style: none; margin: 14px 0 0; padding: 0; }
        .pbg-tier-list li { padding: 8px 0; font-size: 15px; line-height: 1.35; color: var(--body); border-bottom: 1px solid var(--line); }
        .pbg-tier-list li:last-child { border-bottom: 0; }
        .pbg-after { max-width: 560px; margin: 36px auto 0; text-align: center; }
        .pbg-after > * + * { margin-top: 24px; }
        .pbg-after-p { font-size: 16.500px; line-height: 1.65; color: var(--body); text-wrap: pretty; }
        .pbg .pbg-after .pbg-stores { margin-top: 20px; }
        .pbg-helps { display: grid; gap: 14px; margin-top: 30px; text-align: left; }
        .pbg-help { padding: 20px 22px 22px; border-radius: 20px; background: var(--card); border: 1px solid rgba(196,168,90,.6); box-shadow: inset 0 1px 0 #fff, 0 24px 44px -36px rgba(10,22,40,.55); }
        .pbg-help svg { display: block; width: 46px; height: 46px; padding: 2px; border-radius: 50%; color: var(--amber); background: radial-gradient(circle, rgba(196,168,90,.26), rgba(196,168,90,0) 72%); }
        .pbg-help h3 { margin: 10px 0 6px; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-weight: 600; font-size: 27px; line-height: 1.05; color: var(--ink); }
        .pbg-help p { font-size: 15.500px; line-height: 1.65; color: var(--body); }
        .pbg .pbg-help a, .pbg .pbg-faq-a a { color: #7A5A12; font-weight: 700; }
        .pbg-thanks { margin: 32px auto 0; padding: 26px 6px; border-top: 1px solid var(--gold); border-bottom: 1px solid var(--gold); font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 24px; line-height: 1.32; color: var(--ink); text-wrap: balance; }
        .pbg-manual { margin-top: 26px; text-align: center; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 20px; line-height: 1.35; color: var(--goldbig); text-wrap: balance; }
        .pbg-tier-art { --mw: 1.7; }

        /* 9. faq */
        .pbg-faq { border-top: 1px solid var(--line); }
        .pbg-faq-item { border-bottom: 1px solid var(--line); }
        .pbg-faq-q { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; padding: 19px 2px; background: none; border: 0; cursor: pointer; text-align: left; font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-size: 24px; font-weight: 500; line-height: 1.15; color: var(--ink); }
        .pbg-faq-q svg { flex: none; width: 30px; height: 30px; padding: 6px; border-radius: 50%; border: 1px solid var(--gold); color: var(--goldtxt); transition: transform .4s ease, background .4s ease; }
        .pbg-faq-v { transition: opacity .3s ease; }
        .pbg-faq-item.is-open .pbg-faq-q svg { transform: rotate(180deg); background: rgba(196,168,90,.22); }
        .pbg-faq-item.is-open .pbg-faq-v { opacity: 0; }
        .pbg-faq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s ease; }
        .pbg-faq-a > div { overflow: hidden; }
        .pbg-faq-a p { padding: 0 44px 20px 2px; font-size: 16.5px; }
        .pbg-faq-item.is-open .pbg-faq-a { grid-template-rows: 1fr; }

        /* 10. final */
        .pbg-final { padding: 100px 0 70px; text-align: center; }
        .pbg-final-iris { position: relative; display: block; width: 96px; height: 96px; margin: 0 auto 22px; border-radius: 50%; }
        .pbg-final-iris img { position: relative; display: block; width: 100%; height: 100%; border-radius: 50%; box-shadow: 0 0 0 2px #C99A34, 0 10px 26px -10px rgba(10,22,40,.6); }
        .pbg-final-iris::before { content: ''; position: absolute; inset: -26px; border-radius: 50%; background: radial-gradient(circle, rgba(238,184,64,.95), rgba(240,196,90,.55) 45%, rgba(243,207,120,0) 70%); animation: pbg-irisglow 3s ease-in-out infinite; }
        .pbg-final-h span, .pbg-final-h em { display: block; }
        .pbg-final-h { font-size: 44px; line-height: 1.04; }
        .pbg-final .pbg-stores { margin-top: 30px; }
        .pbg-final-h { margin-bottom: 10px; }
        /* Round 5: quieter mandala behind the last lines, and the two closing lines in a colour that stands out on the beige. */
        .pbg-final .pbg-m svg { opacity: .32; }
        .pbg-final-h em { color: #7A5A12; font-weight: 500; font-size: 1.04em; margin-top: 6px; }
        .pbg-final p.pbg-final-sub { font-size: 26px; font-weight: 500; color: #5b5240; margin-top: 10px; }
        .pbg-final-sub { font-family: 'Cormorant Garamond', 'Cormorant Garamond Fallback', serif; font-style: italic; font-size: 24px; line-height: 1.25; color: var(--goldbig); }

        /* 11. references */
        .pbg-refs { position: relative; z-index: 2; padding: 34px 0 30px; border-top: 1px solid var(--line); }
        .pbg-refs p { font-size: 12.5px; line-height: 1.55; color: var(--muted); padding-left: 2em; text-indent: -2em; margin-bottom: 8px; overflow-wrap: anywhere; }
        .pbg-refs p.pbg-label { padding-left: 0; text-indent: 0; font-size: 13px; color: #7A5A12; margin-bottom: 14px; }
        .pbg-refs a { color: inherit; }
        /* the page ends by fading into the footer's own navy (#08182A in PBFooter.tsx), with no edge */
        .pbg-dusk { position: relative; z-index: 3; height: 300px; margin-bottom: -1px; background: linear-gradient(180deg, rgba(253,250,243,0) 0, rgba(243,211,162,.55) 14%, rgba(214,160,128,.8) 30%, #9C7480 44%, #5A4F70 57%, #2C3557 69%, #14233F 80%, #0B1B30 90%, #08182A 100%); }
        @keyframes pbg-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

        /* the pulse: every pressable thing breathes with a gold ring until it has been used */
        .pbg .pbg-pulse.pbg-pulse { position: relative; animation: pbg-nudge 1.600s ease-in-out infinite; }
        .pbg .pbg-pulse.pbg-pulse::after { content: ''; position: absolute; inset: -1px; border-radius: inherit; pointer-events: none; animation: pbg-ringpulse 1.600s ease-out infinite; animation-delay: inherit; }
        @keyframes pbg-nudge { 0%, 100% { transform: scale(1); } 40% { transform: scale(1.04); } }
        @keyframes pbg-ringpulse { 0% { box-shadow: 0 0 0 0 rgba(226,168,44,.95), 0 0 14px 2px rgba(240,196,90,.7); } 80%, 100% { box-shadow: 0 0 0 11px rgba(226,168,44,0), 0 0 14px 2px rgba(240,196,90,0); } }

        @media (min-width: 700px) {
          .pbg-col-wide { max-width: 1000px; }
          .pbg-col-mid { max-width: 820px; }
          .pbg-cards { grid-template-columns: 1fr 1fr; gap: 24px; }
          .pbg-benefits { grid-template-columns: repeat(3, 1fr); gap: 18px; }
          .pbg-benefit { flex-direction: column; text-align: center; padding: 28px 22px 26px; gap: 14px; }
          .pbg-benefit svg { width: 86px; height: 86px; }
          .pbg-tiers { grid-template-columns: 1fr 1fr; }
          .pbg-reveal { padding: 34px 34px 32px; }
          .pbg-cmp thead th { font-size: 23px; padding: 12px 16px; }
          .pbg-cmp-v td { font-size: 16px; padding: 4px 6px 14px; }
          .pbg-helps { grid-template-columns: 1fr 1fr; gap: 16px; }
        }
        @media (min-width: 760px) {
          .pbg { font-size: 18px; --hh: 400px; }
          .pbg-sec { padding-top: 100px; }
          .pbg-sec-first, :root.pbg-v-short .pbg-ex { padding-top: 56px; }
          .pbg-h2 { font-size: 42px; }
          .pbg-lead { font-size: 19px; }
          .pbg-ask { font-size: 34px; }
          .pbg-support-feature { display: inline-block; }
          .pbg-final-h { font-size: 54px; }
          .pbg-hero-img { background-position: 50% 42%; -webkit-mask-image: var(--fy), var(--fx); mask-image: var(--fy), var(--fx); -webkit-mask-composite: source-in; mask-composite: intersect; }
          .pbg-hero-rings { width: 860px; height: 860px; left: calc(31% - 430px); top: -190px; }
          .pbg-bigq { max-width: 760px; margin-left: auto; margin-right: auto; }
          .pbg-bigq blockquote { font-size: 40px; }
          .pbg-m-a { right: 50%; margin-right: -760px; width: 700px; height: 700px; top: -120px; }
          .pbg-m-b { left: 50%; margin-left: -780px; width: 700px; height: 700px; top: -60px; }
          .pbg-m-c { right: 50%; margin-right: -700px; width: 680px; height: 680px; }
          .pbg-m-e { left: 50%; margin-left: -700px; width: 660px; height: 660px; }
          .pbg-m-f { right: 50%; margin-right: -760px; width: 680px; height: 680px; }
          .pbg-m-g { left: 50%; margin-left: -720px; width: 680px; height: 680px; }
          .pbg-m-h { width: 900px; height: 900px; margin-left: -450px; top: -170px; }
        }
        @media (min-width: 900px) {
          .pbg-why-grid { grid-template-columns: 1fr 1fr; align-items: center; gap: 40px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pbg *, .pbg *::before, .pbg *::after { animation: none !important; transition: none !important; }
          .pbg-js .pbg-r { opacity: 1; transform: none; }
          .pbg-js .pbg-r:not(.in) [class] { opacity: 1; transform: none; }
          .pbg .pbg-pulse.pbg-pulse::after { box-shadow: 0 0 0 4px rgba(226,168,44,.55), 0 0 16px 3px rgba(240,196,90,.6); }
          .pbg-js .pbg-iki.pbg-r .pbg-iki-disc { fill-opacity: 1; stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
};

export default PBGet;
