import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';
import { TEST_VALUES } from '../../../content/pbTest';
import { VALUE_ORDER, VALUE_QUESTIONS } from '../../../content/pbValuesTest';
import { AppCta, PBT_CSS, Privacy } from './PBTest';

// Free values test: the app's ten "what matters most" questions, tallied the same way as the app.
// Runs in the browser only. Nothing is sent, stored or put in the address.
const URL = 'https://www.humanbased.org/purposebased/values-test';

function rank(picks: string[]) {
  const tally: Record<string, number> = {};
  VALUE_ORDER.forEach((k) => { tally[k] = 0; });
  picks.forEach((k) => { if (k) tally[k] = (tally[k] || 0) + 1; });
  return VALUE_ORDER.map((k, i) => ({ k, v: tally[k], i }))
    .filter((x) => x.v > 0).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 5);
}

const PBValuesTest: React.FC = () => {
  usePageSeo({
    title: 'Free values test: what matters most to you? | PurposeBased',
    description:
      'A free values test. Ten questions, under 2 minutes, to see what matters most to you: meaning, freedom, mastery, belonging, security, money or recognition. Your answers stay in your browser.',
    canonical: URL,
    og: { type: 'website', url: URL },
  });
  const n = VALUE_QUESTIONS.length;
  const [step, setStep] = useState(-1);
  const [picks, setPicks] = useState<string[]>(() => VALUE_QUESTIONS.map(() => ''));
  const top = useMemo(() => (step >= n ? rank(picks) : []), [step, picks, n]);

  let body: React.ReactNode;
  if (step < 0) {
    body = (
      <div>
        <p className="pbt-label">PurposeBased</p>
        <h1 className="pbt-h1">What matters most to you?</h1>
        <p className="pbt-lead">
          A free values test. Ten short questions, under 2 minutes. See which of seven values you lean on most, and what to do with that when you choose work and plan your days.
        </p>
        <button type="button" className="pbt-btn" onClick={() => setStep(0)}>Start</button>
        <Privacy />
        <p className="pbt-privacy">Looking for your strengths? Try the <Link to="/purposebased/test" style={{ color: '#ffc864' }}>free strengths and career test</Link>.</p>
      </div>
    );
  } else if (step < n) {
    const q = VALUE_QUESTIONS[step];
    const chosen = picks[step];
    body = (
      <div>
        <div className="pbt-bar" aria-hidden="true"><i style={{ width: `${(step / n) * 100}%` }} /></div>
        <div className="pbt-count" role="status" aria-live="polite">
          <span className="pbt-count-n">{step + 1} of {n}</span>
          <span>questions. Pick the one that fits you best.</span>
        </div>
        <h1 className="pbt-q">{q.p}</h1>
        <ul className="pbt-opts">
          {q.o.map((o) => (
            <li key={o.k}>
              <button type="button" className={`pbt-opt${chosen === o.k ? ' on' : ''}`} aria-pressed={chosen === o.k}
                onClick={() => setPicks((prev) => prev.map((x, i) => (i === step ? o.k : x)))}>
                {o.t}
              </button>
            </li>
          ))}
        </ul>
        <div className="pbt-actions">
          {step > 0 && <button type="button" className="pbt-btn pbt-btn--ghost" onClick={() => setStep(step - 1)}>Back</button>}
          <button type="button" className="pbt-btn" disabled={!chosen} onClick={() => setStep(step + 1)}>
            {!chosen ? 'Pick one' : `${step === n - 1 ? 'See my values' : 'Continue'} (${step + 1} of ${n})`}
          </button>
        </div>
        <Privacy />
      </div>
    );
  } else {
    body = (
      <div>
        <p className="pbt-label">Your values</p>
        <h1 className="pbt-h1">{TEST_VALUES[top[0]?.k]?.t || 'Your values'} comes first</h1>
        <p className="pbt-lead">Your five strongest values, in order. Use them as a filter: weigh every option against the top two.</p>
        {top.map((x, i) => {
          const v = TEST_VALUES[x.k];
          return v ? (
            <div className="pbt-card" key={x.k}>
              <p className="pbt-label">{i + 1}. {i === 0 ? 'Your strongest value' : 'Also strong'}</p>
              <h3 className="pbt-card-h">{v.t}</h3>
              <p className="pbt-card-p">{v.d}</p>
              <p className="pbt-card-use">{v.use}</p>
            </div>
          ) : null;
        })}
        <div className="pbt-actions">
          <button type="button" className="pbt-btn pbt-btn--ghost" onClick={() => { setPicks(VALUE_QUESTIONS.map(() => '')); setStep(-1); }}>Take it again</button>
          <Link to="/purposebased/test" className="pbt-btn pbt-btn--ghost">Take the strengths test</Link>
        </div>
        <AppCta place="values_result" />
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

export default PBValuesTest;
