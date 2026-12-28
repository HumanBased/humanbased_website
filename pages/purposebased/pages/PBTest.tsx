import React, { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import StoreButtons from '../StoreButtons';
import { TEST_QUESTIONS, TEST_STRENGTHS, TEST_TYPES, TOUCH, type TestType } from '../../../content/pbTest';

// Free web test: the app's six quick-start questions, scored the same way as the app's first picture.
// Everything happens in the browser. Nothing is sent, stored or put in the address. The shareable page
// (/purposebased/test/<type>) carries only the type, never the answers.
const ORIGIN = 'https://www.humanbased.org';

const ART: Record<string, string> = {
  teal: 'linear-gradient(135deg, #1b5c63, #0d2a3a)',
  night: 'linear-gradient(135deg, #2a3a73, #0a1628)',
  walkers: 'linear-gradient(135deg, #7a5a2c, #2a1f14)',
  trail: 'linear-gradient(135deg, #3e6b4a, #14261c)',
  dawn: 'linear-gradient(135deg, #c98b5b, #3a2250)',
  summit: 'linear-gradient(135deg, #6f86b8, #1a2748)',
};

type Scores = Record<string, number>;

function compute(answers: number[][]) {
  const s: Scores = {};
  TEST_QUESTIONS.forEach((q, qi) => {
    (answers[qi] || []).forEach((oi) => {
      const g = q.o[oi]?.g || {};
      Object.keys(g).forEach((k) => { s[k] = (s[k] || 0) + g[k]; });
    });
  });
  const ranked = TEST_TYPES.map((t, i) => ({ t, v: s[t.key] || 0, i })).sort((a, b) => b.v - a.v || a.i - b.i);
  const first = ranked[0].v > 0 ? ranked[0].t : TEST_TYPES[0];
  const second = ranked[1] && ranked[1].v > 0 ? ranked[1].t : null;
  const strengths = TEST_STRENGTHS.map((t, i) => ({ t, v: s[t.key] || 0, i }))
    .filter((x) => x.v > 0).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 3).map((x) => x.t);
  return { first, second, strengths };
}

const TypeArt: React.FC<{ type: TestType; big?: boolean }> = ({ type, big }) => (
  <div className={`pbt-art${big ? ' pbt-art--big' : ''}`} style={{ background: ART[type.art] || ART.night }} aria-hidden="true">
    <span>{type.name.replace('The ', '').charAt(0)}</span>
  </div>
);

const Privacy = () => <p className="pbt-privacy">Your answers stay in this browser. Nothing is sent anywhere.</p>;

const AppCta: React.FC<{ place: string }> = ({ place }) => (
  <div className="pbt-cta">
    <h2 className="pbt-h2">This is the first picture</h2>
    <p className="pbt-p">
      The full reading in the PurposeBased app goes much further: where you thrive, how you work, what drains you, how you learn
      best, and careers that fit. Free to start on iPhone and Android.
    </p>
    <StoreButtons campaign="landing" place={place} />
  </div>
);

const Share: React.FC<{ slug: string }> = ({ slug }) => {
  const [done, setDone] = useState(false);
  const url = `${ORIGIN}/purposebased/test/${slug}`;
  const go = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: 'PurposeBased', url }); return; }
      await navigator.clipboard.writeText(url);
      setDone(true);
    } catch { /* cancelled */ }
  };
  return <button type="button" className="pbt-btn pbt-btn--ghost" onClick={go}>{done ? 'Link copied' : 'Share this type'}</button>;
};

const Result: React.FC<{ first: TestType; second: TestType | null; strengths: typeof TEST_STRENGTHS; onAgain?: () => void }> = ({ first, second, strengths, onAgain }) => (
  <div>
    <TypeArt type={first} big />
    <p className="pbt-label">Your first picture</p>
    <h1 className="pbt-h1">{first.name}</h1>
    {second && second.key !== first.key && <p className="pbt-touch">{TOUCH} {second.name.replace('The ', '')}</p>}
    <p className="pbt-line">{first.line}</p>
    <p className="pbt-p">{first.insight}</p>
    {strengths.length > 0 && (
      <>
        <h2 className="pbt-h2">Your strongest three</h2>
        <ul className="pbt-strengths">
          {strengths.map((s) => (
            <li key={s.key}><strong>{s.t}</strong><span>{s.d}</span><em>{s.use}</em></li>
          ))}
        </ul>
      </>
    )}
    <div className="pbt-actions">
      <Share slug={first.slug} />
      {onAgain && <button type="button" className="pbt-btn pbt-btn--ghost" onClick={onAgain}>Take it again</button>}
    </div>
    <AppCta place="test_result" />
  </div>
);

const PBTest: React.FC = () => {
  const { type } = useParams<{ type?: string }>();
  const typePage = type ? TEST_TYPES.find((t) => t.slug === type) : undefined;
  const [step, setStep] = useState(-1); // -1 intro, 0..n-1 questions, n result
  const [answers, setAnswers] = useState<number[][]>(() => TEST_QUESTIONS.map(() => []));
  const n = TEST_QUESTIONS.length;
  const result = useMemo(() => (step >= n ? compute(answers) : null), [step, answers, n]);

  const url = typePage ? `${ORIGIN}/purposebased/test/${typePage.slug}` : `${ORIGIN}/purposebased/test`;
  usePageSeo({
    title: typePage
      ? `${typePage.name}: what are you good at? | PurposeBased`
      : 'What are you good at? A free two-minute test | PurposeBased',
    description: typePage
      ? `${typePage.line} ${typePage.insight}`
      : 'Six questions, two minutes. See the strengths you naturally lean on and the kind of work that suits them. Your answers stay in your browser.',
    canonical: url,
    og: { type: 'website', url },
  });

  if (type && !typePage) return <Navigate to="/purposebased/test" replace />;

  const toggle = (qi: number, oi: number) => {
    const q = TEST_QUESTIONS[qi];
    setAnswers((prev) => {
      const cur = prev[qi];
      const next = cur.includes(oi) ? cur.filter((x) => x !== oi) : cur.length < q.multi ? [...cur, oi] : cur;
      return prev.map((a, i) => (i === qi ? next : a));
    });
  };

  let body: React.ReactNode;
  if (typePage) {
    const others = TEST_TYPES.filter((t) => t.key !== typePage.key);
    body = (
      <>
        <Result first={typePage} second={null} strengths={[]} />
        <div className="pbt-take">
          <h2 className="pbt-h2">Are you {typePage.name.replace('The ', 'the ')}?</h2>
          <p className="pbt-p">Six questions, about two minutes. See which picture fits you.</p>
          <Link to="/purposebased/test" className="pbt-btn">Take the test</Link>
        </div>
        <h2 className="pbt-h2">The other types</h2>
        <ul className="pbt-types">
          {others.map((t) => (
            <li key={t.key}><Link to={`/purposebased/test/${t.slug}`}><TypeArt type={t} /><span>{t.name}</span></Link></li>
          ))}
        </ul>
      </>
    );
  } else if (step < 0) {
    body = (
      <div>
        <p className="pbt-label">PurposeBased</p>
        <h1 className="pbt-h1">What are you good at?</h1>
        <p className="pbt-lead">
          Six questions, about two minutes. See the strengths you naturally lean on, and the kind of work that suits them.
        </p>
        <button type="button" className="pbt-btn" onClick={() => setStep(0)}>Start</button>
        <Privacy />
      </div>
    );
  } else if (step < n) {
    const q = TEST_QUESTIONS[step];
    const chosen = answers[step];
    body = (
      <div>
        <div className="pbt-bar" aria-hidden="true"><i style={{ width: `${(step / n) * 100}%` }} /></div>
        <p className="pbt-label">Question {step + 1} of {n}</p>
        <h1 className="pbt-q">{q.p}</h1>
        <p className="pbt-sub">{q.sub}</p>
        <ul className="pbt-opts">
          {q.o.map((o, oi) => (
            <li key={o.t}>
              <button type="button" className={`pbt-opt${chosen.includes(oi) ? ' on' : ''}`} aria-pressed={chosen.includes(oi)} onClick={() => toggle(step, oi)}>
                {o.t}
              </button>
            </li>
          ))}
        </ul>
        <div className="pbt-actions">
          {step > 0 && <button type="button" className="pbt-btn pbt-btn--ghost" onClick={() => setStep(step - 1)}>Back</button>}
          <button type="button" className="pbt-btn" disabled={chosen.length === 0} onClick={() => setStep(step + 1)}>
            {step === n - 1 ? 'See my picture' : 'Continue'}
          </button>
        </div>
        <Privacy />
      </div>
    );
  } else if (result) {
    body = (
      <Result
        first={result.first}
        second={result.second}
        strengths={result.strengths}
        onAgain={() => { setAnswers(TEST_QUESTIONS.map(() => [])); setStep(-1); }}
      />
    );
  }

  return (
    <section className="pbt">
      {body}
      <style>{`
        .pbt { --pb-gold: #ffc864; --pb-text: #cadcf0; display: block; max-width: 720px; margin: 0 auto; padding: 64px 1.5rem 96px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; color: var(--pb-text); }
        .pbt-label { font-size: 13px; letter-spacing: 2px; text-transform: uppercase; color: var(--pb-gold); margin: 0 0 14px; }
        .pbt-h1 { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-weight: 300; font-size: clamp(38px, 6vw, 60px); line-height: 1.1; color: #fff; margin: 0 0 16px; }
        .pbt-q { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-weight: 400; font-size: clamp(28px, 4.4vw, 40px); line-height: 1.2; color: #fff; margin: 0 0 10px; }
        .pbt-h2 { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-weight: 400; font-size: clamp(24px, 3.2vw, 30px); color: var(--pb-gold); margin: 40px 0 14px; }
        .pbt-lead, .pbt-p { font-size: 17px; font-weight: 300; line-height: 1.7; margin: 0 0 24px; }
        .pbt-line { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-size: clamp(22px, 3vw, 28px); font-style: italic; color: #fff; margin: 0 0 18px; }
        .pbt-touch { margin: -6px 0 14px; color: #9db3cc; font-size: 15px; }
        .pbt-sub { color: #9db3cc; font-size: 15px; margin: 0 0 22px; }
        .pbt-privacy { font-size: 14px; color: #9db3cc; margin: 22px 0 0; }
        .pbt-bar { height: 3px; background: rgba(255,255,255,0.12); border-radius: 3px; margin-bottom: 28px; }
        .pbt-bar i { display: block; height: 100%; background: var(--pb-gold); border-radius: 3px; transition: width .3s ease; }
        .pbt-opts { list-style: none; margin: 0 0 26px; padding: 0; display: grid; gap: 10px; }
        .pbt-opt { width: 100%; text-align: left; font: inherit; font-size: 16px; color: #e6eef8; padding: 15px 18px; border-radius: 12px; border: 1px solid rgba(255,200,100,0.22); background: rgba(255,255,255,0.03); cursor: pointer; transition: border-color .15s ease, background .15s ease; }
        .pbt-opt:hover { border-color: rgba(255,200,100,0.55); }
        .pbt-opt.on { border-color: var(--pb-gold); background: rgba(255,200,100,0.12); color: #fff; }
        .pbt-opt:focus-visible, .pbt-btn:focus-visible { outline: 2px solid var(--pb-gold); outline-offset: 3px; }
        .pbt-actions { display: flex; gap: 12px; flex-wrap: wrap; margin: 6px 0 0; }
        .pbt-btn { display: inline-block; font: inherit; font-size: 16px; font-weight: 500; text-decoration: none; padding: 13px 28px; border-radius: 999px; border: 1px solid var(--pb-gold); background: var(--pb-gold); color: #0a1628; cursor: pointer; }
        .pbt-btn:disabled { opacity: .4; cursor: default; }
        .pbt-btn--ghost { background: transparent; color: var(--pb-gold); }
        .pbt-art { width: 110px; height: 110px; border-radius: 50%; display: grid; place-items: center; margin: 0 0 22px; border: 1px solid rgba(255,255,255,0.18); }
        .pbt-art span { font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif; font-size: 46px; color: #fff; }
        .pbt-art--big { width: 150px; height: 150px; }
        .pbt-art--big span { font-size: 64px; }
        .pbt-strengths { list-style: none; margin: 0 0 28px; padding: 0; display: grid; gap: 12px; }
        .pbt-strengths li { display: grid; gap: 4px; padding: 16px 18px; border-radius: 12px; border: 0.5px solid rgba(255,200,100,0.22); background: linear-gradient(135deg, rgba(255,200,100,0.06), rgba(255,255,255,0.02)); }
        .pbt-strengths strong { color: #fff; font-weight: 500; font-size: 17px; }
        .pbt-strengths span { font-weight: 300; }
        .pbt-strengths em { font-style: normal; font-size: 14px; color: #9db3cc; }
        .pbt-cta { margin-top: 36px; padding: 28px 26px; border-radius: 16px; border: 0.5px solid rgba(255,200,100,0.3); background: rgba(255,200,100,0.05); }
        .pbt-cta .pbt-h2 { margin-top: 0; }
        .pbt-cta .pbsb-row { --bh: clamp(40px, 11vw, 52px); flex-direction: row; flex-wrap: wrap; justify-content: flex-start; align-items: center; align-self: auto; width: auto; gap: 14px; }
        .pbt-take { margin-top: 12px; }
        .pbt-types { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 16px; }
        .pbt-types a { display: flex; flex-direction: column; align-items: center; gap: 8px; text-decoration: none; color: #fff; text-align: center; font-size: 15px; }
        .pbt-types .pbt-art { margin: 0; width: 84px; height: 84px; }
        .pbt-types .pbt-art span { font-size: 34px; }
        @media (max-width: 600px) { .pbt { padding: 40px 1.25rem 64px; } }
      `}</style>
    </section>
  );
};

export default PBTest;
