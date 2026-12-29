import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import { AppCta, PBT_CSS, Privacy } from './PBTest';

// PREVIEW ONLY. A free interest-types test, written from scratch, built on the six interest types that the
// psychologist John Holland described (often called Holland codes or RIASEC). The questions, names, texts and
// scoring are our own. Not affiliated with any publisher of other assessments. Not in the sitemap, not indexed,
// not in the app, until Lui has answered on the open legal points (see research/holland-code-legal.md).

type Key = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
interface Kind { name: string; line: string; text: string; fields: string }

const KINDS: Record<Key, Kind> = {
  R: { name: 'Hands-on', line: 'You like real things you can see and touch.', text: 'You feel most yourself when your effort ends in something physical or practical: a repair, a build, a field, a machine that runs. Clear tasks and visible results suit you better than long meetings.', fields: 'Trades and construction, engineering, agriculture and the outdoors, technical and mechanical work, crafts.' },
  I: { name: 'Investigating', line: 'You like to find out how and why.', text: 'You are drawn to questions, patterns and problems that take real thinking. You are happy to go deep and to sit with something until it makes sense.', fields: 'Science and research, data and analysis, medicine, software, investigation and diagnosis.' },
  A: { name: 'Creating', line: 'You like to make something new in your own way.', text: 'You need room to express yourself and to work without a fixed recipe. Ideas, form and feeling matter to you, and so does being allowed to do it your way.', fields: 'Design, writing, music and the arts, film and media, architecture, creative direction.' },
  S: { name: 'Helping', line: 'You like to make a difference for people.', text: 'You get energy from teaching, caring, listening and bringing people along. The human result of your work is what makes the day worth it.', fields: 'Teaching, health and care, counselling and support, community and social work, coaching.' },
  E: { name: 'Leading', line: 'You like to start things and move people.', text: 'You like influence, momentum and taking a chance. You are at ease persuading, deciding and carrying a group toward a goal.', fields: 'Business and entrepreneurship, sales and marketing, management, law and politics, campaigning.' },
  C: { name: 'Organising', line: 'You like order, accuracy and things that run well.', text: 'You take pride in getting details right and in building systems others can rely on. Clear processes and dependable results give you calm.', fields: 'Finance and accounting, administration, operations and logistics, quality and compliance, records and planning.' },
};

// Eighteen statements, three per type, mixed so the pattern is not obvious.
const ITEMS: { t: string; k: Key }[] = [
  { t: 'Fixing or assembling something with my hands', k: 'R' },
  { t: 'Helping someone through a hard moment', k: 'S' },
  { t: 'Working out why something happens', k: 'I' },
  { t: 'Making something that has never existed, like writing, music, design or art', k: 'A' },
  { t: 'Persuading people to try an idea', k: 'E' },
  { t: 'Keeping records, plans and details in order', k: 'C' },
  { t: 'Working outdoors or with tools and machines', k: 'R' },
  { t: 'Teaching or explaining something to others', k: 'S' },
  { t: 'Reading or researching until I truly understand a topic', k: 'I' },
  { t: 'Doing things my own way rather than by a set recipe', k: 'A' },
  { t: 'Taking charge when a group needs direction', k: 'E' },
  { t: 'Following a clear process to get it exactly right', k: 'C' },
  { t: 'Ending the day with something real I can point to', k: 'R' },
  { t: 'Being part of a team that looks after people', k: 'S' },
  { t: 'Solving puzzles that have no obvious answer', k: 'I' },
  { t: 'Noticing beauty and small details in everyday things', k: 'A' },
  { t: 'Starting something and taking a risk on it', k: 'E' },
  { t: 'Making a messy system tidy and reliable', k: 'C' },
];
const CHOICES = [
  { v: 0, t: 'Not for me' },
  { v: 1, t: 'Sometimes' },
  { v: 2, t: 'That is me' },
];
const URL = 'https://www.humanbased.org/purposebased/interest-test';

const PBInterestTest: React.FC = () => {
  usePageSeo({
    title: 'Interest types test (Holland code style) | PurposeBased',
    description: 'A free interest types test built on the six interest types described by John Holland. Eighteen quick statements, under 2 minutes, and your three-letter code.',
    canonical: URL,
    robots: 'noindex,follow',
  });
  const n = ITEMS.length;
  const [step, setStep] = useState(-1);
  const [ans, setAns] = useState<number[]>(() => ITEMS.map(() => -1));
  const ranked = useMemo(() => {
    const sc: Record<Key, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    ITEMS.forEach((it, i) => { if (ans[i] > 0) sc[it.k] += ans[i]; });
    const order: Key[] = ['R', 'I', 'A', 'S', 'E', 'C'];
    return order.map((k, i) => ({ k, v: sc[k], i })).sort((a, b) => b.v - a.v || a.i - b.i);
  }, [ans]);

  let body: React.ReactNode;
  if (step < 0) {
    body = (
      <div>
        <p className="pbt-label">PurposeBased · Preview</p>
        <h1 className="pbt-h1">Which kind of work interests you?</h1>
        <p className="pbt-lead">
          A free interest types test. Eighteen quick statements, under 2 minutes, and you get a three-letter code that shows the kinds of work you are naturally drawn to. It is built on the six interest types described by the psychologist John Holland, often called Holland codes.
        </p>
        <button type="button" className="pbt-btn" onClick={() => setStep(0)}>Start</button>
        <Privacy />
      </div>
    );
  } else if (step < n) {
    const it = ITEMS[step];
    body = (
      <div>
        <div className="pbt-bar" aria-hidden="true"><i style={{ width: `${(step / n) * 100}%` }} /></div>
        <div className="pbt-count" role="status" aria-live="polite">
          <span className="pbt-count-n">{step + 1} of {n}</span>
          <span>statements. How much is this you?</span>
        </div>
        <h1 className="pbt-q">I like {it.t.charAt(0).toLowerCase() + it.t.slice(1)}</h1>
        <ul className="pbt-opts">
          {CHOICES.map((c) => (
            <li key={c.v}>
              <button type="button" className={`pbt-opt${ans[step] === c.v ? ' on' : ''}`} aria-pressed={ans[step] === c.v}
                onClick={() => { setAns((p) => p.map((x, i) => (i === step ? c.v : x))); setTimeout(() => setStep((s) => s + 1), 180); }}>
                {c.t}
              </button>
            </li>
          ))}
        </ul>
        <div className="pbt-actions">
          {step > 0 && <button type="button" className="pbt-btn pbt-btn--ghost" onClick={() => setStep(step - 1)}>Back</button>}
        </div>
        <Privacy />
      </div>
    );
  } else {
    const top = ranked.slice(0, 3);
    body = (
      <div>
        <p className="pbt-label">Your interest code</p>
        <h1 className="pbt-h1">{top.map((x) => x.k).join('')}</h1>
        <p className="pbt-lead">Your three strongest interest types, in order: {top.map((x) => KINDS[x.k].name).join(', ')}.</p>
        {top.map((x, i) => (
          <div className="pbt-card" key={x.k}>
            <p className="pbt-label">{i === 0 ? 'Your strongest' : i === 1 ? 'Second' : 'Third'} · {x.k}</p>
            <h3 className="pbt-card-h">{KINDS[x.k].name}</h3>
            <p className="pbt-card-p"><em>{KINDS[x.k].line}</em></p>
            <p className="pbt-card-p">{KINDS[x.k].text}</p>
            <p className="pbt-card-use">Fields to look at: {KINDS[x.k].fields}</p>
          </div>
        ))}
        <div className="pbt-actions">
          <button type="button" className="pbt-btn pbt-btn--ghost" onClick={() => { setAns(ITEMS.map(() => -1)); setStep(-1); }}>Take it again</button>
          <Link to="/purposebased/test" className="pbt-btn pbt-btn--ghost">Take the strengths test</Link>
        </div>
        <AppCta place="interest_result" />
        <p className="pbt-privacy">This test is our own, written from scratch and inspired by John Holland’s six interest types. It is a starting point for thinking about work, not a verdict. It is not affiliated with or endorsed by any publisher of other interest assessments.</p>
      </div>
    );
  }
  return (
    <section className="pbt">
      {body}
      <style>{PBT_CSS}</style>
    </section>
  );
};

export default PBInterestTest;
