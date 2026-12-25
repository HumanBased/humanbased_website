import React from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';

// TODO(Lui): not legal advice. The liability cap (section 9) and the courts clause (section 12) need a lawyer's glance. Update the "Last updated" date whenever the text changes.
const PurposeBasedTermsPage: React.FC = () => {
  usePageTitle('PurposeBased Terms of Use, HumanBased', '/apps/purposebased/terms',
    'The terms of use for the PurposeBased iPhone and Android app, published by HumanBased in Copenhagen, Denmark.');

  return (
    <div className="flex-grow bg-transparent">
      <section className="pt-32 pb-20 px-6 sm:px-10 md:px-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-3">
            <p className="text-xs md:text-sm font-medium tracking-[0.3em] uppercase text-amber-400">
              PURPOSEBASED
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight">
              Terms of Use
            </h1>
            <p className="text-sm text-white/50 italic">Last updated: 7 December 2026</p>
          </div>

          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            These terms apply to your use of <span translate="no">PurposeBased</span>, an iPhone and Android app by <span translate="no">HumanBased</span>, based in Copenhagen, Denmark. By using the app you agree to them. Please read them carefully.
          </p>

          <div className="space-y-10 mt-4">
            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                1. What the app is
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                <span translate="no">PurposeBased</span> helps you understand yourself, explore careers and take small real steps toward work that fits you. It offers reflection, not certainty. It is not medical, psychological, financial or legal advice, and it never decides for you.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                2. Who can use it
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                You must be 16 or older.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                3. Your account
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                There is no account and no sign-in. Everything you add stays on your phone. You can erase what the app stores at any time in Settings, with Delete my data. That cannot remove events the app already added to your phone's calendar, or copies inside existing iPhone backups. On Android, deleted data may also remain in device backups made outside the app.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                4. Plans and payment
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-white/60">
                <li><span translate="no">Based</span> is free. <span translate="no">Blissed</span> is a paid subscription sold through the App Store on iPhone and through Google Play on Android.</li>
                <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
                <li>The subscription renews automatically at the end of each period unless you cancel at least 24 hours before it renews. Your Apple Account is charged for the renewal within 24 hours before the period ends.</li>
                <li>You can manage or cancel the subscription in the Settings app on your iPhone, under your Apple Account, then Subscriptions. Cancelling stops the next renewal. You keep <span translate="no">Blissed</span> until the current period ends.</li>
                <li>Prices are shown by Apple in your local currency before you confirm.</li>
                <li>On Android, <span translate="no">Blissed</span> is sold through Google Play and payment is charged to your Google Play account when you confirm the purchase. The subscription renews automatically unless you cancel before it renews.</li>
                <li>On Android, you can manage or cancel the subscription on the <a href="https://play.google.com/store/account/subscriptions" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 underline">Google Play subscriptions page</a>. Cancelling stops the next renewal. You keep <span translate="no">Blissed</span> until the current period ends.</li>
                <li>On Android, prices are shown by Google Play before you confirm.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                5. Refunds
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                Purchases are processed by Apple, so refunds are handled by Apple under its policies. Request one at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 underline">reportaproblem.apple.com</a>. On Android, purchases are processed by Google Play, so refunds are handled by Google Play under its refund policy. See <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer" className="text-amber-400 hover:text-amber-300 underline">Google Play's help page on refunds</a>. If something in the app stopped you from using what you paid for, write to us too and we will help.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                6. Your content
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                What you write stays yours and stays on your phone. We never see it, so we cannot sell it, use it for advertising or analyse it. See the Privacy Policy.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                7. Fair use
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                Do not copy, resell, reverse engineer or misuse the app or its content. The app, its questions, texts and design belong to <span translate="no">HumanBased</span>.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                8. Availability and changes
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                We work to keep the app running well, but we cannot promise it is always available or free of errors. We may improve, change or remove features.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                9. Liability
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                To the extent the law allows, we are not liable for indirect losses, and our total liability is limited to what you paid us in the 12 months before a claim. Nothing here limits rights you have under consumer law.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                10. Apple
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                These terms are between you and <span translate="no">HumanBased</span>, not Apple. Apple's Licensed Application End User License Agreement also applies to your use of the app.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                11. Google Play
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                These terms are between you and <span translate="no">HumanBased</span>, not Google. Google Play's own terms also apply to your purchase.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                12. Law
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                Danish law applies. Disputes go to the Danish courts, without taking away the consumer protections of the country you live in.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-3 text-white/90">
                13. Contact
              </h2>
              <p className="text-sm md:text-base text-white/60 leading-relaxed">
                <span translate="no">HumanBased</span>, Copenhagen, Denmark. CVR 45 99 85 76. <a href="mailto:support@humanbased.org" className="text-amber-400 hover:text-amber-300 underline">support@humanbased.org</a>
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default PurposeBasedTermsPage;
