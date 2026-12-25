import { brand, brandNode } from '../../../config/brand';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageSeo } from '../../../hooks/usePageSeo';

// PurposeBased affiliate / partner program sell page.
// Same design tokens, scroll-reveal, and premium card treatment as PBHome.
// Scoped under .pbp, Cormorant for headings, DM Sans for body/labels.

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/meaqodbp';

const PB_URL = 'https://www.humanbased.org/purposebased';
const PARTNERS_URL = 'https://www.humanbased.org/purposebased/partners';

const ADVANTAGES: { title: string; body: string }[] = [
  {
    title: 'Honest reviews only',
    body:
      'Recommend PurposeBased exactly as you experience it. We do not ask you to sell. We ask you to share. Authentic referrals convert better and build more trust with your audience.',
  },
  {
    title: 'A commission for every new subscriber',
    body:
      'Unlike a sponsored post that disappears in 24 hours, you earn a commission for every new subscriber your audience brings. As your audience grows, your income grows with it.',
  },
  {
    title: 'Direct product influence',
    body:
      'Active partners get a direct line to our product team. Your feedback shapes the roadmap. You are not just promoting the product. You are helping build it.',
  },
  {
    title: 'Track record that opens doors',
    body:
      'Successfully distributing a mission-aligned software product builds a proven track record: sales ability, audience trust, business maturity. This is a career asset.',
  },
];

const REWARD_ROWS: { sub: string; rate: string; earn: string }[] = [
  { sub: '1-100 subscribers', rate: '€1.00 / subscriber', earn: 'Up to €100 in a month' },
  { sub: '101-500 subscribers', rate: '€2.00 / subscriber', earn: 'Up to €1,000 in a month' },
  { sub: '501-750 subscribers', rate: '€3.00 / subscriber', earn: 'Up to €2,250 in a month' },
  { sub: '751-1,000 subscribers', rate: '€4.00 / subscriber', earn: 'Up to €4,000 in a month' },
  { sub: '1,001+ subscribers', rate: '€5.00 / subscriber', earn: 'Uncapped' },
];

const STEPS: { title: string; body: string }[] = [
  {
    title: 'Apply',
    body:
      'Fill in the application below. We review every submission personally and respond within 3 business days.',
  },
  {
    title: 'Get your code',
    body:
      'Once accepted, you receive a unique App Store promo code with your name on it. Share it anywhere your audience is.',
  },
  {
    title: 'Share honestly',
    body:
      'Promote PurposeBased authentically to your audience. At least two mentions per month. No scripts, no pressure.',
  },
  {
    title: 'Get paid',
    body:
      'Once a month we send you a statement from our App Store reports: the new paid subscribers on your code, minus any refunds. You send an invoice and receive payment within 30 days.',
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'How does my code work?',
    a: 'Your audience enters your promo code in the App Store when they subscribe to the PurposeBased iPhone app. Your code works on both Blissed plans, monthly and yearly. Apple records every redemption against your code, so there is nothing for you to set up.',
  },
  {
    q: 'When and how do I get paid?',
    // TODO(Lui): this wording assumes the sandbox test shows refunds per promoter offer in Apple's reports. Check it against the test result before relying on it.
    a: 'New subscribers from one month are counted in the statement we send after the following month ends, so every subscriber counted is about 30 days old. The statement is taken from our App Store reports and shows the new paid subscribers on your code, minus any refunds. You then send us an invoice for that amount. We process payment within 30 days by bank transfer.',
  },
  {
    q: 'What counts as a new subscriber?',
    a: 'A unique individual who redeems your code and makes their first paid purchase of Blissed, monthly or yearly. You earn one commission for each new subscriber, once. A subscriber counts only if the purchase is not refunded. Refunded subscriptions and self-referrals do not count.',
  },
  {
    q: 'What happens if a subscriber gets a refund?',
    a: 'Refunded subscriptions are never counted. Each statement shows the new paid subscribers on your code minus the refunds Apple reports against it. If a refund arrives after a subscriber was already counted and paid, it is deducted from your next statement, and any balance carries forward until it is cleared.',
  },
  {
    q: 'What is not allowed?',
    a: 'Subscribing yourself, or arranging for people to subscribe with your code and then claim a refund, is not allowed. If Apple reports show a code being used to earn commission on subscriptions that are then refunded, we may withhold the commission concerned, deduct it from later statements and end the partnership. We show you the numbers behind any such decision.',
  },
  {
    q: 'Is there a limit on how many partners you work with?',
    a: 'Yes. We work with a small group of promoters at a time, and every promoter has their own code. When the group is full, we may bring in a new partner and end the partnership of the promoter who brings the fewest new paid subscribers, so the group stays the same size. Partners are compared on the new paid subscribers Apple counts for their code. We tell you in writing if your partnership is ending, and you are paid for every subscriber counted up to that date.',
  },
  {
    q: 'Can I promote other products at the same time?',
    a: 'Yes. This agreement is fully non-exclusive. You are free to promote other platforms, products, or services including direct competitors.',
  },
  {
    q: 'Is there a minimum audience size to apply?',
    a: 'No minimum. We look at fit and authenticity, not follower count. If you genuinely use and believe in PurposeBased, we want to hear from you.',
  },
  {
    q: 'What do I need to disclose to my audience?',
    a: 'You must clearly disclose the partnership on all promotional content: #ad, #partner, or a clear verbal disclosure. This is both a legal requirement and the right thing to do.',
  },
  {
    q: 'Can I see my earnings independently?',
    a: 'Yes, in part. Apple records how many people redeem your code, not how many euros that was. Every month we send you the new paid subscribers on your code, minus any refunds, from our App Store reports, and your commission is that number multiplied by your rate. We cannot give you a live dashboard, because App Store reports are only available to our team.',
  },
];

const PROVIDE_ITEMS: { title: string; body: string }[] = [
  {
    title: 'Unique promo code',
    body: 'Tracked through the App Store. Share it anywhere. Works on any platform.',
  },
  {
    title: 'Monthly report',
    body: 'Every month you receive your verified redemptions and earnings, taken from our App Store reports.',
  },
  {
    title: 'Creative assets',
    body: 'Product screenshots, brand materials, and copy templates ready to use.',
  },
  {
    title: 'Direct support',
    body: 'A dedicated line to the HumanBased team for questions, feedback, and feature requests.',
  },
];

const ASK_ITEMS: string[] = [
  'Use the product before promoting it. Authentic recommendations convert better and protect your audience.',
  'At least two promotional mentions per calendar month.',
  'Clear partnership disclosure on all content (#ad or #partner).',
];

const PROMOTER_LIST = [
  'Personal promo code tracked through the App Store',
  'Honest review encouraged, no scripts provided',
  'One commission for each new subscriber, paid once',
  'Direct feedback line to the product team',
  'Access to visual assets and partner materials',
];

const ORG_LIST = [
  'Group access arrangements available',
  'Bulk pricing on request',
  'White-label partner materials',
  'Co-branded content support',
  'Direct support from the HumanBased team',
];

const PBPartners: React.FC = () => {
  usePageSeo({
    title: 'PurposeBased | Partner Program',
    description:
      'Join the PurposeBased partner program: earn a commission for every new subscriber you bring, tracked through the App Store, with real product influence and support.',
    canonical: PARTNERS_URL,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'PurposeBased', item: PB_URL },
        { '@type': 'ListItem', position: 2, name: 'Partner Program', item: PARTNERS_URL },
      ],
    },
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [channels, setChannels] = useState<{ platform: string; link: string }[]>([
    { platform: '', link: '' },
  ]);

  const addChannel = () =>
    setChannels((prev) => [...prev, { platform: '', link: '' }]);
  const removeChannel = (idx: number) =>
    setChannels((prev) => prev.filter((_, i) => i !== idx));
  const updateChannel = (idx: number, key: 'platform' | 'link', value: string) =>
    setChannels((prev) => prev.map((c, i) => (i === idx ? { ...c, [key]: value } : c)));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll('.pb-section')) as HTMLElement[];

    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((s) => s.classList.add('pb-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('pb-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pbp" ref={rootRef}>
      {/* ============ SECTION 1 - HERO ============ */}
      <section className="pb-section pbp-sec pbp-hero">
        <div className="pbp-wrap">
          <p className="pbp-label">Partner program</p>
          <h1 className="pbp-h1">Distribute real agency. Build your track record.</h1>
          <p className="pbp-h1-sub">
            An affiliate model for people who want to recommend something worth recommending.
          </p>
          <hr className="pbp-rule" />
        </div>
      </section>

      {/* ============ SECTION 2 - WHY THIS IS DIFFERENT ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">A better offer</p>
          <h2 className="pbp-h2">Most monetization sells your audience short.</h2>
          <hr className="pbp-rule" />
          <p className="pbp-body" style={{ maxWidth: 640 }}>
            Most social media affiliate programs ask you to push low-value products, forced
            sponsorships, or temporary hype. Partnering with <span translate="no">PurposeBased</span> gives you a tangible, deeply
            useful tool to recommend, backed by a social enterprise that reinvests profits into
            society.
          </p>
          <p className="pbp-body" style={{ maxWidth: 640, marginTop: 18 }}>
            As an official <span translate="no">PurposeBased</span> promoter, you earn a commission on every new subscriber you
            bring in. One commission for each new subscriber, paid once. Not a fixed fee. It grows
            with your audience.
          </p>

          <div className="pbp-adv-grid">
            {ADVANTAGES.map((a) => (
              <div key={brandNode(a.title)} className="pbp-pill">
                <h3 className="pbp-pill-title">{brandNode(a.title)}</h3>
                <p className="pbp-pill-body">{brandNode(a.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 3 - THE REWARD STRUCTURE ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">The reward structure</p>
          <h2 className="pbp-h2">Performance-based. Transparent. Yours to verify.</h2>
          <hr className="pbp-rule" />
          <p className="pbp-body" style={{ maxWidth: 620 }}>
            Every euro is earned per new paid subscriber, once. The more new subscribers you bring
            in a month, the higher your rate. All tracked through App Store reports.
          </p>

          <div className="pbp-rtable">
            <div className="pbp-rtable-head">
              <span>New subscribers</span>
              <span>Commission each</span>
              <span>Your earnings*</span>
            </div>
            {REWARD_ROWS.map((r, i) => (
              <div
                key={brandNode(r.sub)}
                className={`pbp-rrow${i % 2 === 1 ? ' pbp-rrow--alt' : ''}${
                  i === REWARD_ROWS.length - 1 ? ' pbp-rrow--top' : ''
                }`}
              >
                <span className="pbp-rrow-sub">{brandNode(r.sub)}</span>
                <span className="pbp-rrow-rate">{r.rate}</span>
                <span className="pbp-rrow-earn">{r.earn}</span>
              </div>
            ))}
          </div>

          <div className="pbp-rtable-notes">
            <p className="pbp-rtable-note">
              * Earnings shown are illustrative maximums per tier. Actual earnings depend on how many
              new subscribers you bring in each month.
            </p>
            <p className="pbp-rtable-note">
              Rates apply to new paid subscribers per calendar month. Refunded subscriptions and
              self-referrals are excluded.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SECTION 3A - HOW IT WORKS ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">How it works</p>
          <h2 className="pbp-h2">Four steps from application to income.</h2>
          <hr className="pbp-rule" />

          <div className="pbp-steps">
            {STEPS.map((s, i) => (
              <div key={brandNode(s.title)} className="pbp-step">
                <div className="pbp-step-num">{i + 1}</div>
                <h3 className="pbp-step-title">{brandNode(s.title)}</h3>
                <p className="pbp-step-body">{brandNode(s.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 3B - APP STORE TRANSPARENCY ============ */}
      {/* TODO(Lui): confirm in App Store Connect that redemptions per custom code can be counted, and decide the tier basis (new subscribers per calendar month, as the table says). */}
      <section className="pb-section pbp-stripe">
        <div className="pbp-stripe-grid">
          <div className="pbp-stripe-text">
            <p className="pbp-label">Transparency</p>
            <h2 className="pbp-stripe-h2">Your earnings. Counted by Apple, not by us.</h2>
            <hr className="pbp-rule" />
            <p className="pbp-body" style={{ maxWidth: 560 }}>
              Every subscription that comes through your code is recorded by Apple, the App Store
              that sells the app. When someone subscribes with your promo code, Apple counts the
              redemption against your code.
            </p>
            <p className="pbp-body" style={{ maxWidth: 560, marginTop: 18 }}>
              Apple reports how many people redeemed your code, not how many euros that was. Every
              month we send you the new paid subscribers on your code, minus any refunds, taken from
              our App Store reports, and your commission is that number multiplied by your rate. App
              Store reports are only open to our team, so this is a monthly statement, not a live
              dashboard.
            </p>
            <p className="pbp-stripe-aside">
              We chose this model deliberately. Transparency is not a feature. It is the foundation of
              a partnership worth having.
            </p>
          </div>

          <div className="pbp-stripe-card">
            <p className="pbp-stripe-card-label">Your monthly report</p>
            <div className="pbp-stripe-stat">
              <span className="pbp-stripe-num">-</span>
              <span className="pbp-stripe-stat-label">New subscribers</span>
            </div>
            <div className="pbp-stripe-stat">
              <span className="pbp-stripe-num">-</span>
              <span className="pbp-stripe-stat-label">Commission earned</span>
            </div>
            <div className="pbp-stripe-stat">
              <span className="pbp-stripe-num">-</span>
              <span className="pbp-stripe-stat-label">This month&rsquo;s redemptions</span>
            </div>
            <p className="pbp-stripe-live">Sent monthly from our App Store reports.</p>
            <p className="pbp-stripe-powered">Counted by Apple</p>
          </div>
        </div>
      </section>

      {/* ============ SECTION 4 - TWO TRACKS ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">Two ways to partner</p>
          <h2 className="pbp-h2">Choose the track that fits you.</h2>
          <hr className="pbp-rule" />

          <div className="pbp-tracks">
            <div className="pbp-track">
              <span className="pbp-track-label">FOR CREATORS, COACHES &amp; INFLUENCERS</span>
              <h3 className="pbp-track-title">Share what you discover.</h3>
              <p className="pbp-body" style={{ fontSize: 15 }}>
                You have an audience that trusts you. <span translate="no">PurposeBased</span> gives you something real to share:
                a tool you have actually used, that does something meaningful. Share your experience,
                your personal promo code, and earn a commission for every new subscriber.
              </p>
              <ul className="pbp-track-list">
                {PROMOTER_LIST.map((item) => (
                  <li key={item}>{brandNode(item)}</li>
                ))}
              </ul>
            </div>

            <div className="pbp-track">
              <span className="pbp-track-label">FOR SCHOOLS, COACHES &amp; ORGANIZATIONS</span>
              <h3 className="pbp-track-title">Integrate it into your work.</h3>
              <p className="pbp-body" style={{ fontSize: 15 }}>
                Integrate <span translate="no">PurposeBased</span> into your client sessions, programs, or curriculum. Use the My
                People feature for relationship diagnostics. Save hours of baseline work. We handle
                the billing, you handle the transformation.
              </p>
              <ul className="pbp-track-list">
                {ORG_LIST.map((item) => (
                  <li key={item}>{brandNode(item)}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pbp-get">
            <p className="pbp-label">What you get</p>
            <div className="pbp-get-grid">
              {PROVIDE_ITEMS.map((item) => (
                <div key={brandNode(item.title)} className="pbp-get-card">
                  <h3 className="pbp-get-title">{brandNode(item.title)}</h3>
                  <p className="pbp-get-body">{brandNode(item.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 4A - WHAT WE ASK ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">What we ask</p>
          <div className="pbp-ask">
            {ASK_ITEMS.map((item) => (
              <div key={item} className="pbp-ask-row">
                <span className="pbp-ask-bullet">✦</span>
                <span>{brandNode(item)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 4B - FAQ ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <p className="pbp-label">Common questions</p>
          <h2 className="pbp-h2">Everything you need to know.</h2>
          <hr className="pbp-rule" />

          <div className="pbp-faq">
            {FAQ.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={brandNode(item.q)} className="pbp-faq-item">
                  <button
                    type="button"
                    className="pbp-faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    <span>{brandNode(item.q)}</span>
                    <span className="pbp-faq-toggle" aria-hidden="true">
                      {open ? '−' : '+'}
                    </span>
                  </button>
                  {open && <p className="pbp-faq-a">{typeof item.a === 'string' ? brand(item.a) : item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ SECTION 4C - BUILDING TOGETHER ============ */}
      <section className="pb-section pbp-sec">
        <div className="pbp-wrap">
          <div className="pbp-together">
            <p className="pbp-label">Building together</p>
            <h2 className="pbp-h2">We are building this together.</h2>
            <hr className="pbp-rule" />
            <p className="pbp-body" style={{ maxWidth: 620 }}>
              When you join, you become an official <span translate="no">PurposeBased</span> promoter. That is a real working
              relationship, not a link in a spreadsheet. You get active support from our team, a
              direct channel for feedback that shapes the product, and access to our Marketing
              Training Program to help you share it well.
            </p>
            <p className="pbp-body" style={{ maxWidth: 620, marginTop: 16 }}>
              We are standing by you the whole way. Your questions get answered, your ideas get
              heard, and your growth is something we work on with you.
            </p>
          </div>
        </div>
      </section>

      {/* ============ SECTION 5 - APPLICATION FORM ============ */}
      <section className="pb-section pbp-sec" ref={formRef}>
        <div className="pbp-wrap pbp-form-wrap">
          <p className="pbp-label">Apply to partner</p>
          <h2 className="pbp-h2">Tell us about yourself.</h2>
          <hr className="pbp-rule" />
          <p className="pbp-body" style={{ maxWidth: 540 }}>
            We review every application personally. If it is a good fit, we will reach out within 3
            business days.
          </p>

          <form action={FORMSPREE_ENDPOINT} method="POST" className="pbp-form">
            {/* Honeypot: Formspree discards submissions where _gotcha is filled in. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
            <div className="pbp-field">
              <label className="pbp-field-label" htmlFor="pbp-name">
                Name
              </label>
              <input id="pbp-name" name="name" className="pbp-input" type="text" required />
            </div>

            <div className="pbp-field">
              <label className="pbp-field-label" htmlFor="pbp-email">
                Email
              </label>
              <input id="pbp-email" name="email" className="pbp-input" type="email" required />
            </div>

            <div className="pbp-field">
              <label className="pbp-field-label" htmlFor="pbp-track">
                Track
              </label>
              <select
                id="pbp-track"
                name="track"
                className="pbp-input"
                defaultValue="Creator / Influencer / Coach"
              >
                <option>Creator / Influencer / Coach</option>
                <option>Organization / Institution</option>
                <option>Other</option>
              </select>
            </div>

            <div className="pbp-field">
              <label className="pbp-field-label">Channels</label>
              <p className="pbp-field-help">Add all the channels where you plan to promote</p>

              {channels.map((c, i) => (
                <div key={i} className="pbp-channel">
                  <div className="pbp-channel-grid">
                    <div>
                      <label className="pbp-field-label" htmlFor={`pbp-platform-${i}`}>
                        Platform
                      </label>
                      <input
                        id={`pbp-platform-${i}`}
                        name="platform_name[]"
                        className="pbp-input"
                        type="text"
                        placeholder="E.g., YouTube, Instagram, TikTok"
                        value={c.platform}
                        onChange={(e) => updateChannel(i, 'platform', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="pbp-field-label" htmlFor={`pbp-link-${i}`}>
                        Channel or page link
                      </label>
                      <input
                        id={`pbp-link-${i}`}
                        name="channel_link[]"
                        className="pbp-input"
                        type="url"
                        placeholder="https://..."
                        value={c.link}
                        onChange={(e) => updateChannel(i, 'link', e.target.value)}
                      />
                    </div>
                  </div>
                  {i > 0 && (
                    <button
                      type="button"
                      className="pbp-channel-remove"
                      onClick={() => removeChannel(i)}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                className="pbp-btn pbp-btn--outline"
                onClick={addChannel}
              >
                Add channel
              </button>
            </div>

            <div className="pbp-field">
              <label className="pbp-field-label" htmlFor="pbp-audience">
                Audience size
              </label>
              <select
                id="pbp-audience"
                name="audience_size"
                className="pbp-input"
                defaultValue="10,000-100,000"
              >
                <option>Under 1,000</option>
                <option>1,000-10,000</option>
                <option>10,000-100,000</option>
                <option>Over 100,000</option>
                <option>Not applicable</option>
              </select>
            </div>

            <div className="pbp-field">
              <label className="pbp-field-label" htmlFor="pbp-reason">
                Why do you want to partner with <span translate="no">PurposeBased</span>? (Tell us about your audience and
                vision)
              </label>
              <textarea
                id="pbp-reason"
                name="reason"
                className="pbp-input pbp-textarea"
                rows={4}
                placeholder="E.g., My audience is coaches and therapists who help clients discover their purpose. I believe PurposeBased aligns perfectly with our mission to..."
              />
            </div>

            <button type="submit" className="pbp-btn pbp-btn--solid pbp-btn--full">
              Send application
            </button>
          </form>
        </div>
      </section>

      {/* ============ SECTION 6 - CLOSING ============ */}
      <section className="pb-section pbp-close">
        <h2 className="pbp-close-h2">
          The best partners are the ones who actually use our products.
        </h2>
        <p className="pbp-close-body">
          Start with the free tier. See what the full convergence reading reveals. Then join our official
          promoter network and share it with the people who need it.
        </p>
        <div className="pbp-close-cta">
          <Link to="/purposebased" className="pbp-btn pbp-btn--solid">
            Start free
          </Link>
          <button type="button" className="pbp-btn pbp-btn--glass" onClick={scrollToForm}>
            Apply above
          </button>
        </div>
      </section>

      <style>{`
        .pbp {
          --pb-gold: #ffc864;
          --pb-navy: #0d1f3c;
          --pb-text: #cadcf0;
          --pb-muted: #7f97b1;
          --pb-surface: rgba(255,255,255,0.035);
          --pb-border: rgba(255,255,255,0.10);
          --pb-border-gold: rgba(255,200,100,0.22);
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
        }

        /* ---------- shared type ---------- */
        .pbp-label {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--pb-gold);
          margin: 0 0 18px;
        }
        .pbp-h1 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300;
          font-size: 54px;
          line-height: 1.14;
          color: #ffffff;
          margin: 0 0 20px;
          max-width: 860px;
        }
        .pbp-h1-sub {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-style: italic;
          font-weight: 300;
          font-size: 32px;
          line-height: 1.35;
          color: var(--pb-muted);
          margin: 0;
          max-width: 720px;
        }
        .pbp-h2 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300;
          font-size: 44px;
          line-height: 1.2;
          color: #ffffff;
          margin: 0;
        }
        .pbp-body {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 16px;
          font-weight: 300;
          line-height: 1.9;
          color: var(--pb-text);
          margin: 0;
        }
        .pbp-rule {
          width: 56px;
          height: 1px;
          background: var(--pb-gold);
          opacity: 0.55;
          border: 0;
          margin: 24px 0;
        }
        .pbp-hero .pbp-rule { margin: 32px 0 0; }

        /* ---------- buttons ---------- */
        .pbp-btn {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 14px 36px;
          border-radius: 8px;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .pbp-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -60%;
          width: 40%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.35), transparent);
          transform: skewX(-15deg);
          transition: left 0.5s ease;
        }
        .pbp-btn:hover::before { left: 120%; }
        .pbp-btn:hover { transform: translateY(-2px); }
        .pbp-btn:disabled { opacity: 0.6; cursor: default; transform: none; }
        .pbp-btn:disabled::before { display: none; }
        .pbp-btn--solid {
          background: linear-gradient(135deg, rgba(255,200,100,0.92), rgba(220,160,50,0.88));
          border: 1px solid rgba(255,220,130,0.6);
          color: #12283f;
          box-shadow: 0 0 24px rgba(255,200,100,0.18);
        }
        .pbp-btn--glass {
          background: linear-gradient(135deg, rgba(255,200,100,0.14), rgba(255,200,100,0.05));
          border: 1px solid rgba(255,200,100,0.38);
          color: var(--pb-gold);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .pbp-btn--full { width: 100%; margin-top: 8px; }
        .pbp-btn--outline {
          background: transparent;
          border: 1px solid var(--pb-gold);
          color: var(--pb-gold);
          padding: 11px 26px;
          margin-top: 4px;
        }
        .pbp-btn--outline:hover { background: rgba(255,200,100,0.08); }

        /* ---------- scroll reveal ---------- */
        .pb-section {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .pb-section.pb-visible { opacity: 1; transform: translateY(0); }

        /* ---------- layout ---------- */
        .pbp-sec { padding: 80px 10%; }
        .pbp-wrap { max-width: 1100px; margin: 0 auto; }
        .pbp-hero { padding-top: 110px; }

        /* ---------- advantage pills ---------- */
        .pbp-adv-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 44px;
        }
        .pbp-pill {
          border: 1px solid var(--pb-border-gold);
          border-radius: 12px;
          padding: 28px 26px;
          background: var(--pb-surface);
          transition: all 0.3s ease;
        }
        .pbp-pill:hover {
          border-color: rgba(255,200,100,0.5);
          transform: translateY(-3px);
        }
        .pbp-pill-title {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 400;
          font-size: 24px;
          color: #ffffff;
          margin: 0 0 10px;
        }
        .pbp-pill-body {
          font-size: 15px;
          font-weight: 300;
          line-height: 1.75;
          color: var(--pb-muted);
          margin: 0;
        }

        /* ---------- reward structure table ---------- */
        .pbp-rtable {
          margin-top: 40px;
          max-width: 760px;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          overflow: hidden;
        }
        .pbp-rtable-head,
        .pbp-rrow {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
        }
        .pbp-rtable-head {
          padding: 12px 20px;
          border-bottom: 1px solid rgba(255,200,100,0.2);
        }
        .pbp-rtable-head span {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 12px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--pb-muted);
        }
        .pbp-rrow {
          padding: 18px 20px;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 15px;
          align-items: baseline;
        }
        .pbp-rrow--alt { background: rgba(255,255,255,0.02); }
        .pbp-rrow-sub { color: var(--pb-text); font-weight: 300; }
        .pbp-rrow-rate {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-size: 20px;
          font-weight: 400;
          color: var(--pb-gold);
        }
        .pbp-rrow-earn { font-size: 14px; color: var(--pb-muted); }
        .pbp-rrow--top {
          border: 1px solid rgba(255,200,100,0.25);
          border-radius: 8px;
        }
        .pbp-rrow--top .pbp-rrow-rate,
        .pbp-rrow--top .pbp-rrow-earn { color: #ffd98a; }
        .pbp-rtable-notes { margin-top: 18px; max-width: 760px; }
        .pbp-rtable-note {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 13px;
          font-style: italic;
          line-height: 1.7;
          color: var(--pb-muted);
          margin: 6px 0 0;
        }

        /* ---------- how it works steps ---------- */
        .pbp-steps {
          margin-top: 44px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .pbp-step { position: relative; }
        .pbp-step:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 22px;
          left: 22px;
          width: calc(100% + 20px);
          height: 1px;
          background: rgba(255,200,100,0.25);
          z-index: 0;
        }
        .pbp-step-num {
          position: relative;
          z-index: 1;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255,200,100,0.4);
          background: rgba(10,22,40,0.92);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-size: 20px;
          color: var(--pb-gold);
          margin-bottom: 18px;
        }
        .pbp-step-title {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 400;
          font-size: 22px;
          color: #ffffff;
          margin: 0 0 10px;
        }
        .pbp-step-body {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--pb-muted);
          margin: 0;
        }

        /* ---------- faq accordion ---------- */
        .pbp-faq { margin-top: 36px; max-width: 760px; }
        .pbp-faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 20px 0;
        }
        .pbp-faq-q {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          background: none;
          border: 0;
          padding: 0;
          text-align: left;
          cursor: pointer;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #ffffff;
        }
        .pbp-faq-toggle {
          flex-shrink: 0;
          font-size: 18px;
          line-height: 1;
          color: var(--pb-gold);
        }
        .pbp-faq-a {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 15px;
          line-height: 1.8;
          color: var(--pb-muted);
          padding-top: 12px;
          margin: 0;
          max-width: 680px;
        }

        /* ---------- what you get ---------- */
        .pbp-get { margin-top: 56px; }
        .pbp-get-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 26px;
        }
        .pbp-get-card {
          border: 1px solid var(--pb-border-gold);
          border-radius: 12px;
          padding: 22px 24px;
          background: var(--pb-surface);
        }
        .pbp-get-title {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 400;
          font-size: 20px;
          color: #ffffff;
          margin: 0 0 8px;
        }
        .pbp-get-body {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--pb-muted);
          margin: 0;
        }

        /* ---------- what we ask ---------- */
        .pbp-ask { margin-top: 24px; }
        .pbp-ask-row {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          padding: 11px 0;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 15px;
          font-weight: 300;
          line-height: 1.7;
          color: var(--pb-text);
          max-width: 680px;
        }
        .pbp-ask-bullet { color: var(--pb-gold); flex-shrink: 0; }

        /* ---------- two tracks ---------- */
        .pbp-tracks {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 44px;
        }
        .pbp-track {
          border: 1px solid var(--pb-border-gold);
          border-radius: 16px;
          padding: 40px 36px;
          background: var(--pb-surface);
          transition: all 0.3s ease;
        }
        .pbp-track:hover {
          border-color: rgba(255,200,100,0.5);
          transform: translateY(-3px);
        }
        .pbp-track-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--pb-gold);
          margin-bottom: 14px;
        }
        .pbp-track-title {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300;
          font-size: 30px;
          color: #ffffff;
          margin: 0 0 14px;
        }
        .pbp-track-list {
          list-style: none;
          padding: 0;
          margin: 22px 0 0;
        }
        .pbp-track-list li {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 14px;
          font-weight: 300;
          color: var(--pb-text);
          padding: 11px 0;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .pbp-track-list li:last-child { border-bottom: none; }

        /* ---------- application form ---------- */
        .pbp-form-wrap { max-width: 640px; }
        .pbp-form { margin-top: 36px; }
        .pbp-field { margin-bottom: 20px; }
        .pbp-field-label {
          display: block;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 12px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--pb-muted);
          margin-bottom: 8px;
        }
        .pbp-input {
          width: 100%;
          box-sizing: border-box;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 15px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,200,100,0.25);
          border-radius: 8px;
          padding: 14px 18px;
          color: #ffffff;
          transition: border-color 0.25s ease;
        }
        .pbp-input::placeholder { color: var(--pb-muted); }
        .pbp-input:focus {
          border-color: rgba(255,200,100,0.6);
          outline: none;
        }
        .pbp-textarea { resize: vertical; min-height: 110px; line-height: 1.6; }
        .pbp-field-help {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 13px;
          font-weight: 300;
          color: var(--pb-muted);
          margin: -2px 0 14px;
        }
        .pbp-channel {
          border: 1px solid var(--pb-border);
          border-radius: 10px;
          padding: 18px 18px 16px;
          margin-bottom: 14px;
          background: rgba(255,255,255,0.02);
        }
        .pbp-channel-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .pbp-channel-remove {
          margin-top: 12px;
          background: none;
          border: 0;
          padding: 0;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 12px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--pb-muted);
          cursor: pointer;
          transition: color 0.2s ease;
        }
        .pbp-channel-remove:hover { color: var(--pb-gold); }
        select.pbp-input { appearance: none; -webkit-appearance: none; cursor: pointer; }
        select.pbp-input option { background: #0d1f3c; color: #ffffff; }
        .pbp-form-success {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-style: italic;
          font-size: 28px;
          color: #ffffff;
          text-align: center;
          margin: 48px auto 0;
          max-width: 460px;
        }
        .pbp-form-error {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 14px;
          color: var(--pb-gold);
          margin: 14px 0 0;
        }

        /* ---------- building together card ---------- */
        .pbp-together {
          max-width: 780px;
          border: 1px solid var(--pb-border-gold);
          border-radius: 16px;
          padding: 40px 36px;
          background: linear-gradient(135deg, rgba(255,200,100,0.09), rgba(255,255,255,0.03));
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .pbp-together .pbp-h2 { font-size: 34px; }

        /* ---------- closing ---------- */
        .pbp-close {
          padding: 80px 10%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .pbp-close-h2 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300;
          font-size: 44px;
          line-height: 1.2;
          color: #ffffff;
          margin: 0;
          max-width: 620px;
        }
        .pbp-close-body {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 16px;
          font-weight: 300;
          line-height: 1.8;
          color: var(--pb-muted);
          max-width: 480px;
          margin: 22px 0 34px;
        }
        .pbp-close-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* ---------- stripe transparency ---------- */
        .pbp-stripe {
          padding: 80px 10%;
          background: linear-gradient(135deg, rgba(255,200,100,0.08) 0%, rgba(255,200,100,0.03) 100%);
          border-top: 1px solid rgba(255,200,100,0.25);
          border-bottom: 1px solid rgba(255,200,100,0.25);
        }
        .pbp-stripe-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 0.6fr 0.4fr;
          gap: 64px;
          align-items: center;
        }
        .pbp-stripe-h2 {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-weight: 300;
          font-size: 40px;
          line-height: 1.2;
          color: #ffffff;
          margin: 0;
        }
        .pbp-stripe-aside {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 15px;
          font-style: italic;
          font-weight: 300;
          line-height: 1.8;
          color: var(--pb-muted);
          max-width: 560px;
          margin: 22px 0 0;
        }
        .pbp-stripe-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,200,100,0.30);
          border-radius: 14px;
          padding: 32px 28px;
        }
        .pbp-stripe-card-label {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 11px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--pb-muted);
          margin: 0 0 8px;
        }
        .pbp-stripe-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 18px 0;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .pbp-stripe-num {
          font-family: 'Cormorant', 'Cormorant Fallback', Georgia, serif;
          font-size: 32px;
          line-height: 1;
          color: var(--pb-gold);
        }
        .pbp-stripe-stat-label {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 13px;
          color: var(--pb-muted);
        }
        .pbp-stripe-live {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 13px;
          font-style: italic;
          color: var(--pb-muted);
          text-align: center;
          margin: 20px 0 0;
        }
        .pbp-stripe-powered {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 12px;
          color: var(--pb-muted);
          text-align: center;
          margin: 14px 0 0;
        }

        /* ============================================================
           RESPONSIVE
           Desktop 1024px+ : 80px 10%  · 2-col cards · 4-col steps
           Tablet  ≤1024px : 60px 7%   · 2-col cards · 2-col steps
           Mobile  ≤768px  : 48px 5%   · single column throughout
           ============================================================ */

        /* ---------- tablet ---------- */
        @media (max-width: 1024px) {
          .pbp-h1 { font-size: 44px; }
          .pbp-h1-sub { font-size: 27px; }
          .pbp-h2, .pbp-close-h2 { font-size: 36px; }
          .pbp-stripe-h2 { font-size: 32px; }
          .pbp-sec { padding: 60px 7%; }
          .pbp-hero { padding-top: 88px; }
          .pbp-close { padding: 60px 7%; }
          .pbp-stripe { padding: 60px 7%; }
          .pbp-stripe-grid { grid-template-columns: 1fr; gap: 36px; }
          .pbp-steps { grid-template-columns: repeat(2, 1fr); gap: 28px 20px; }
          .pbp-step:not(:last-child)::after { display: none; }
          .pbp-track { padding: 32px 28px; }
        }

        /* ---------- mobile ---------- */
        @media (max-width: 768px) {
          .pbp-h1 { font-size: 36px; }
          .pbp-h1-sub { font-size: 23px; }
          .pbp-h2, .pbp-close-h2 { font-size: 30px; }
          .pbp-stripe-h2 { font-size: 28px; }
          .pbp-sec { padding: 48px 5%; }
          .pbp-hero { padding-top: 64px; }
          .pbp-close { padding: 48px 5%; }
          .pbp-stripe { padding: 48px 5%; }
          .pbp-adv-grid { grid-template-columns: 1fr; }
          .pbp-tracks { grid-template-columns: 1fr; }
          .pbp-get-grid { grid-template-columns: 1fr; }
          .pbp-steps { grid-template-columns: 1fr; gap: 8px; }
          .pbp-step { padding-bottom: 6px; }
          .pbp-track { padding: 28px 22px; }
          .pbp-channel-grid { grid-template-columns: 1fr; }
          .pbp-together { padding: 28px 22px; }
          .pbp-together .pbp-h2 { font-size: 28px; }
          .pbp-rtable-head span { font-size: 11px; letter-spacing: 1.5px; }
          .pbp-rtable-head,
          .pbp-rrow { padding-left: 14px; padding-right: 14px; }
          .pbp-close-cta { align-self: stretch; }
        }

        /* ---------- small mobile ---------- */
        @media (max-width: 560px) {
          .pbp-h1 { font-size: 32px; }
          .pbp-h1-sub { font-size: 21px; }
          .pbp-h2, .pbp-close-h2 { font-size: 27px; }
          .pbp-body { font-size: 15px; }
          .pbp-rrow-rate { font-size: 16px; }
          .pbp-rrow { font-size: 14px; }
          /* The 3-column reward table cannot hold its columns this narrow,
             so each row becomes a stacked block: range on its own line,
             rate and earnings side by side beneath it. */
          .pbp-rtable-head { display: none; }
          .pbp-rrow {
            grid-template-columns: 1fr 1fr;
            gap: 4px 12px;
            align-items: center;
          }
          .pbp-rrow-sub { grid-column: 1 / -1; }
          .pbp-stripe-card { padding: 24px 20px; }
        }

        @media (max-width: 480px) {
          .pbp-close-cta { flex-direction: column; }
          .pbp-close-cta .pbp-btn { width: 100%; }
          .pbp-faq-q { font-size: 15px; gap: 12px; }
        }
      `}</style>
    </div>
  );
};

export default PBPartners;
